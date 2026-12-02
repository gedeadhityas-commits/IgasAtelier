import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import FlashCountdown from "../components/FlashCountdown";
import ProductCard from "../components/ProductCard";
import { useCurrency } from "../context/CurrencyContext";
import { useLanguage } from "../context/LanguageContext";
import { articles as fallbackArticles } from "../data/articles";
import { localizeArticle, localizeCategory } from "../data/translations";

export default function HomePage({
  products = [],
  articles = fallbackArticles,
  isLoading = false,
  error = "",
  onAddToCart,
  cartItems = [],
  wishlistIds = [],
  onToggleWishlist,
  compareIds = [],
  onToggleCompare,
  recentWatches = [],
  onQuickView,
}) {
  const { formatPrice } = useCurrency();
  const { lang, t } = useLanguage();
  const localizedArticles = useMemo(
    () => articles.map((art) => localizeArticle(art, lang)),
    [articles, lang]
  );

  const cartQtyMap = useMemo(() => {
    const map = new Map();
    for (const item of cartItems) {
      map.set(item.id, item.quantity);
    }
    return map;
  }, [cartItems]);

  const wishlistSet = useMemo(() => new Set(wishlistIds), [wishlistIds]);
  const compareSet = useMemo(() => new Set(compareIds), [compareIds]);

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
      <section
        className="hero-banner"
        aria-label={t("Sorotan butik", "精品店臻选", "Boutique spotlight")}
      >
        <div className="hero-banner__copy">
          <span className="hero-banner__eyebrow">
            {t(
              "GALERI SENOPATI NO. 24 · JAKARTA SELATAN",
              "雅加达南部 SENOPATI 画廊 24 号",
              "GALERI SENOPATI NO. 24 · SOUTH JAKARTA"
            )}
          </span>
          <h1>Igas Atelier</h1>
          <p>
            {t(
              "Kurasi jam tangan mekanis dan instrumen presisi dengan inspeksi kaliber di meja servis internal. Setiap unit dilengkapi garansi mesin 2 tahun dan visualisasi 3D multi-sudut.",
              "精选原装机械腕表与精密计时仪器，每枚腕表均经过内部制表工作室机芯检测，随附两年官方机芯保修与多角度 3D 展示。",
              "Curated mechanical watches and precision timepieces inspected on our in-house watchmaking bench. Every piece includes a 2-year movement warranty and multi-angle 3D views."
            )}
          </p>
          <div className="hero-banner__actions">
            <Link to="/catalog" className="hero-btn-primary">
              {t("Jelajahi Koleksi", "探索表款", "Explore Collection")}
            </Link>
            <Link to="/journal" className="hero-btn-link">
              {t("Baca Jurnal Teknis", "阅读技术期刊", "Read Technical Journal")}
            </Link>
          </div>
        </div>

        {isLoading ? (
          <div className="hero-banner__skeleton shimmer" aria-hidden="true" />
        ) : heroSpotlight ? (
          <div className="hero-banner__preview">
            <div className="hero-3d-toolbar">
              <span className="hero-3d-badge">
                {t("3D STUDIO VIEW", "3D 棚拍视图", "3D STUDIO VIEW")}
              </span>
              <div
                className="hero-3d-angles"
                role="group"
                aria-label={t("Sudut foto jam", "腕表视角", "Watch camera angles")}
              >
                {[
                  t("Studio 3D", "3D 主图", "3D Studio"),
                  t("Makro Detail", "微距细节", "Macro Detail"),
                  t("Konstruksi", "材质构造", "Construction"),
                ].map((label, idx) => (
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
                ))}
              </div>
            </div>

            <Link
              to={`/product/${heroSpotlight.id}`}
              className="hero-banner__media-link watch-3d-stage"
              aria-label={t(
                `Lihat detail ${heroSpotlight.title}`,
                `查看 ${heroSpotlight.title} 详情`,
                `View details for ${heroSpotlight.title}`
              )}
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
                  {t("+ Keranjang", "+ 加购", "+ Add")}
                </button>
              </div>
            </div>
          </div>
        ) : null}
      </section>

      {/* Category Quick-Browse Index */}
      {categorySummary.length > 0 && (
        <section
          className="category-index"
          aria-label={t("Telusuri kategori", "按分类浏览", "Browse by category")}
        >
          {categorySummary.map(([cat, count]) => (
            <Link
              key={cat}
              to={`/catalog?category=${encodeURIComponent(cat)}`}
              className="category-index__item"
            >
              <span className="category-index__name">
                {localizeCategory(cat, lang)}
              </span>
              <span className="category-index__count">
                {t(`${count} unit`, `${count} 枚`, `${count} pieces`)}
              </span>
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
            <h2 id="featured-heading">
              {t("Kurasi Minggu Ini", "本周臻选表款", "Curated This Week")}
            </h2>
            <span>
              {t(
                "3 jam tangan rating tertinggi dari koleksi aktif",
                "精选馆内评分最高的 3 枚典藏腕表",
                "Top 3 highest-rated timepieces from our active collection"
              )}
            </span>
          </div>
          <Link to="/catalog" className="section-view-all">
            {t("Lihat Semua Koleksi", "查看全部表款", "View All Collection")}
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
            <h2>{t("Gagal memuat produk", "加载产品失败", "Failed to load products")}</h2>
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
                isCompared={compareSet.has(product.id)}
                onToggleCompare={onToggleCompare}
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
              <h2 id="deals-heading">{t("Harga Turun", "限时特惠", "Price Drops")}</h2>
              <span>
                {t(
                  "Potongan langsung dari katalog aktif",
                  "在售精选腕表限时直降",
                  "Direct reductions across our active catalog"
                )}
              </span>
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
                    aria-label={t(
                      `Lihat detail ${deal.title}`,
                      `查看 ${deal.title} 详情`,
                      `View details for ${deal.title}`
                    )}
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
                    aria-label={t(
                      `Tambah ${deal.title} ke keranjang`,
                      `将 ${deal.title} 加入购物车`,
                      `Add ${deal.title} to cart`
                    )}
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
            <h2 id="journal-heading">
              {t("Catatan Horologi & Meja Servis", "制表工坊日志与保养手记", "Horology Notes & Service Bench")}
            </h2>
            <span>
              {t(
                "Esai teknis dan panduan perawatan langsung dari watchmaker Galeri Senopati",
                "来自 Senopati 画廊制表技师的一线机芯检测实录与护理指南",
                "Technical essays and care guides straight from our Senopati Gallery watchmakers"
              )}
            </span>
          </div>
          <Link to="/journal" className="section-view-all">
            {t("Arsip Jurnal Lengkap", "浏览全部日志", "Full Journal Archive")}
          </Link>
        </div>

        <div className="home-journal-grid">
          {localizedArticles[0] && (
            <article className="home-journal-lead">
              <Link
                to={`/journal/${localizedArticles[0].slug}`}
                className="home-journal-lead__media"
                aria-label={t(
                  `Baca artikel ${localizedArticles[0].title}`,
                  `阅读文章 ${localizedArticles[0].title}`,
                  `Read article ${localizedArticles[0].title}`
                )}
              >
                <span className="journal-3d-badge">
                  {t("3D STUDIO DIAGRAM", "3D 棚拍图解", "3D STUDIO DIAGRAM")}
                </span>
                <img
                  src={localizedArticles[0].coverImage}
                  alt={localizedArticles[0].imageAlt || localizedArticles[0].title}
                  width="640"
                  height="380"
                  loading="lazy"
                  decoding="async"
                />
              </Link>

              <div className="journal-card__meta">
                <span>
                  {t("Laporan Utama", "重点报告")} ·{" "}
                  {localizedArticles[0].category}
                </span>
                <span>
                  {localizedArticles[0].date} · {localizedArticles[0].readTime}
                </span>
              </div>

              <h3 className="home-journal-lead__title">
                <Link to={`/journal/${localizedArticles[0].slug}`}>
                  {localizedArticles[0].title}
                </Link>
              </h3>

              <p className="home-journal-lead__subtitle">
                {localizedArticles[0].subtitle}
              </p>

              <p className="home-journal-lead__excerpt">
                {localizedArticles[0].excerpt}
              </p>

              {localizedArticles[0].keySpecs?.length > 0 && (
                <dl className="home-journal-lead__specs">
                  {localizedArticles[0].keySpecs.map((spec) => (
                    <div key={spec.label}>
                      <dt>{spec.label}</dt>
                      <dd>{spec.value}</dd>
                    </div>
                  ))}
                </dl>
              )}

              <div className="home-journal-lead__footer">
                <div className="home-journal-lead__author">
                  <strong>{localizedArticles[0].author}</strong>
                  <span>{localizedArticles[0].authorRole}</span>
                </div>
                <Link
                  to={`/journal/${localizedArticles[0].slug}`}
                  className="journal-card__link"
                >
                  {t("Baca Esai Lengkap →", "阅读全文 →", "Read Full Essay →")}
                </Link>
              </div>
            </article>
          )}

          <div className="home-journal-list">
            {localizedArticles.slice(1).map((article) => (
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
                  <span>
                    {t(`Oleh ${article.author}`, `作者：${article.author}`, `By ${article.author}`)}
                  </span>
                  <Link
                    to={`/journal/${article.slug}`}
                    className="journal-card__link"
                  >
                    {t("Baca →", "阅读 →", "Read →")}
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
              <h2 id="reviews-heading">
                {t("Ulasan Pembeli", "表友实戴评价", "Collector Reviews")}
              </h2>
              <span>
                {t(
                  "Komentar langsung dari pembeli produk",
                  "来自真实藏家与买家的佩戴反馈",
                  "Verified notes from owners & collectors"
                )}
              </span>
            </div>
          </div>

          <div className="reviews-grid">
            {customerReviews.map((review) => (
              <article key={review.id} className="review-card">
                <div
                  className="review-card__stars"
                  aria-label={t(
                    `Rating ${review.rating} dari 5`,
                    `评分 ${review.rating} / 5`,
                    `Rated ${review.rating} out of 5`
                  )}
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

      {recentWatches.length > 0 && (
        <section className="recent-strip-section" aria-labelledby="home-recent-heading">
          <div className="deals-head">
            <div>
              <h2 id="home-recent-heading">
                {t("Terakhir Dilihat", "最近浏览", "Recently Viewed")}
              </h2>
              <span>
                {t(
                  "Lanjutkan inspeksi unit yang sempat Anda buka",
                  "继续查看您刚关注的腕表细节",
                  "Pick up right where you left off"
                )}
              </span>
            </div>
            <Link to="/catalog" className="section-view-all">
              {t("Lihat Katalog", "浏览目录", "View Catalog")}
            </Link>
          </div>
          <div className="recent-strip">
            {recentWatches.map((item) => (
              <Link
                key={item.id}
                to={`/product/${item.id}`}
                className="recent-strip__item"
              >
                <img src={item.thumbnail} alt="" width="48" height="48" />
                <div>
                  <strong>{item.title}</strong>
                  <span>
                    {item.brand} · {formatPrice(item.price)}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
