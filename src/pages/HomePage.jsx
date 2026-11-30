import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import FlashCountdown from "../components/FlashCountdown";
import ProductCard from "../components/ProductCard";
import { useCurrency } from "../context/CurrencyContext";
import { articles as fallbackArticles } from "../data/articles";

function formatCategoryLabel(category) {
  return category
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

export default function HomePage({
  products = [],
  articles = fallbackArticles,
  isLoading = false,
  error = "",
  onAddToCart,
  cartItems = [],
  wishlistIds = [],
  onToggleWishlist,
  onQuickView,
}) {
  const { formatPrice } = useCurrency();

  const cartQtyMap = useMemo(() => {
    const map = new Map();
    for (const item of cartItems) {
      map.set(item.id, item.quantity);
    }
    return map;
  }, [cartItems]);

  const wishlistSet = useMemo(() => new Set(wishlistIds), [wishlistIds]);

  const categorySummary = useMemo(() => {
    const counts = new Map();
    for (const item of products) {
      counts.set(item.category, (counts.get(item.category) || 0) + 1);
    }
    return Array.from(counts.entries()).slice(0, 4);
  }, [products]);

  const featuredProducts = useMemo(
    () =>
      [...products]
        .filter((item) => item.stock > 0)
        .sort((a, b) => b.rating - a.rating)
        .slice(0, 3),
    [products]
  );

  const dealProducts = useMemo(
    () =>
      [...products]
        .filter((item) => item.stock > 0 && item.discountPercentage >= 5)
        .sort((a, b) => b.discountPercentage - a.discountPercentage)
        .slice(0, 3),
    [products]
  );

  const customerReviews = useMemo(() => {
    const extracted = [];
    for (const product of products) {
      if (Array.isArray(product.reviews)) {
        for (const review of product.reviews) {
          extracted.push({
            id: `${product.id}-${review.reviewerName}-${review.date}`,
            reviewerName: review.reviewerName,
            rating: review.rating,
            comment: review.comment,
            productTitle: product.title,
          });
        }
      }
    }
    return extracted.filter((item) => item.rating >= 4).slice(0, 3);
  }, [products]);

  const heroSpotlight = featuredProducts[0] || products[0] || null;
  const [heroViewIdx, setHeroViewIdx] = useState(0);
  const heroImages = heroSpotlight?.images?.length
    ? heroSpotlight.images
    : [heroSpotlight?.thumbnail].filter(Boolean);
  const activeHeroImg = heroImages[heroViewIdx] || heroSpotlight?.thumbnail;

  return (
    <main id="main-content" className="catalog-container">
      {/* Split Editorial Hero Showcase */}
      <section className="hero-banner" aria-label="Sorotan butik">
        <div className="hero-banner__copy">
          <span className="hero-banner__eyebrow">
            GALERI SENOPATI NO. 24 · JAKARTA SELATAN
          </span>
          <h1>Igas Atelier</h1>
          <p>
            Kurasi jam tangan mekanis dan instrumen presisi dengan inspeksi
            kaliber di meja servis internal. Setiap unit dilengkapi garansi
            mesin 2 tahun dan visualisasi 3D multi-sudut.
          </p>
          <div className="hero-banner__actions">
            <Link to="/catalog" className="hero-btn-primary">
              Jelajahi Koleksi
            </Link>
            <Link to="/journal" className="hero-btn-link">
              Baca Jurnal Teknis
            </Link>
          </div>
        </div>

        {isLoading ? (
          <div className="hero-banner__skeleton shimmer" aria-hidden="true" />
        ) : heroSpotlight ? (
          <div className="hero-banner__preview">
            <div className="hero-3d-toolbar">
              <span className="hero-3d-badge">3D STUDIO VIEW</span>
              <div className="hero-3d-angles" role="group" aria-label="Sudut foto jam">
                {["Studio 3D", "Makro Detail", "Konstruksi"].map(
                  (label, idx) => (
                    <button
                      key={label}
                      type="button"
                      className={`hero-3d-angle-btn ${
                        heroViewIdx === idx ? "is-active" : ""
                      }`}
                      onClick={() => setHeroViewIdx(idx)}
                    >
                      {label}
                    </button>
                  )
                )}
              </div>
            </div>

            <Link
              to={`/product/${heroSpotlight.id}`}
              className="hero-banner__media-link watch-3d-stage"
              aria-label={`Lihat detail ${heroSpotlight.title}`}
            >
              <img
                src={activeHeroImg}
                alt={heroSpotlight.title}
                width="300"
                height="260"
                className="watch-3d-img"
                fetchPriority="high"
                decoding="async"
              />
            </Link>

            <div className="hero-banner__caption">
              <div className="hero-banner__caption-meta">
                <span className="hero-banner__kicker">
                  {heroSpotlight.brand} · {heroSpotlight.movement}
                </span>
                <Link
                  to={`/product/${heroSpotlight.id}`}
                  className="hero-banner__title"
                >
                  {heroSpotlight.title}
                </Link>
              </div>
              <div className="hero-banner__caption-right">
                <strong>{formatPrice(heroSpotlight.price)}</strong>
                <button
                  type="button"
                  className="hero-banner__quick-add"
                  onClick={() => onAddToCart(heroSpotlight)}
                  disabled={
                    (cartQtyMap.get(heroSpotlight.id) || 0) >=
                    heroSpotlight.stock
                  }
                >
                  + Keranjang
                </button>
              </div>
            </div>
          </div>
        ) : null}
      </section>

      {/* Category Quick-Browse Index */}
      {categorySummary.length > 0 && (
        <section className="category-index" aria-label="Telusuri kategori">
          {categorySummary.map(([cat, count]) => (
            <Link
              key={cat}
              to={`/catalog?category=${encodeURIComponent(cat)}`}
              className="category-index__item"
            >
              <span className="category-index__name">
                {formatCategoryLabel(cat)}
              </span>
              <span className="category-index__count">{count} unit</span>
            </Link>
          ))}
        </section>
      )}

      {/* Curated 3-Column Featured Products */}
      <section
        className="home-featured-section"
        aria-labelledby="featured-heading"
      >
        <div className="deals-head">
          <div>
            <h2 id="featured-heading">Kurasi Minggu Ini</h2>
            <span>3 jam tangan rating tertinggi dari koleksi aktif</span>
          </div>
          <Link to="/catalog" className="section-view-all">
            Lihat Semua Koleksi
          </Link>
        </div>

        {isLoading ? (
          <div className="product-grid" aria-busy="true">
            {Array.from({ length: 3 }, (_, index) => (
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
            <h2>Gagal memuat produk</h2>
            <p>{error}</p>
          </div>
        ) : (
          <div className="product-grid">
            {featuredProducts.map((product) => (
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
        )}
      </section>

      {/* Discount Shelf (3 columns) + Flash Sale Countdown Timer */}
      {dealProducts.length > 0 && (
        <section
          id="diskon"
          className="deals-section"
          aria-labelledby="deals-heading"
        >
          <div className="deals-head">
            <div>
              <h2 id="deals-heading">Harga Turun</h2>
              <span>Potongan langsung dari katalog aktif</span>
            </div>
            <FlashCountdown />
          </div>

          <div className="deals-list deals-list--3col">
            {dealProducts.map((deal) => {
              const original = deal.price / (1 - deal.discountPercentage / 100);
              const qtyInCart = cartQtyMap.get(deal.id) || 0;
              return (
                <div key={deal.id} className="deal-item">
                  <Link
                    to={`/product/${deal.id}`}
                    className="deal-item__media"
                    aria-label={`Lihat detail ${deal.title}`}
                  >
                    <img
                      src={deal.thumbnail}
                      alt={deal.title}
                      width="56"
                      height="56"
                      loading="lazy"
                      decoding="async"
                    />
                  </Link>

                  <div className="deal-item__info">
                    <span className="deal-item__off">
                      -{Math.round(deal.discountPercentage)}%
                    </span>
                    <Link
                      to={`/product/${deal.id}`}
                      className="deal-item__title"
                    >
                      {deal.title}
                    </Link>
                    <div className="deal-item__price">
                      <strong>{formatPrice(deal.price)}</strong>
                      <span>{formatPrice(original)}</span>
                    </div>
                  </div>

                  <button
                    type="button"
                    className="deal-item__btn"
                    onClick={() => onAddToCart(deal)}
                    disabled={qtyInCart >= deal.stock}
                    aria-label={`Tambah ${deal.title} ke keranjang`}
                  >
                    +
                  </button>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Editorial Horology Journal Section */}
      <section
        className="home-journal-section"
        aria-labelledby="journal-heading"
      >
        <div className="deals-head">
          <div>
            <h2 id="journal-heading">Catatan Horologi &amp; Meja Servis</h2>
            <span>
              Esai teknis dan panduan perawatan langsung dari watchmaker Galeri
              Senopati
            </span>
          </div>
          <Link to="/journal" className="section-view-all">
            Arsip Jurnal Lengkap
          </Link>
        </div>

        <div className="home-journal-grid">
          {articles[0] && (
            <article className="home-journal-lead">
              <Link
                to={`/journal/${articles[0].slug}`}
                className="home-journal-lead__media"
                aria-label={`Baca artikel ${articles[0].title}`}
              >
                <span className="journal-3d-badge">3D STUDIO DIAGRAM</span>
                <img
                  src={articles[0].coverImage}
                  alt={articles[0].imageAlt || articles[0].title}
                  width="640"
                  height="380"
                  loading="lazy"
                  decoding="async"
                />
              </Link>

              <div className="journal-card__meta">
                <span>Laporan Utama · {articles[0].category}</span>
                <span>
                  {articles[0].date} · {articles[0].readTime}
                </span>
              </div>

              <h3 className="home-journal-lead__title">
                <Link to={`/journal/${articles[0].slug}`}>
                  {articles[0].title}
                </Link>
              </h3>

              <p className="home-journal-lead__subtitle">
                {articles[0].subtitle}
              </p>

              <p className="home-journal-lead__excerpt">
                {articles[0].sections?.[0]?.body || articles[0].excerpt}
              </p>

              {articles[0].keySpecs?.length > 0 && (
                <dl className="home-journal-lead__specs">
                  {articles[0].keySpecs.map((spec) => (
                    <div key={spec.label}>
                      <dt>{spec.label}</dt>
                      <dd>{spec.value}</dd>
                    </div>
                  ))}
                </dl>
              )}

              <div className="home-journal-lead__footer">
                <div className="home-journal-lead__author">
                  <strong>{articles[0].author}</strong>
                  <span>{articles[0].authorRole}</span>
                </div>
                <Link
                  to={`/journal/${articles[0].slug}`}
                  className="journal-card__link"
                >
                  Baca Esai Lengkap →
                </Link>
              </div>
            </article>
          )}

          <div className="home-journal-list">
            {articles.slice(1).map((article) => (
              <article key={article.slug} className="home-journal-item">
                <div className="home-journal-item__row">
                  <Link
                    to={`/journal/${article.slug}`}
                    className="home-journal-item__media"
                    aria-label={article.title}
                  >
                    <img
                      src={article.coverImage}
                      alt={article.imageAlt || article.title}
                      width="136"
                      height="96"
                      loading="lazy"
                      decoding="async"
                    />
                  </Link>

                  <div className="home-journal-item__content">
                    <div className="journal-card__meta">
                      <span>{article.category}</span>
                      <span>{article.readTime}</span>
                    </div>
                    <h3>
                      <Link to={`/journal/${article.slug}`}>
                        {article.title}
                      </Link>
                    </h3>
                    <p>{article.excerpt}</p>
                  </div>
                </div>
                <div className="home-journal-item__footer">
                  <span>Oleh {article.author}</span>
                  <Link
                    to={`/journal/${article.slug}`}
                    className="journal-card__link"
                  >
                    Baca →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Minimalist Customer Reviews */}
      {customerReviews.length > 0 && (
        <section className="reviews-section" aria-labelledby="reviews-heading">
          <div className="deals-head">
            <div>
              <h2 id="reviews-heading">Ulasan Pembeli</h2>
              <span>Komentar langsung dari pembeli produk</span>
            </div>
          </div>

          <div className="reviews-grid">
            {customerReviews.map((review) => (
              <article key={review.id} className="review-card">
                <div
                  className="review-card__stars"
                  aria-label={`Rating ${review.rating} dari 5`}
                >
                  {Array.from({ length: 5 }, (_, idx) => (
                    <svg
                      key={idx}
                      viewBox="0 0 24 24"
                      width="14"
                      height="14"
                      fill={idx < review.rating ? "currentColor" : "none"}
                      stroke="currentColor"
                      strokeWidth="1.8"
                      aria-hidden="true"
                    >
                      <path d="M12 2.5l2.92 5.92 6.53.95-4.72 4.6 1.11 6.5L12 17.4l-5.84 3.07 1.11-6.5-4.72-4.6 6.53-.95L12 2.5z" />
                    </svg>
                  ))}
                </div>
                <p className="review-card__comment">
                  &ldquo;{review.comment}&rdquo;
                </p>
                <div className="review-card__meta">
                  <strong>{review.reviewerName}</strong>
                  <span>{review.productTitle}</span>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
