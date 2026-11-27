import {
  useCallback,
  useDeferredValue,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { Link, useSearchParams } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import { useCurrency } from "../context/CurrencyContext";

const PAGE_SIZE = 12;
const SEARCH_HISTORY_KEY = "igas-store-search-history-v1";

function loadSearchHistory() {
  try {
    const raw = localStorage.getItem(SEARCH_HISTORY_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function formatCategoryLabel(category) {
  if (category === "all") return "Semua";
  return category
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

export default function CatalogPage({
  products = [],
  totalProducts = 0,
  isLoading = false,
  isLoadingMore = false,
  error = "",
  onLoadMore,
  onAddToCart,
  cartItems = [],
  wishlistIds = [],
  onToggleWishlist,
  onQuickView,
}) {
  const { formatPrice } = useCurrency();
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get("category") || "all";

  const [searchQuery, setSearchQuery] = useState("");
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchHistory, setSearchHistory] = useState(loadSearchHistory);
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [onlyInStock, setOnlyInStock] = useState(false);
  const [onlyWishlist, setOnlyWishlist] = useState(false);
  const [minRating, setMinRating] = useState(0);
  const [maxPriceLimit, setMaxPriceLimit] = useState(null);
  const [sortBy, setSortBy] = useState("default");

  const searchInputRef = useRef(null);

  useEffect(() => {
    const paramCat = searchParams.get("category") || "all";
    setSelectedCategory(paramCat);
  }, [searchParams]);

  const deferredQuery = useDeferredValue(searchQuery);
  const highestCatalogPrice = useMemo(() => {
    if (products.length === 0) return 200;
    return Math.ceil(Math.max(...products.map((p) => Number(p.price) || 0)));
  }, [products]);

  const activeMaxPrice =
    maxPriceLimit === null
      ? highestCatalogPrice
      : Math.min(maxPriceLimit, highestCatalogPrice);
  const deferredMaxPrice = useDeferredValue(activeMaxPrice);

  useEffect(() => {
    try {
      localStorage.setItem(SEARCH_HISTORY_KEY, JSON.stringify(searchHistory));
    } catch {
      // Abaikan
    }
  }, [searchHistory]);

  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key !== "/") return;
      const tag = event.target?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      event.preventDefault();
      searchInputRef.current?.focus();
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const cartQtyMap = useMemo(() => {
    const map = new Map();
    for (const item of cartItems) {
      map.set(item.id, item.quantity);
    }
    return map;
  }, [cartItems]);

  const wishlistSet = useMemo(() => new Set(wishlistIds), [wishlistIds]);

  const saveSearchKeyword = useCallback((keyword) => {
    const trimmed = keyword.trim();
    if (!trimmed) return;
    setSearchHistory((prev) =>
      [
        trimmed,
        ...prev.filter((item) => item.toLowerCase() !== trimmed.toLowerCase()),
      ].slice(0, 5)
    );
  }, []);

  const handleSelectCategory = useCallback(
    (category) => {
      setSelectedCategory(category);
      if (category === "all") {
        setSearchParams({});
      } else {
        setSearchParams({ category });
      }
    },
    [setSearchParams]
  );

  const resetAllFilters = useCallback(() => {
    setSearchQuery("");
    setSelectedCategory("all");
    setSearchParams({});
    setOnlyInStock(false);
    setOnlyWishlist(false);
    setMinRating(0);
    setMaxPriceLimit(null);
    setSortBy("default");
  }, [setSearchParams]);

  const categories = useMemo(
    () => ["all", ...new Set(products.map((p) => p.category))],
    [products]
  );

  const immediateNormalizedQuery = searchQuery.trim().toLowerCase();
  const autocompleteMatches = useMemo(() => {
    if (!immediateNormalizedQuery) return [];
    return products
      .filter((p) => p.title.toLowerCase().includes(immediateNormalizedQuery))
      .slice(0, 5);
  }, [products, immediateNormalizedQuery]);

  const sortedProducts = useMemo(() => {
    const query = deferredQuery.trim().toLowerCase();
    const filtered = products.filter((product) => {
      if (query && !product.title.toLowerCase().includes(query)) return false;
      if (selectedCategory !== "all" && product.category !== selectedCategory) {
        return false;
      }
      if (onlyInStock && product.stock <= 0) return false;
      if (onlyWishlist && !wishlistSet.has(product.id)) return false;
      if (Number(product.rating) < minRating) return false;
      if (Number(product.price) > deferredMaxPrice) return false;
      return true;
    });

    if (sortBy === "default") return filtered;
    return [...filtered].sort((a, b) => {
      if (sortBy === "price-asc") return a.price - b.price;
      if (sortBy === "price-desc") return b.price - a.price;
      if (sortBy === "rating-desc") return b.rating - a.rating;
      return 0;
    });
  }, [
    products,
    deferredQuery,
    selectedCategory,
    onlyInStock,
    onlyWishlist,
    wishlistSet,
    minRating,
    deferredMaxPrice,
    sortBy,
  ]);

  const hasActiveFilters =
    Boolean(searchQuery) ||
    selectedCategory !== "all" ||
    onlyInStock ||
    onlyWishlist ||
    minRating > 0 ||
    maxPriceLimit !== null ||
    sortBy !== "default";

  return (
    <main id="main-content" className="catalog-container">
      <div className="detail-breadcrumb">
        <Link to="/">← Kembali ke Beranda</Link>
      </div>

      <section className="catalog-section" aria-label="Katalog lengkap">
        <div className="catalog-head">
          <div className="catalog-head__left">
            <h1 className="catalog-heading">Semua Koleksi Jam</h1>
            <p className="catalog-lead">
              Cari dan saring koleksi jam tangan berdasarkan kategori mesin,
              rentang harga, dan ketersediaan unit.
            </p>
          </div>
          {!isLoading && !error && (
            <div className="catalog-head__summary">
              <span>
                <strong>{sortedProducts.length}</strong> model ditampilkan
              </span>
              {hasActiveFilters && (
                <button
                  type="button"
                  className="catalog-reset-inline"
                  onClick={resetAllFilters}
                >
                  Reset Filter
                </button>
              )}
            </div>
          )}
        </div>

        <div className="catalog-bar">
          <div className="category-tabs" role="group" aria-label="Kategori">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                className={`tab-btn ${
                  selectedCategory === category ? "active" : ""
                }`}
                aria-pressed={selectedCategory === category}
                onClick={() => handleSelectCategory(category)}
              >
                {formatCategoryLabel(category)}
              </button>
            ))}
          </div>

          <div className="catalog-filters">
            <div
              className="search-wrap"
              onFocus={() => setIsSearchOpen(true)}
              onBlur={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget)) {
                  setIsSearchOpen(false);
                }
              }}
            >
              <div className="search-box">
                <svg
                  className="search-box__icon"
                  viewBox="0 0 24 24"
                  width="16"
                  height="16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <circle cx="11" cy="11" r="8" />
                  <path d="m21 21-4.3-4.3" />
                </svg>

                <label htmlFor="product-search" className="sr-only">
                  Cari produk
                </label>
                <input
                  ref={searchInputRef}
                  id="product-search"
                  type="text"
                  className="search-box__input"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setIsSearchOpen(true);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      saveSearchKeyword(searchQuery);
                      setIsSearchOpen(false);
                    } else if (e.key === "Escape") {
                      setIsSearchOpen(false);
                      searchInputRef.current?.blur();
                    }
                  }}
                  placeholder="Cari produk..."
                  autoComplete="off"
                />

                {searchQuery ? (
                  <button
                    type="button"
                    className="search-box__clear"
                    onClick={() => setSearchQuery("")}
                    aria-label="Bersihkan pencarian"
                  >
                    ✕
                  </button>
                ) : (
                  <kbd className="search-shortcut-hint" aria-hidden="true">
                    /
                  </kbd>
                )}
              </div>

              {isSearchOpen &&
                (autocompleteMatches.length > 0 || searchHistory.length > 0) && (
                  <div className="search-dropdown" role="listbox">
                    {autocompleteMatches.length > 0 && (
                      <div className="search-dropdown__group">
                        <span className="search-dropdown__label">
                          Produk Cocok
                        </span>
                        {autocompleteMatches.map((match) => (
                          <Link
                            key={match.id}
                            to={`/product/${match.id}`}
                            className="search-dropdown__item"
                            onClick={() => {
                              saveSearchKeyword(match.title);
                              setIsSearchOpen(false);
                            }}
                          >
                            <img
                              src={match.thumbnail}
                              alt=""
                              width="34"
                              height="34"
                              decoding="async"
                            />
                            <span className="search-dropdown__title">
                              {match.title}
                            </span>
                            <strong>{formatPrice(match.price)}</strong>
                          </Link>
                        ))}
                      </div>
                    )}

                    {searchHistory.length > 0 && (
                      <div className="search-dropdown__group">
                        <div className="search-dropdown__head">
                          <span className="search-dropdown__label">
                            Pencarian Terakhir
                          </span>
                          <button
                            type="button"
                            className="search-dropdown__clear-hist"
                            onClick={() => setSearchHistory([])}
                          >
                            Hapus
                          </button>
                        </div>
                        <div className="search-history-list">
                          {searchHistory.map((keyword) => (
                            <button
                              key={keyword}
                              type="button"
                              className="search-history-chip"
                              onClick={() => {
                                setSearchQuery(keyword);
                                setIsSearchOpen(false);
                              }}
                            >
                              {keyword}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}
            </div>

            <div className="price-range-control">
              <label htmlFor="price-range">
                Maks: <strong>{formatPrice(activeMaxPrice)}</strong>
              </label>
              <input
                id="price-range"
                type="range"
                min="1"
                max={highestCatalogPrice}
                value={activeMaxPrice}
                onChange={(e) => setMaxPriceLimit(Number(e.target.value))}
              />
            </div>

            <label htmlFor="rating-filter" className="sr-only">
              Filter rating
            </label>
            <select
              id="rating-filter"
              className="sort-select"
              value={minRating}
              onChange={(e) => setMinRating(Number(e.target.value))}
            >
              <option value={0}>Semua Rating</option>
              <option value={4}>Rating 4.0+</option>
              <option value={4.5}>Rating 4.5+</option>
            </select>

            <label className="stock-toggle">
              <input
                type="checkbox"
                checked={onlyWishlist}
                onChange={(e) => setOnlyWishlist(e.target.checked)}
              />
              <span>Favorit ({wishlistIds.length})</span>
            </label>

            <label className="stock-toggle">
              <input
                type="checkbox"
                checked={onlyInStock}
                onChange={(e) => setOnlyInStock(e.target.checked)}
              />
              <span>Ready saja</span>
            </label>

            <label htmlFor="product-sort" className="sr-only">
              Urutkan produk
            </label>
            <select
              id="product-sort"
              className="sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="default">Urutan: Bawaan</option>
              <option value="price-asc">Harga Terendah</option>
              <option value="price-desc">Harga Tertinggi</option>
              <option value="rating-desc">Rating Tertinggi</option>
            </select>
          </div>
        </div>

        {isLoading ? (
          <div
            className="product-grid"
            aria-label="Memuat produk"
            aria-busy="true"
          >
            {Array.from({ length: 6 }, (_, index) => (
              <div key={index} className="skeleton-card" aria-hidden="true">
                <div className="skeleton-card__media shimmer" />
                <div className="skeleton-card__body">
                  <div className="skeleton-line skeleton-line--short shimmer" />
                  <div className="skeleton-line skeleton-line--title shimmer" />
                  <div className="skeleton-line skeleton-line--meta shimmer" />
                  <div className="skeleton-line skeleton-line--btn shimmer" />
                </div>
              </div>
            ))}
          </div>
        ) : error ? (
          <div className="state-box state-box--error" role="alert">
            <h2>Gagal memuat katalog</h2>
            <p>{error}</p>
          </div>
        ) : products.length === 0 ? (
          <div className="state-box">
            <h2>Katalog masih kosong</h2>
            <p>Belum ada barang tersedia dari server saat ini.</p>
          </div>
        ) : sortedProducts.length === 0 ? (
          <div className="state-box">
            <h2>Tidak ada produk yang cocok dengan filter saat ini.</h2>
            <button
              type="button"
              className="state-box__btn"
              onClick={resetAllFilters}
            >
              Reset Semua Filter
            </button>
          </div>
        ) : (
          <>
            <div className="product-grid">
              {sortedProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAddToCart={onAddToCart}
                  onQuickView={onQuickView}
                  isWishlisted={wishlistSet.has(product.id)}
                  onToggleWishlist={onToggleWishlist}
                  cartQuantity={cartQtyMap.get(product.id) || 0}
                />
              ))}
            </div>

            {products.length < totalProducts && (
              <div className="load-more-wrap">
                <button
                  type="button"
                  className="load-more-btn"
                  onClick={onLoadMore}
                  disabled={isLoadingMore}
                >
                  {isLoadingMore
                    ? "Memuat..."
                    : `Muat ${Math.min(
                        PAGE_SIZE,
                        totalProducts - products.length
                      )} Produk Lainnya`}
                </button>
              </div>
            )}
          </>
        )}
      </section>
    </main>
  );
}
