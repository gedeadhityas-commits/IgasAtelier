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
import { useLanguage } from "../context/LanguageContext";
import { localizeCategory } from "../data/translations";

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
  compareIds = [],
  onToggleCompare,
  onQuickView,
}) {
  const { formatPrice } = useCurrency();
  const { lang, t } = useLanguage();
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get("category") || "all";
  const initialBrand = searchParams.get("brand") || "all";
  const initialWishlist = searchParams.get("wishlist") === "1";

  const [searchQuery, setSearchQuery] = useState("");
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchHistory, setSearchHistory] = useState(loadSearchHistory);
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [selectedBrand, setSelectedBrand] = useState(initialBrand);
  const [onlyInStock, setOnlyInStock] = useState(false);
  const [onlyWishlist, setOnlyWishlist] = useState(initialWishlist);
  const [minRating, setMinRating] = useState(0);
  const [maxPriceLimit, setMaxPriceLimit] = useState(null);
  const [sortBy, setSortBy] = useState("default");
  const [viewMode, setViewMode] = useState("grid");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const searchInputRef = useRef(null);

  useEffect(() => {
    const paramCat = searchParams.get("category") || "all";
    const paramBrand = searchParams.get("brand") || "all";
    const paramWish = searchParams.get("wishlist") === "1";
    setSelectedCategory(paramCat);
    setSelectedBrand(paramBrand);
    if (searchParams.has("wishlist")) {
      setOnlyWishlist(paramWish);
    }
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
  const compareSet = useMemo(() => new Set(compareIds), [compareIds]);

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
      const next = new URLSearchParams(searchParams);
      if (category === "all") {
        next.delete("category");
      } else {
        next.set("category", category);
      }
      setSearchParams(next);
    },
    [searchParams, setSearchParams]
  );

  const resetAllFilters = useCallback(() => {
    setSearchQuery("");
    setSelectedCategory("all");
    setSelectedBrand("all");
    setSearchParams({});
    setOnlyInStock(false);
    setOnlyWishlist(false);
    setMinRating(0);
    setMaxPriceLimit(null);
    setSortBy("default");
  }, [setSearchParams]);

  const categoryCounts = useMemo(() => {
    const map = new Map();
    for (const p of products) {
      map.set(p.category, (map.get(p.category) || 0) + 1);
    }
    return [
      ["all", products.length],
      ...Array.from(map.entries()),
    ];
  }, [products]);

  const brandCounts = useMemo(() => {
    const map = new Map();
    for (const p of products) {
      if (p.brand) map.set(p.brand, (map.get(p.brand) || 0) + 1);
    }
    return [["all", products.length], ...Array.from(map.entries())];
  }, [products]);

  const immediateNormalizedQuery = searchQuery.trim().toLowerCase();
  const autocompleteMatches = useMemo(() => {
    if (!immediateNormalizedQuery) return [];
    return products
      .filter((p) =>
        [p.title, p.brand, p.sku, p.movement]
          .filter(Boolean)
          .some((f) => f.toLowerCase().includes(immediateNormalizedQuery))
      )
      .slice(0, 5);
  }, [products, immediateNormalizedQuery]);

  const sortedProducts = useMemo(() => {
    const query = deferredQuery.trim().toLowerCase();
    const filtered = products.filter((product) => {
      if (
        query &&
        ![product.title, product.brand, product.sku, product.movement]
          .filter(Boolean)
          .some((f) => f.toLowerCase().includes(query))
      ) {
        return false;
      }
      if (selectedCategory !== "all" && product.category !== selectedCategory) {
        return false;
      }
      if (selectedBrand !== "all" && product.brand !== selectedBrand) {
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
    selectedBrand,
    onlyInStock,
    onlyWishlist,
    wishlistSet,
    minRating,
    deferredMaxPrice,
    sortBy,
  ]);

  const activeFilterChips = useMemo(() => {
    const chips = [];
    if (searchQuery.trim()) {
      chips.push({
        key: "search",
        label: `"${searchQuery.trim()}"`,
        onRemove: () => setSearchQuery(""),
      });
    }
    if (selectedCategory !== "all") {
      chips.push({
        key: "category",
        label: localizeCategory(selectedCategory, lang),
        onRemove: () => handleSelectCategory("all"),
      });
    }
    if (selectedBrand !== "all") {
      chips.push({
        key: "brand",
        label: selectedBrand,
        onRemove: () => setSelectedBrand("all"),
      });
    }
    if (onlyInStock) {
      chips.push({
        key: "stock",
        label: t("Ready saja", "仅看现货", "In stock only"),
        onRemove: () => setOnlyInStock(false),
      });
    }
    if (onlyWishlist) {
      chips.push({
        key: "wishlist",
        label: t("Favorit saya", "我的心愿单", "My wishlist"),
        onRemove: () => setOnlyWishlist(false),
      });
    }
    if (minRating > 0) {
      chips.push({
        key: "rating",
        label: `★ ${minRating}+`,
        onRemove: () => setMinRating(0),
      });
    }
    if (maxPriceLimit !== null && maxPriceLimit < highestCatalogPrice) {
      chips.push({
        key: "price",
        label: `${t("Maks", "最高", "Max")} ${formatPrice(activeMaxPrice)}`,
        onRemove: () => setMaxPriceLimit(null),
      });
    }
    return chips;
  }, [
    searchQuery,
    selectedCategory,
    selectedBrand,
    onlyInStock,
    onlyWishlist,
    minRating,
    maxPriceLimit,
    highestCatalogPrice,
    activeMaxPrice,
    formatPrice,
    handleSelectCategory,
    lang,
    t,
  ]);

  const hasActiveFilters = activeFilterChips.length > 0 || sortBy !== "default";

  return (
    <main id="main-content" className="catalog-container">
      <div className="detail-breadcrumb">
        <Link to="/">
          {t("← Kembali ke Beranda", "← 返回首页", "← Back to Home")}
        </Link>
      </div>

      <section
        className="catalog-section"
        aria-label={t("Katalog lengkap", "全部腕表目录", "Full catalog")}
      >
        <div className="catalog-head catalog-head--workspace">
          <div className="catalog-head__left">
            <h1 className="catalog-heading">
              {t("Semua Koleksi Jam", "全部腕表目录", "All Watch Collections")}
            </h1>
            <p className="catalog-lead">
              {t(
                "Saring koleksi berdasarkan kategori kaliber, merek resmi, batas harga, serta ketersediaan stok siap kirim.",
                "按机芯分类、品牌、价格预算与现货状态精准筛选心仪腕表。",
                "Refine our curated archive by movement category, brand, price ceiling, and ready-to-ship availability."
              )}
            </p>
          </div>
        </div>

        <div className="catalog-workspace">
          {/* Left Sticky Filter Sidebar (Collapsible on mobile) */}
          <aside
            className={`catalog-sidebar ${mobileFiltersOpen ? "is-open" : ""}`}
            aria-label={t("Panel filter katalog", "目录筛选栏", "Catalog filters")}
          >
            <div className="catalog-sidebar__header">
              <h2>{t("Filter Katalog", "筛选条件", "Filters")}</h2>
              {hasActiveFilters && (
                <button
                  type="button"
                  className="catalog-reset-inline"
                  onClick={resetAllFilters}
                >
                  {t("Reset", "重置", "Reset")}
                </button>
              )}
            </div>

            {/* Search Input */}
            <div className="sidebar-group">
              <span className="sidebar-group__title">
                {t("Cari Referensi", "关键词搜索", "Search Archive")}
              </span>
              <div
                className="search-wrap"
                onFocus={() => setIsSearchOpen(true)}
                onBlur={(e) => {
                  if (!e.currentTarget.contains(e.relatedTarget)) {
                    setIsSearchOpen(false);
                  }
                }}
              >
                <div className="search-box search-box--full">
                  <svg
                    className="search-box__icon"
                    viewBox="0 0 24 24"
                    width="15"
                    height="15"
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
                    {t("Cari produk", "搜索产品", "Search products")}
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
                    placeholder={t(
                      "Model, merek, SKU...",
                      "型号、品牌或 SKU...",
                      "Model, brand, SKU..."
                    )}
                    autoComplete="off"
                  />

                  {searchQuery ? (
                    <button
                      type="button"
                      className="search-box__clear"
                      onClick={() => setSearchQuery("")}
                      aria-label={t(
                        "Bersihkan pencarian",
                        "清除搜索",
                        "Clear search"
                      )}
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
                  (autocompleteMatches.length > 0 ||
                    searchHistory.length > 0) && (
                    <div className="search-dropdown" role="listbox">
                      {autocompleteMatches.length > 0 && (
                        <div className="search-dropdown__group">
                          <span className="search-dropdown__label">
                            {t("Produk Cocok", "匹配表款", "Matching Models")}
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
                              {t(
                                "Pencarian Terakhir",
                                "最近搜索",
                                "Recent Searches"
                              )}
                            </span>
                            <button
                              type="button"
                              className="search-dropdown__clear-hist"
                              onClick={() => setSearchHistory([])}
                            >
                              {t("Hapus", "清空", "Clear")}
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
            </div>

            {/* Category Facet */}
            <div className="sidebar-group">
              <span className="sidebar-group__title">
                {t("Kategori Mesin", "表款分类", "Category")}
              </span>
              <div
                className="sidebar-facet-list"
                role="group"
                aria-label={t("Kategori", "分类", "Category")}
              >
                {categoryCounts.map(([category, count]) => (
                  <button
                    key={category}
                    type="button"
                    className={`sidebar-facet-btn ${
                      selectedCategory === category ? "is-active" : ""
                    }`}
                    aria-pressed={selectedCategory === category}
                    onClick={() => handleSelectCategory(category)}
                  >
                    <span>{localizeCategory(category, lang)}</span>
                    <span className="sidebar-facet-count">{count}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Brand Pills Facet */}
            <div className="sidebar-group">
              <span className="sidebar-group__title">
                {t("Merek Resmi", "品牌筛选", "Brand")}
              </span>
              <div
                className="brand-pills-row"
                role="group"
                aria-label={t("Saring menurut merek", "按品牌筛选", "Filter by brand")}
              >
                {brandCounts.map(([brand, count]) => (
                  <button
                    key={brand}
                    type="button"
                    className={`brand-pill ${
                      selectedBrand === brand ? "is-active" : ""
                    }`}
                    aria-pressed={selectedBrand === brand}
                    onClick={() => setSelectedBrand(brand)}
                  >
                    {brand === "all"
                      ? t("Semua", "全部", "All")
                      : `${brand} (${count})`}
                  </button>
                ))}
              </div>
            </div>

            {/* Max Price Slider */}
            <div className="sidebar-group">
              <div className="sidebar-price-head">
                <span className="sidebar-group__title">
                  {t("Batas Harga", "预算上限", "Max Price")}
                </span>
                <strong>{formatPrice(activeMaxPrice)}</strong>
              </div>
              <input
                id="price-range"
                type="range"
                className="sidebar-range-input"
                min="1"
                max={highestCatalogPrice}
                value={activeMaxPrice}
                onChange={(e) => setMaxPriceLimit(Number(e.target.value))}
                aria-label={t("Batas harga maksimal", "最高预算滑块", "Maximum price slider")}
              />
              <div className="sidebar-price-presets">
                <button
                  type="button"
                  className={maxPriceLimit === null ? "is-active" : ""}
                  onClick={() => setMaxPriceLimit(null)}
                >
                  {t("Semua", "不限", "All")}
                </button>
                <button
                  type="button"
                  className={maxPriceLimit === 1000 ? "is-active" : ""}
                  onClick={() => setMaxPriceLimit(1000)}
                >
                  ≤ {formatPrice(1000)}
                </button>
                <button
                  type="button"
                  className={maxPriceLimit === 5000 ? "is-active" : ""}
                  onClick={() => setMaxPriceLimit(5000)}
                >
                  ≤ {formatPrice(5000)}
                </button>
              </div>
            </div>

            {/* Rating & Availability */}
            <div className="sidebar-group">
              <span className="sidebar-group__title">
                {t("Rating & Ketersediaan", "评分与库存", "Rating & Stock")}
              </span>

              <label htmlFor="rating-filter" className="sr-only">
                {t("Filter rating", "评分筛选", "Filter by rating")}
              </label>
              <select
                id="rating-filter"
                className="sort-select sort-select--full"
                value={minRating}
                onChange={(e) => setMinRating(Number(e.target.value))}
              >
                <option value={0}>
                  {t("Semua Rating", "全部评分", "All Ratings")}
                </option>
                <option value={4}>
                  {t("Rating 4.0+", "评分 4.0+", "Rating 4.0+")}
                </option>
                <option value={4.5}>
                  {t("Rating 4.5+", "评分 4.5+", "Rating 4.5+")}
                </option>
              </select>

              <label className="stock-toggle">
                <input
                  type="checkbox"
                  checked={onlyInStock}
                  onChange={(e) => setOnlyInStock(e.target.checked)}
                />
                <span>{t("Ready saja", "仅看现货", "In stock only")}</span>
              </label>

              <label className="stock-toggle">
                <input
                  type="checkbox"
                  checked={onlyWishlist}
                  onChange={(e) => setOnlyWishlist(e.target.checked)}
                />
                <span>
                  {t("Favorit saya", "我的心愿单", "My favorites")} (
                  {wishlistIds.length})
                </span>
              </label>
            </div>
          </aside>

          {/* Right Product Gallery Canvas */}
          <div className="catalog-main-col">
            <div className="catalog-toolbar">
              <div className="catalog-toolbar__left">
                <button
                  type="button"
                  className="catalog-mobile-filter-btn"
                  aria-expanded={mobileFiltersOpen}
                  onClick={() => setMobileFiltersOpen((prev) => !prev)}
                >
                  <svg
                    viewBox="0 0 24 24"
                    width="15"
                    height="15"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    aria-hidden="true"
                  >
                    <path d="M3 6h18" />
                    <path d="M7 12h10" />
                    <path d="M10 18h4" />
                  </svg>
                  <span>
                    {mobileFiltersOpen
                      ? t("Tutup Filter", "收起筛选", "Hide Filters")
                      : t("Filter", "筛选", "Filters")}
                    {activeFilterChips.length > 0
                      ? ` (${activeFilterChips.length})`
                      : ""}
                  </span>
                </button>

                {!isLoading && !error && (
                  <span className="catalog-result-count">
                    <strong>{sortedProducts.length}</strong>{" "}
                    {t("model ditampilkan", "款腕表", "models")}
                  </span>
                )}
              </div>

              <div className="catalog-toolbar__right">
                <div
                  className="view-mode-toggle"
                  role="group"
                  aria-label={t("Mode tampilan", "视图模式", "View mode")}
                >
                  <button
                    type="button"
                    className={`view-mode-btn ${
                      viewMode === "grid" ? "is-active" : ""
                    }`}
                    aria-pressed={viewMode === "grid"}
                    onClick={() => setViewMode("grid")}
                    title={t("Tampilan Grid", "网格视图", "Grid view")}
                  >
                    <svg
                      viewBox="0 0 24 24"
                      width="15"
                      height="15"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      aria-hidden="true"
                    >
                      <rect x="3" y="3" width="7" height="7" />
                      <rect x="14" y="3" width="7" height="7" />
                      <rect x="3" y="14" width="7" height="7" />
                      <rect x="14" y="14" width="7" height="7" />
                    </svg>
                  </button>
                  <button
                    type="button"
                    className={`view-mode-btn ${
                      viewMode === "list" ? "is-active" : ""
                    }`}
                    aria-pressed={viewMode === "list"}
                    onClick={() => setViewMode("list")}
                    title={t("Tampilan Daftar Detail", "详情列表", "Detailed list view")}
                  >
                    <svg
                      viewBox="0 0 24 24"
                      width="15"
                      height="15"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      aria-hidden="true"
                    >
                      <path d="M8 6h13" />
                      <path d="M8 12h13" />
                      <path d="M8 18h13" />
                      <circle cx="4" cy="6" r="1" />
                      <circle cx="4" cy="12" r="1" />
                      <circle cx="4" cy="18" r="1" />
                    </svg>
                  </button>
                </div>

                <label htmlFor="product-sort" className="sr-only">
                  {t("Urutkan produk", "排序方式", "Sort products")}
                </label>
                <select
                  id="product-sort"
                  className="sort-select"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                >
                  <option value="default">
                    {t("Urutan: Bawaan", "默认排序", "Sort: Default")}
                  </option>
                  <option value="price-asc">
                    {t("Harga Terendah", "价格从低到高", "Price: Low to High")}
                  </option>
                  <option value="price-desc">
                    {t("Harga Tertinggi", "价格从高到低", "Price: High to Low")}
                  </option>
                  <option value="rating-desc">
                    {t("Rating Tertinggi", "评分最高", "Highest Rated")}
                  </option>
                </select>
              </div>
            </div>

            {activeFilterChips.length > 0 && (
              <div className="active-chips-bar">
                {activeFilterChips.map((chip) => (
                  <button
                    key={chip.key}
                    type="button"
                    className="active-filter-chip"
                    onClick={chip.onRemove}
                  >
                    <span>{chip.label}</span>
                    <span aria-hidden="true">×</span>
                  </button>
                ))}
                <button
                  type="button"
                  className="catalog-reset-inline"
                  onClick={resetAllFilters}
                >
                  {t("Hapus Semua", "清空全部", "Clear All")}
                </button>
              </div>
            )}

            {isLoading ? (
              <div
                className="product-grid"
                aria-label={t("Memuat produk", "正在加载产品", "Loading products")}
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
                <h2>
                  {t("Gagal memuat katalog", "加载目录失败", "Failed to load catalog")}
                </h2>
                <p>{error}</p>
              </div>
            ) : products.length === 0 ? (
              <div className="state-box">
                <h2>
                  {t("Katalog masih kosong", "目录暂无商品", "Catalog is still empty")}
                </h2>
                <p>
                  {t(
                    "Belum ada barang tersedia dari server saat ini.",
                    "目前暂无上架商品。",
                    "No items are available from the server right now."
                  )}
                </p>
              </div>
            ) : sortedProducts.length === 0 ? (
              <div className="state-box">
                <h2>
                  {t(
                    "Tidak ada produk yang cocok dengan filter saat ini.",
                    "没有符合当前筛选条件的腕表。",
                    "No products match your current filters."
                  )}
                </h2>
                <button
                  type="button"
                  className="state-box__btn"
                  onClick={resetAllFilters}
                >
                  {t("Reset Semua Filter", "重置全部筛选", "Reset All Filters")}
                </button>
              </div>
            ) : (
              <>
                <div
                  className={`product-grid ${
                    viewMode === "list" ? "product-grid--list" : ""
                  }`}
                >
                  {sortedProducts.map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      onAddToCart={onAddToCart}
                      onQuickView={onQuickView}
                      isWishlisted={wishlistSet.has(product.id)}
                      onToggleWishlist={onToggleWishlist}
                      isCompared={compareSet.has(product.id)}
                      onToggleCompare={onToggleCompare}
                      cartQuantity={cartQtyMap.get(product.id) || 0}
                      viewMode={viewMode}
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
                        ? t("Memuat...", "加载中...", "Loading...")
                        : t(
                            `Muat ${Math.min(
                              PAGE_SIZE,
                              totalProducts - products.length
                            )} Produk Lainnya`,
                            `加载更多 ${Math.min(
                              PAGE_SIZE,
                              totalProducts - products.length
                            )} 款腕表`,
                            `Load ${Math.min(
                              PAGE_SIZE,
                              totalProducts - products.length
                            )} More Watches`
                          )}
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
