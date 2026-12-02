import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";
import { products } from "../data/product";

const DEFAULT_TILT = { rx: 0, ry: 0, glareX: 50, glareY: 35 };

export const NotFound = () => {
  const { pathname } = useLocation();
  const { t } = useLanguage();
  const [tilt, setTilt] = useState(DEFAULT_TILT);
  const spotlightWatches = products.slice(0, 3);

  const handleMouseMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;
    setTilt({
      rx: Number(((0.5 - y) * 14).toFixed(2)),
      ry: Number(((x - 0.5) * 16).toFixed(2)),
      glareX: Math.round(x * 100),
      glareY: Math.round(y * 100),
    });
  };

  return (
    <main id="main-content" className="catalog-container">
      <section className="notfound-card" aria-labelledby="notfound-heading">
        <div className="notfound-card__copy">
          <div className="notfound-card__kicker">
            <span>
              {t(
                "IGAS ATELIER · STATUS 404",
                "IGAS ATELIER · 404 状态",
                "IGAS ATELIER · STATUS 404"
              )}
            </span>
            <span className="notfound-card__path" title={pathname}>
              {pathname}
            </span>
          </div>

          <div className="notfound-card__code" aria-hidden="true">
            404
          </div>

          <h1 id="notfound-heading" className="notfound-card__title">
            {t("Halaman Tidak Ditemukan", "页面未找到", "Page Not Found")}
          </h1>

          <p className="notfound-card__desc">
            {t(
              "Referensi rute atau halaman yang Anda tuju tidak tersedia di arsip Igas Atelier. Periksa kembali alamat tautan atau lanjutkan menjelajahi koleksi jam tangan dan jurnal teknis kami.",
              "您访问的链接或页面在 Igas Atelier 档案中不存在。请核对网址，或继续浏览我们的典藏腕表与制表日志。",
              "The route or page you requested is not available in the Igas Atelier archive. Check the URL or continue exploring our watch collection and technical journal."
            )}
          </p>

          <div className="notfound-card__actions">
            <Link to="/" className="hero-btn-primary">
              {t("Kembali ke Beranda", "返回首页", "Back to Home")}
            </Link>
            <Link to="/catalog" className="drawer-secondary-btn">
              {t("Jelajahi Katalog", "浏览表款目录", "Explore Catalog")}
            </Link>
          </div>

          <nav
            className="notfound-card__quicklinks"
            aria-label={t("Tautan cepat", "快速导航", "Quick links")}
          >
            <span>{t("Navigasi cepat:", "快速直达：", "Quick links:")}</span>
            <Link to="/journal">{t("Jurnal Horologi", "腕表志", "Horology Journal")}</Link>
            <Link to="/cart">{t("Keranjang", "购物车", "Cart")}</Link>
            <Link to="/contact">{t("Kontak & FAQ", "联系与常见问答", "Contact & FAQ")}</Link>
          </nav>
        </div>

        <div className="notfound-card__visual">
          <div
            className="notfound-3d-frame"
            onMouseMove={handleMouseMove}
            onMouseLeave={() => setTilt(DEFAULT_TILT)}
          >
            <div className="detail-3d-hud">
              <span className="detail-3d-hud__badge">
                {t(
                  "CALIBRE CHECK · OFF-AXIS 404",
                  "机芯校准 · 偏轴 404",
                  "CALIBRE CHECK · OFF-AXIS 404"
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
                transform: `perspective(850px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) scale3d(1.02, 1.02, 1.02)`,
              }}
            >
              <img
                src="/images/articles/calibre-movement-3d.jpg"
                alt={t(
                  "Makro mesin kaliber mekanis Igas Atelier",
                  "Igas Atelier 机械机芯微距图",
                  "Macro view of an Igas Atelier mechanical calibre movement"
                )}
                width="640"
                height="380"
                className="notfound-3d-img"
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

          <div className="notfound-suggestions">
            <span className="notfound-suggestions__label">
              {t("Koleksi Pilihan di Galeri", "馆藏精选腕表", "Featured Gallery Timepieces")}
            </span>
            <div className="notfound-suggestions__list">
              {spotlightWatches.map((watch) => (
                <Link
                  key={watch.id}
                  to={`/product/${watch.id}`}
                  className="notfound-watch-pill"
                >
                  <img
                    src={watch.thumbnail}
                    alt={watch.title}
                    width="44"
                    height="44"
                  />
                  <div>
                    <strong>{watch.title}</strong>
                    <span>
                      {watch.brand} · {watch.caseSize}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default NotFound;
