import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import { useCurrency } from "../context/CurrencyContext";
import { useLanguage } from "../context/LanguageContext";
import { articles } from "../data/articles";
import { products as fallbackWatches } from "../data/product";
import {
  localizeArticle,
  localizeCategory,
  localizeProduct,
} from "../data/translations";

function parseCaseMm(caseSize) {
  const match = String(caseSize || "").match(/[\d.]+/);
  return match ? Number(match[0]) : 40;
}

export default function ProductDetailPage({
  products = [],
  onAddToCart,
  wishlistIds = [],
  onToggleWishlist,
  compareIds = [],
  onToggleCompare,
  recentWatches = [],
  onRecordView,
  onQuickView,
}) {
  const { id } = useParams();
  const { formatPrice } = useCurrency();
  const { lang, t } = useLanguage();
  const [activeImage, setActiveImage] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [wristCm, setWristCm] = useState(16.5);
  const [installmentMonths, setInstallmentMonths] = useState(6);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, glareX: 50, glareY: 30 });

  const catalogSource = products.length > 0 ? products : fallbackWatches;

  const rawProduct = useMemo(
    () => catalogSource.find((p) => String(p.id) === String(id)) || null,
    [catalogSource, id]
  );
  const product = localizeProduct(rawProduct, lang);

  const viewLabels = [
    t("Foto Studio 3D", "3D 棚拍主图", "3D Studio Photo"),
    t("Makro Kaliber / Gasket", "机芯/密封微距", "Macro Calibre / Gasket"),
    t("Konstruksi & Material", "表壳材质构造", "Construction & Material"),
  ];

  const relatedArticle = useMemo(() => {
    const match =
      (product &&
        articles.find((art) => art.relatedSkus?.includes(product.sku))) ||
      articles[0];
    return localizeArticle(match, lang);
  }, [product, lang]);

  const relatedProducts = useMemo(() => {
    if (!rawProduct) return [];
    const sameCategory = catalogSource.filter(
      (item) => item.category === rawProduct.category && item.id !== rawProduct.id
    );
    if (sameCategory.length >= 3) return sameCategory.slice(0, 3);
    const others = catalogSource.filter(
      (item) => item.id !== rawProduct.id && item.category !== rawProduct.category
    );
    return [...sameCategory, ...others].slice(0, 3);
  }, [catalogSource, rawProduct]);

  useEffect(() => {
    setQuantity(1);
    setActiveImage(rawProduct?.images?.[0] || rawProduct?.thumbnail || "");
    setTilt({ rx: 0, ry: 0, glareX: 50, glareY: 30 });
    if (rawProduct?.id) {
      onRecordView?.(rawProduct.id);
    }
  }, [id, rawProduct, onRecordView]);

  const handleStageMouseMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;
    const ry = Number(((x - 0.5) * 22).toFixed(2));
    const rx = Number(((0.5 - y) * 18).toFixed(2));
    setTilt({
      rx,
      ry,
      glareX: Math.round(x * 100),
      glareY: Math.round(y * 100),
    });
  };

  const resetStageTilt = () => {
    setTilt({ rx: 0, ry: 0, glareX: 50, glareY: 30 });
  };

  const getStockStatus = (currentStock) => {
    if (currentStock === 0) {
      return { label: t("Habis", "售罄", "Out of Stock"), className: "stock-badge--empty" };
    }
    if (currentStock <= 5) {
      return {
        label: t(
          `Menipis - Tersisa ${currentStock} unit`,
          `库存紧张 - 仅余 ${currentStock} 枚`,
          `Low Stock - Only ${currentStock} left`
        ),
        className: "stock-badge--low is-urgent",
      };
    }
    return {
      label: t(
        `Tersedia (${currentStock} unit)`,
        `现货供应 (${currentStock} 枚)`,
        `In Stock (${currentStock} available)`
      ),
      className: "stock-badge--ready",
    };
  };

  if (!product) {
    return (
      <main className="catalog-container">
        <div className="detail-breadcrumb">
          <Link to="/catalog" className="detail-back-link">
            {t("← Kembali ke Katalog", "← 返回表款目录", "← Back to Catalog")}
          </Link>
        </div>
        <div className="state-box state-box--error" role="alert">
          <h2>{t("Jam tangan tidak ditemukan", "未找到该腕表", "Watch not found")}</h2>
          <p>
            {t(
              "Referensi dengan ID tersebut tidak tersedia di katalog saat ini.",
              "当前目录中暂无此编号的腕表。",
              "No timepiece with that reference ID is currently in the catalog."
            )}
          </p>
          <Link to="/catalog" className="state-box__btn">
            {t("← Kembali ke Katalog", "← 返回表款目录", "← Back to Catalog")}
          </Link>
        </div>
      </main>
    );
  }

  const gallery = product.images?.length
    ? product.images
    : [product.thumbnail].filter(Boolean);
  const stockStatus = getStockStatus(product.stock);
  const isOutOfStock = product.stock === 0;
  const formattedPrice = formatPrice(product.price);
  const formattedRating = Number(product.rating).toFixed(1);
  const isWishlisted = wishlistIds.includes(rawProduct.id);
  const isCompared = compareIds.includes(rawProduct.id);
  const caseMm = parseCaseMm(product.caseSize);
  const wristWidthMm = Number((wristCm * 3.25).toFixed(1));
  const coveragePct = Math.min(100, Math.round((caseMm / wristWidthMm) * 100));
  const fitVerdict =
    coveragePct < 70
      ? {
          title: t("Ramping & Klasik", "纤细古典比例", "Sleek & Classic"),
          detail: t(
            "Menyisakan ruang strap yang lega di sisi kiri-kanan tangan dan mudah masuk di bawah manset kemeja.",
            "表壳两侧留白充足，日常舒适且易于收进衬衫袖口。",
            "Leaves generous strap margin on both sides and slides easily under a shirt cuff."
          ),
        }
      : coveragePct <= 85
      ? {
          title: t("Proporsional Ideal", "黄金平衡贴合", "Ideal Balanced Fit"),
          detail: t(
            "Ukuran casing pas di tengah punggung tangan sehingga lug tidak menonjol melebihi tepi pergelangan.",
            "表径比例居中协调，表耳贴合腕面且不会超出边缘。",
            "Centered balance on the top of your wrist so lugs stay cleanly inside your wrist edges."
          ),
        }
      : {
          title: t("Tampilan Besar (Bold)", "硬朗大气风格", "Bold Statement Fit"),
          detail: t(
            "Diameter jam memenuhi hampir seluruh lebar tangan Anda—cocok bila Anda menyukai gaya sporty yang menonjol.",
            "表径几乎覆盖手腕宽度，适合偏爱醒目运动风的佩戴者。",
            "The case spans nearly your full wrist width—great if you prefer a strong sporty presence."
          ),
        };
  const filteredRecent = recentWatches.filter(
    (item) => String(item.id) !== String(rawProduct.id)
  );

  return (
    <main className="catalog-container">
      <div className="detail-breadcrumb">
        <Link to="/catalog" className="detail-back-link">
          {t("← Kembali ke Katalog", "← 返回表款目录", "← Back to Catalog")}
        </Link>
      </div>

      <section className="detail-layout" aria-label={product.title}>
        <div className="detail-gallery">
          <div
            className="detail-gallery__main detail-gallery__main--3d"
            onMouseMove={handleStageMouseMove}
            onMouseLeave={resetStageTilt}
          >
            <div className="detail-3d-hud">
              <span className="detail-3d-hud__badge">
                {t(
                  "3D INTERACTIVE STUDIO · GERAKKAN KURSOR",
                  "3D 交互展台 · 移动光标旋转",
                  "3D INTERACTIVE STUDIO · MOVE CURSOR"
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
                transform: `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) scale3d(1.02, 1.02, 1.02)`,
              }}
            >
              <img
                src={activeImage || product.thumbnail}
                alt={product.title}
                className="detail-gallery__img"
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

          {gallery.length > 1 && (
            <div
              className="detail-thumbs detail-thumbs--labeled"
              role="group"
              aria-label={t("Sudut pandang 3D produk", "腕表 3D 视角", "3D product angles")}
            >
              {gallery.map((imgUrl, index) => (
                <button
                  key={`${imgUrl}-${index}`}
                  type="button"
                  className={`detail-thumb detail-thumb--with-label ${
                    activeImage === imgUrl ? "active" : ""
                  }`}
                  onClick={() => setActiveImage(imgUrl)}
                  aria-label={viewLabels[index] || `View ${index + 1}`}
                  aria-pressed={activeImage === imgUrl}
                >
                  <img src={imgUrl} alt="" />
                  <span>{viewLabels[index] || `${index + 1}`}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="detail-buybox">
          <div className="detail-buybox__meta">
            <span className="product-card__category">
              {localizeCategory(product.category, lang)}
            </span>
            {product.brand && (
              <span className="detail-buybox__brand">{product.brand}</span>
            )}
          </div>

          <h1 className="detail-title">{product.title}</h1>

          <div className="detail-buybox__rating-row">
            <span
              className="product-card__rating"
              aria-label={t(
                `Rating ${formattedRating} dari 5`,
                `评分 ${formattedRating} / 5`,
                `Rated ${formattedRating} out of 5`
              )}
            >
              <svg
                className="product-card__star"
                viewBox="0 0 24 24"
                width="16"
                height="16"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M12 2.5l2.92 5.92 6.53.95-4.72 4.6 1.11 6.5L12 17.4l-5.84 3.07 1.11-6.5-4.72-4.6 6.53-.95L12 2.5z" />
              </svg>
              <span>{formattedRating}</span>
            </span>

            <span className={`stock-badge ${stockStatus.className}`}>
              {stockStatus.label}
            </span>
          </div>

          <div className="detail-buybox__price-row">
            <strong className="detail-price">{formattedPrice}</strong>
            {Number(product.discountPercentage) > 0 && (
              <span className="product-modal__discount">
                {t(
                  `Hemat ${Math.round(product.discountPercentage)}%`,
                  `立省 ${Math.round(product.discountPercentage)}%`,
                  `Save ${Math.round(product.discountPercentage)}%`
                )}
              </span>
            )}
          </div>

          <p className="detail-desc">{product.description}</p>

          {(product.sku ||
            product.movement ||
            product.caseSize ||
            product.waterResistance ||
            product.crystal) && (
            <dl
              className="watch-specs-grid"
              aria-label={t("Spesifikasi horologi", "制表参数规格", "Horology specifications")}
            >
              {product.sku && (
                <div>
                  <dt>{t("Referensi / SKU", "型号 / SKU", "Reference / SKU")}</dt>
                  <dd>{product.sku}</dd>
                </div>
              )}
              {product.movement && (
                <div>
                  <dt>{t("Mesin / Kaliber", "机芯型号", "Movement / Calibre")}</dt>
                  <dd>{product.movement}</dd>
                </div>
              )}
              {product.caseSize && (
                <div>
                  <dt>{t("Ukuran Casing", "表壳直径", "Case Diameter")}</dt>
                  <dd>{product.caseSize}</dd>
                </div>
              )}
              {product.waterResistance && (
                <div>
                  <dt>{t("Ketahanan Air", "防水深度", "Water Resistance")}</dt>
                  <dd>{product.waterResistance}</dd>
                </div>
              )}
              {product.crystal && (
                <div>
                  <dt>{t("Kaca / Kristal", "表镜材质", "Crystal")}</dt>
                  <dd>{product.crystal}</dd>
                </div>
              )}
            </dl>
          )}

          <div className="detail-buybox__purchase">
            <div className="detail-qty-row">
              <span className="detail-qty-label">{t("Jumlah", "数量", "Quantity")}</span>
              <div className="qty-stepper">
                <button
                  type="button"
                  onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
                  disabled={isOutOfStock || quantity <= 1}
                  aria-label={t("Kurangi jumlah", "减少数量", "Decrease quantity")}
                >
                  -
                </button>
                <span>{isOutOfStock ? 0 : quantity}</span>
                <button
                  type="button"
                  onClick={() =>
                    setQuantity((prev) => Math.min(product.stock, prev + 1))
                  }
                  disabled={isOutOfStock || quantity >= product.stock}
                  aria-label={t("Tambah jumlah", "增加数量", "Increase quantity")}
                >
                  +
                </button>
              </div>
            </div>

            <button
              type="button"
              className="detail-add-btn"
              disabled={isOutOfStock}
              onClick={() => onAddToCart(rawProduct, quantity)}
            >
              {isOutOfStock
                ? t("Stok Habis", "暂时缺货", "Out of Stock")
                : t("+ Tambah ke Keranjang", "+ 加入购物车", "+ Add to Cart")}
            </button>

            <div className="detail-secondary-actions">
              {onToggleWishlist && (
                <button
                  type="button"
                  className={`drawer-secondary-btn ${
                    isWishlisted ? "is-active-compare" : ""
                  }`}
                  onClick={() => onToggleWishlist(rawProduct.id)}
                >
                  {isWishlisted
                    ? t("♥ Tersimpan di Favorit", "♥ 已收藏", "♥ Saved in Wishlist")
                    : t("♡ Simpan Favorit", "♡ 加入心愿单", "♡ Save to Wishlist")}
                </button>
              )}
              {onToggleCompare && (
                <button
                  type="button"
                  className={`drawer-secondary-btn ${
                    isCompared ? "is-active-compare" : ""
                  }`}
                  onClick={() => onToggleCompare(rawProduct.id)}
                >
                  {isCompared
                    ? t("✓ Dalam Perbandingan", "✓ 已加入对比", "✓ In Comparison")
                    : t("⇄ Bandingkan Jam Ini", "⇄ 对比此表款", "⇄ Compare Watch")}
                </button>
              )}
            </div>

            {isCompared && (
              <Link to="/compare" className="detail-compare-jump">
                {t(
                  "Buka Halaman Perbandingan & Tab Spesifikasi →",
                  "前往独立对比页面查看分类参数 →",
                  "Open Full Comparison & Spec Tabs Page →"
                )}
              </Link>
            )}
          </div>

          <section
            className="detail-tool-box"
            aria-label={t(
              "Cek kecocokan ukuran di pergelangan dan cicilan",
              "腕围尺寸模拟与免息分期",
              "Wrist fit guide and installment estimator"
            )}
          >
            <div className="wrist-sim">
              <div className="wrist-sim__intro">
                <strong>
                  {t(
                    "Cek Ukuran Jam di Pergelangan Anda",
                    "腕围尺寸贴合自测",
                    "How This Watch Fits Your Wrist"
                  )}
                </strong>
                <p>
                  {t(
                    `Ukur keliling pergelangan tangan Anda (cm) lalu geser di bawah ini untuk membandingkan diameter ${caseMm} mm dengan lebar punggung tangan Anda.`,
                    `请测量您的手腕周长（厘米）并拖动滑块，直观查看 ${caseMm} mm 表径与手腕正面的比例关系。`,
                    `Measure around your wrist in cm and adjust below to see how a ${caseMm} mm case sits across your top wrist width.`
                  )}
                </p>
              </div>

              <div
                className="wrist-sim__presets"
                role="group"
                aria-label={t(
                  "Pilih ukuran pergelangan cepat",
                  "快速选择常见腕围",
                  "Quick wrist presets"
                )}
              >
                {[
                  {
                    cm: 15,
                    label: t("Kecil · 15 cm", "偏细 · 15 cm", "Slim · 15 cm"),
                  },
                  {
                    cm: 16.5,
                    label: t("Sedang · 16.5 cm", "标准 · 16.5 cm", "Medium · 16.5 cm"),
                  },
                  {
                    cm: 18.5,
                    label: t("Besar · 18.5 cm", "宽厚 · 18.5 cm", "Broad · 18.5 cm"),
                  },
                ].map((preset) => (
                  <button
                    key={preset.cm}
                    type="button"
                    className={`wrist-preset-btn ${
                      wristCm === preset.cm ? "is-active" : ""
                    }`}
                    onClick={() => setWristCm(preset.cm)}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>

              <div className="wrist-sim__visual" aria-hidden="true">
                <div className="wrist-sim__ruler">
                  <span>{t("Tepi Kiri", "手腕左侧", "Left edge")}</span>
                  <span>
                    {t(
                      `Lebar punggung tangan ≈ ${Math.round(wristWidthMm)} mm`,
                      `腕面宽度约 ${Math.round(wristWidthMm)} mm`,
                      `Top wrist span ≈ ${Math.round(wristWidthMm)} mm`
                    )}
                  </span>
                  <span>{t("Tepi Kanan", "手腕右侧", "Right edge")}</span>
                </div>
                <div className="wrist-sim__strap">
                  <div
                    className="wrist-sim__dial-box"
                    style={{ width: `${Math.max(28, Math.min(94, coveragePct))}%` }}
                  >
                    <span className="wrist-sim__lug" />
                    <div className="wrist-sim__bezel">
                      <span className="wrist-sim__hands" />
                      <span className="wrist-sim__size-label">
                        {caseMm} mm
                      </span>
                    </div>
                    <span className="wrist-sim__lug" />
                  </div>
                </div>
              </div>

              <div className="wrist-sim__slider-row">
                <label htmlFor="wrist-size-slider" className="sr-only">
                  {t(
                    "Keliling pergelangan tangan (cm)",
                    "手腕周长 (cm)",
                    "Wrist circumference (cm)"
                  )}
                </label>
                <span>14 cm</span>
                <input
                  id="wrist-size-slider"
                  type="range"
                  min="14"
                  max="21"
                  step="0.5"
                  value={wristCm}
                  onChange={(e) => setWristCm(Number(e.target.value))}
                />
                <span>21 cm</span>
              </div>

              <div className="wrist-sim__metrics">
                <div>
                  <span>
                    {t("Keliling Tangan", "您的腕围", "Your Wrist")}
                  </span>
                  <strong>{wristCm.toFixed(1)} cm</strong>
                </div>
                <div>
                  <span>
                    {t("Cakupan Casing", "表盘占比", "Case Coverage")}
                  </span>
                  <strong>
                    {caseMm} / {Math.round(wristWidthMm)} mm ({coveragePct}%)
                  </strong>
                </div>
              </div>

              <div className="wrist-sim__verdict">
                <strong>{fitVerdict.title}</strong>
                <p>{fitVerdict.detail}</p>
              </div>
            </div>

            <div className="installment-box">
              <div className="installment-box__head">
                <span>
                  {t("Estimasi Cicilan 0%", "0息分期参考", "0% Installment Estimate")}
                </span>
                <div className="installment-tabs" role="group" aria-label={t("Tenor cicilan", "分期期数", "Installment tenor")}>
                  {[3, 6, 12].map((months) => (
                    <button
                      key={months}
                      type="button"
                      className={installmentMonths === months ? "is-active" : ""}
                      onClick={() => setInstallmentMonths(months)}
                    >
                      {months}×
                    </button>
                  ))}
                </div>
              </div>
              <p className="installment-box__value">
                <strong>{formatPrice(product.price / installmentMonths)}</strong>
                <span>
                  {" "}
                  / {t("bulan", "月", "month")} ({installmentMonths}{" "}
                  {t("kali bayar", "期", "installments")})
                </span>
              </p>
            </div>
          </section>

          {relatedArticle && (
            <div className="detail-article-callout">
              <span className="detail-article-callout__kicker">
                {t("Catatan Meja Servis", "工坊技师手记", "Service Bench Note")} ·{" "}
                {relatedArticle.readTime}
              </span>
              <Link
                to={`/journal/${relatedArticle.slug}`}
                className="detail-article-callout__title"
              >
                {relatedArticle.title}
              </Link>
              <p>{relatedArticle.excerpt}</p>
            </div>
          )}
        </div>
      </section>

      {relatedProducts.length > 0 && (
        <section className="related-section" aria-labelledby="related-heading">
          <div className="deals-head">
            <h2 id="related-heading">{t("Produk Serupa", "相似表款推荐", "Related Timepieces")}</h2>
            <span>
              {t("Kategori", "分类", "Category")} {localizeCategory(product.category, lang)}
            </span>
          </div>

          <div className="product-grid">
            {relatedProducts.slice(0, 3).map((item) => (
              <ProductCard
                key={item.id}
                product={item}
                onAddToCart={onAddToCart}
                onQuickView={onQuickView}
                isWishlisted={wishlistIds.includes(item.id)}
                onToggleWishlist={onToggleWishlist}
                isCompared={compareIds.includes(item.id)}
                onToggleCompare={onToggleCompare}
              />
            ))}
          </div>
        </section>
      )}

      {filteredRecent.length > 0 && (
        <section className="recent-strip-section" aria-labelledby="detail-recent-heading">
          <div className="deals-head">
            <h2 id="detail-recent-heading">
              {t("Baru Saja Dilihat", "最近浏览", "Recently Viewed")}
            </h2>
            <span>
              {t(
                "Riwayat referensi yang sempat Anda buka",
                "您近期查看过的腕表",
                "References you recently inspected"
              )}
            </span>
          </div>
          <div className="recent-strip">
            {filteredRecent.map((item) => (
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
