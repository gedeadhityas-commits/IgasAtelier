import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useCurrency } from "../context/CurrencyContext";
import { useLanguage } from "../context/LanguageContext";
import { articles as fallbackArticles } from "../data/articles";
import { products as fallbackWatches } from "../data/product";
import { localizeArticle } from "../data/translations";

const DEFAULT_TILT = { rx: 0, ry: 0, glareX: 50, glareY: 30 };

export default function JournalPage({
  products = [],
  articles = fallbackArticles,
}) {
  const { slug } = useParams();
  const { formatPrice } = useCurrency();
  const { lang, t } = useLanguage();
  const [tiltState, setTiltState] = useState({ slug, ...DEFAULT_TILT });
  const [readProgress, setReadProgress] = useState(0);
  const tilt = tiltState.slug === slug ? tiltState : DEFAULT_TILT;

  useEffect(() => {
    if (!slug) return;
    const updateProgress = () => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setReadProgress(0);
        return;
      }
      setReadProgress(Math.min(1, Math.max(0, window.scrollY / docHeight)));
    };
    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    return () => window.removeEventListener("scroll", updateProgress);
  }, [slug]);

  const localizedArticles = useMemo(
    () => articles.map((item) => localizeArticle(item, lang)),
    [articles, lang]
  );

  const handleHeroMouseMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;
    setTiltState({
      slug,
      rx: Number(((0.5 - y) * 14).toFixed(2)),
      ry: Number(((x - 0.5) * 16).toFixed(2)),
      glareX: Math.round(x * 100),
      glareY: Math.round(y * 100),
    });
  };

  const resetHeroTilt = () => {
    setTiltState({ slug, ...DEFAULT_TILT });
  };

  const catalogSource = products.length > 0 ? products : fallbackWatches;

  const activeArticle = useMemo(() => {
    if (!slug) return null;
    return localizedArticles.find((item) => item.slug === slug) || null;
  }, [slug, localizedArticles]);

  const relatedWatches = useMemo(() => {
    if (!activeArticle) return [];
    return catalogSource.filter((watch) =>
      activeArticle.relatedSkus?.includes(watch.sku)
    );
  }, [activeArticle, catalogSource]);

  const otherArticles = useMemo(() => {
    if (!activeArticle) return localizedArticles.slice(1);
    return localizedArticles.filter((item) => item.slug !== activeArticle.slug);
  }, [activeArticle, localizedArticles]);

  if (slug && !activeArticle) {
    return (
      <main id="main-content" className="catalog-container">
        <div className="detail-breadcrumb">
          <Link to="/journal">
            {t("← Kembali ke Jurnal Horologi", "← 返回腕表志列表", "← Back to Horology Journal")}
          </Link>
        </div>
        <div className="state-box" role="alert">
          <h2>{t("Catatan tidak ditemukan", "未找到该篇文章", "Note not found")}</h2>
          <p>
            {t(
              "Artikel yang Anda cari tidak tersedia di arsip kami.",
              "您查找的文章暂未收录于本档案馆。",
              "The article you are looking for is not available in our archive."
            )}
          </p>
          <Link to="/journal" className="state-box__btn">
            {t("Lihat Semua Catatan", "查看全部文章", "View All Notes")}
          </Link>
        </div>
      </main>
    );
  }

  if (activeArticle) {
    return (
      <main id="main-content" className="catalog-container">
        <div className="reading-progress-track" aria-hidden="true">
          <div
            className="reading-progress-bar"
            style={{ transform: `scaleX(${slug ? readProgress : 0})` }}
          />
        </div>
        <div className="detail-breadcrumb">
          <Link to="/journal">
            {t("← Kembali ke Jurnal Horologi", "← 返回腕表志列表", "← Back to Horology Journal")}
          </Link>
        </div>

        <article className="journal-reader">
          <header className="journal-reader__header">
            <div className="journal-reader__kicker">
              <span>{activeArticle.category}</span>
              <span aria-hidden="true">·</span>
              <span>{activeArticle.date}</span>
              <span aria-hidden="true">·</span>
              <span>{activeArticle.readTime}</span>
            </div>

            <h1 className="journal-reader__title">{activeArticle.title}</h1>
            <p className="journal-reader__subtitle">{activeArticle.subtitle}</p>

            <div className="journal-reader__byline">
              <div>
                <strong>{activeArticle.author}</strong>
                <span>{activeArticle.authorRole}</span>
              </div>
            </div>
          </header>

          <div className="journal-reader__layout">
            <div className="journal-reader__body">
              {activeArticle.coverImage && (
                <figure className="journal-reader__figure">
                  <div
                    className="journal-reader__hero-3d"
                    onMouseMove={handleHeroMouseMove}
                    onMouseLeave={resetHeroTilt}
                  >
                    <div className="detail-3d-hud">
                      <span className="detail-3d-hud__badge">
                        {t(
                          "3D TECHNICAL VISUAL · GERAKKAN KURSOR",
                          "3D 技术实拍图 · 移动光标交互",
                          "3D TECHNICAL VISUAL · MOVE CURSOR"
                        )}
                      </span>
                      {(tilt.rx !== 0 || tilt.ry !== 0) && (
                        <span className="detail-3d-hud__coords">
                          X:{tilt.rx}° Y:{tilt.ry}°
                        </span>
                      )}
                    </div>
                    <div
                      className="detail-3d-rotor"
                      style={{
                        transform: `perspective(950px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) scale3d(1.015, 1.015, 1.015)`,
                      }}
                    >
                      <img
                        src={activeArticle.coverImage}
                        alt={activeArticle.imageAlt || activeArticle.title}
                        width="640"
                        height="380"
                        className="journal-reader__hero-img"
                      />
                      <div
                        className="detail-3d-glare"
                        style={{
                          background: `radial-gradient(circle at ${tilt.glareX}% ${tilt.glareY}%, rgba(255,255,255,0.22), transparent 58%)`,
                        }}
                        aria-hidden="true"
                      />
                    </div>
                  </div>
                  {activeArticle.imageCaption && (
                    <figcaption className="journal-reader__caption">
                      {activeArticle.imageCaption}
                    </figcaption>
                  )}
                </figure>
              )}

              {activeArticle.sections.map((sec) => (
                <section key={sec.heading} className="journal-reader__section">
                  <h2>{sec.heading}</h2>
                  <p>{sec.body}</p>
                </section>
              ))}

              {activeArticle.pullQuote && (
                <blockquote className="journal-pullquote">
                  <p>&ldquo;{activeArticle.pullQuote}&rdquo;</p>
                  <cite>
                    — {activeArticle.author},{" "}
                    {t("Meja Servis Senopati", "Senopati 制表维修室", "Senopati Service Bench")}
                  </cite>
                </blockquote>
              )}
            </div>

            <aside
              className="journal-reader__aside"
              aria-label={t("Ringkasan teknis", "技术参数摘要", "Technical summary")}
            >
              {activeArticle.keySpecs?.length > 0 && (
                <div className="journal-spec-box">
                  <h2>{t("Parameter Teknis", "核心技术参数", "Technical Parameters")}</h2>
                  <dl>
                    {activeArticle.keySpecs.map((spec) => (
                      <div key={spec.label}>
                        <dt>{spec.label}</dt>
                        <dd>{spec.value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              )}

              {relatedWatches.length > 0 && (
                <div className="journal-related-box">
                  <h2>{t("Referensi Terkait di Katalog", "相关馆藏表款", "Related Catalog References")}</h2>
                  <div className="journal-related-list">
                    {relatedWatches.map((watch) => (
                      <Link
                        key={watch.id}
                        to={`/product/${watch.id}`}
                        className="journal-watch-item"
                      >
                        <div className="journal-watch-item__media journal-watch-item__media--3d">
                          <img
                            src={watch.images?.[1] || watch.thumbnail}
                            alt={watch.title}
                            width="60"
                            height="60"
                            loading="lazy"
                          />
                        </div>
                        <div className="journal-watch-item__info">
                          <span className="journal-watch-item__sku">
                            {watch.brand} · {watch.caseSize}
                          </span>
                          <strong>{watch.title}</strong>
                          <span>{formatPrice(watch.price)}</span>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </aside>
          </div>
        </article>

        <section
          className="journal-more-section"
          aria-labelledby="more-journal-heading"
        >
          <div className="deals-head">
            <div>
              <h2 id="more-journal-heading">
                {t("Catatan Lain dari Meja Servis", "更多制表工坊手记", "More Service Bench Notes")}
              </h2>
              <span>
                {t(
                  "Arsip panduan teknis dan ergonomi jam tangan",
                  "机械表保养、佩戴比例与材质档案",
                  "Archive of technical horology & ergonomics guides"
                )}
              </span>
            </div>
          </div>

          <div className="journal-cards-grid">
            {otherArticles.map((item) => (
              <article key={item.slug} className="journal-card">
                {item.coverImage && (
                  <Link
                    to={`/journal/${item.slug}`}
                    className="journal-card__media"
                    aria-label={item.title}
                  >
                    <span className="journal-3d-badge">
                      {t("3D RENDER", "3D 渲染图", "3D RENDER")}
                    </span>
                    <img
                      src={item.coverImage}
                      alt={item.imageAlt || item.title}
                      width="640"
                      height="380"
                      loading="lazy"
                    />
                  </Link>
                )}
                <div className="journal-card__meta">
                  <span>{item.category}</span>
                  <span>{item.readTime}</span>
                </div>
                <h3 className="journal-card__title">
                  <Link to={`/journal/${item.slug}`}>{item.title}</Link>
                </h3>
                <p className="journal-card__excerpt">{item.excerpt}</p>
                <div className="journal-card__footer">
                  <span>
                    {t(`Oleh ${item.author}`, `作者：${item.author}`, `By ${item.author}`)}
                  </span>
                  <Link
                    to={`/journal/${item.slug}`}
                    className="journal-card__link"
                  >
                    {t("Baca Catatan →", "阅读全文 →", "Read Note →")}
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>
    );
  }

  const leadArticle = localizedArticles[0];
  const secondaryArticles = localizedArticles.slice(1);
  const leadWatches = catalogSource.filter((w) =>
    leadArticle?.relatedSkus?.includes(w.sku)
  );

  return (
    <main id="main-content" className="catalog-container">
      <div className="detail-breadcrumb">
        <Link to="/">{t("← Kembali ke Beranda", "← 返回首页", "← Back to Home")}</Link>
      </div>

      <div className="catalog-head">
        <div className="catalog-head__left">
          <h1 className="catalog-heading">
            {t("Jurnal & Catatan Meja Servis", "制表工坊日志", "Journal & Service Bench Notes")}
          </h1>
          <p className="catalog-lead">
            {t(
              "Tulisan teknis dari watchmaker dan kurator kami di Galeri Senopati mengenai proporsi casing, kaliber mesin, dan perawatan harian.",
              "由 Senopati 画廊制表技师与策展团队撰写的表壳比例、机芯技术与日常养护专栏。",
              "Technical writings from our Galeri Senopati watchmakers and curators on case proportions, calibres, and daily watch care."
            )}
          </p>
        </div>
      </div>

      {leadArticle && (
        <section
          className="journal-lead-card"
          aria-label={t("Artikel utama", "重点专栏", "Featured article")}
        >
          <div className="journal-lead-card__content">
            <div className="journal-reader__kicker">
              <span>{t("Laporan Utama", "重点报告", "Featured Report")}</span>
              <span aria-hidden="true">·</span>
              <span>{leadArticle.category}</span>
              <span aria-hidden="true">·</span>
              <span>{leadArticle.readTime}</span>
            </div>

            <h2>
              <Link to={`/journal/${leadArticle.slug}`}>
                {leadArticle.title}
              </Link>
            </h2>
            <p className="journal-lead-card__subtitle">
              {leadArticle.subtitle}
            </p>
            <p className="journal-lead-card__excerpt">{leadArticle.excerpt}</p>

            <div className="journal-lead-card__meta">
              <div>
                <strong>{leadArticle.author}</strong>
                <span>{leadArticle.authorRole}</span>
              </div>
              <Link
                to={`/journal/${leadArticle.slug}`}
                className="hero-btn-primary"
              >
                {t("Baca Laporan Lengkap", "阅读完整报告", "Read Full Report")}
              </Link>
            </div>
          </div>

          <div className="journal-lead-card__side">
            {leadArticle.coverImage && (
              <Link
                to={`/journal/${leadArticle.slug}`}
                className="journal-lead-card__media"
                aria-label={leadArticle.title}
              >
                <span className="journal-3d-badge">
                  {t("3D STUDIO VISUAL", "3D 棚拍图解", "3D STUDIO VISUAL")}
                </span>
                <img
                  src={leadArticle.coverImage}
                  alt={leadArticle.imageAlt || leadArticle.title}
                  width="640"
                  height="380"
                />
              </Link>
            )}

            <div className="journal-spec-box">
              <h3>{t("Data Pengukuran Galeri", "画廊实测数据", "Gallery Bench Measurements")}</h3>
              <dl>
                {leadArticle.keySpecs.map((spec) => (
                  <div key={spec.label}>
                    <dt>{spec.label}</dt>
                    <dd>{spec.value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            {leadWatches.length > 0 && (
              <div className="journal-lead-watches">
                <span className="journal-lead-watches__label">
                  {t(
                    "Model yang Diuji dalam Artikel (3D View):",
                    "文中实测表款（3D 视图）：",
                    "Featured Models in Report (3D View):"
                  )}
                </span>
                <div className="journal-lead-watches__row">
                  {leadWatches.map((w) => (
                    <Link
                      key={w.id}
                      to={`/product/${w.id}`}
                      className="journal-mini-watch"
                    >
                      <img
                        src={w.images?.[1] || w.thumbnail}
                        alt={w.title}
                        width="48"
                        height="48"
                      />
                      <div>
                        <strong>{w.brand}</strong>
                        <span>{w.caseSize}</span>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      <section
        className="journal-more-section"
        aria-label={t("Daftar artikel", "文章列表", "Articles list")}
      >
        <div className="journal-cards-grid">
          {secondaryArticles.map((item) => (
            <article key={item.slug} className="journal-card">
              {item.coverImage && (
                <Link
                  to={`/journal/${item.slug}`}
                  className="journal-card__media"
                  aria-label={item.title}
                >
                  <span className="journal-3d-badge">
                    {t("3D RENDER", "3D 渲染图", "3D RENDER")}
                  </span>
                  <img
                    src={item.coverImage}
                    alt={item.imageAlt || item.title}
                    width="640"
                    height="380"
                    loading="lazy"
                  />
                </Link>
              )}
              <div className="journal-card__meta">
                <span>{item.category}</span>
                <span>{item.date}</span>
              </div>
              <h2 className="journal-card__title">
                <Link to={`/journal/${item.slug}`}>{item.title}</Link>
              </h2>
              <p className="journal-card__excerpt">{item.subtitle}</p>
              <dl className="journal-card__specs">
                {item.keySpecs?.slice(0, 2).map((spec) => (
                  <div key={spec.label}>
                    <dt>{spec.label}</dt>
                    <dd>{spec.value}</dd>
                  </div>
                ))}
              </dl>
              <div className="journal-card__footer">
                <span>
                  {item.author} · {item.readTime}
                </span>
                <Link
                  to={`/journal/${item.slug}`}
                  className="journal-card__link"
                >
                  {t("Baca Catatan →", "阅读全文 →", "Read Note →")}
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
