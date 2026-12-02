import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useCurrency } from "../context/CurrencyContext";
import { useLanguage } from "../context/LanguageContext";
import { localizeCategory, localizeProduct } from "../data/translations";

export default function ProductModal({
  product,
  onClose,
  onAddToCart,
  cartQuantity = 0,
  isCompared = false,
  onToggleCompare,
}) {
  const { formatPrice } = useCurrency();
  const { lang, t } = useLanguage();
  const dialogRef = useRef(null);
  const pressedOutsideRef = useRef(false);
  const [activeImage, setActiveImage] = useState("");
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (product) {
      setActiveImage(product.images?.[0] || product.thumbnail || "");
      setQuantity(1);
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [product]);

  const isPointerOutside = (event) => {
    const dialog = dialogRef.current;
    if (!dialog) return false;
    const rect = dialog.getBoundingClientRect();
    return (
      event.clientX < rect.left ||
      event.clientX > rect.right ||
      event.clientY < rect.top ||
      event.clientY > rect.bottom
    );
  };

  const handlePointerDown = (event) => {
    pressedOutsideRef.current = isPointerOutside(event);
  };

  const handlePointerUp = (event) => {
    if (pressedOutsideRef.current && isPointerOutside(event)) {
      onClose();
    }
    pressedOutsideRef.current = false;
  };

  const localized = localizeProduct(product, lang);
  const gallery = localized
    ? localized.images?.length
      ? localized.images
      : [localized.thumbnail].filter(Boolean)
    : [];

  const remainingStock = localized
    ? Math.max(0, localized.stock - cartQuantity)
    : 0;
  const isOutOfStock = localized ? localized.stock === 0 : false;
  const isMaxedOut = localized ? !isOutOfStock && remainingStock === 0 : false;
  const maxSelectable = Math.max(1, remainingStock);

  return (
    <dialog
      ref={dialogRef}
      className="product-modal"
      closedby="any"
      aria-labelledby="product-modal-title"
      onClose={onClose}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
    >
      {localized && (
        <div className="product-modal__panel">
          <button
            type="button"
            className="product-modal__close"
            onClick={onClose}
            aria-label={t("Tutup Quick View", "关闭快速预览", "Close Quick View")}
          >
            ✕
          </button>

          <div className="product-modal__grid">
            <div className="product-modal__gallery">
              <div className="product-modal__main-media">
                <img
                  src={activeImage || localized.thumbnail}
                  alt={localized.title}
                  className="product-modal__img"
                />
              </div>

              {gallery.length > 1 && (
                <div className="product-modal__thumbs">
                  {gallery.map((imgUrl, index) => (
                    <button
                      key={`${imgUrl}-${index}`}
                      type="button"
                      className={`product-modal__thumb ${
                        activeImage === imgUrl ? "is-selected" : ""
                      }`}
                      onClick={() => setActiveImage(imgUrl)}
                      aria-label={t(
                        `Tampilkan gambar ${index + 1}`,
                        `查看图片 ${index + 1}`,
                        `Show image ${index + 1}`
                      )}
                    >
                      <img src={imgUrl} alt="" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="product-modal__content">
              <div className="product-modal__meta">
                <span className="product-card__category">
                  {localizeCategory(localized.category, lang)}
                </span>
                {localized.brand && (
                  <span className="product-modal__brand">
                    {localized.brand}
                  </span>
                )}
              </div>

              <h2 id="product-modal-title" className="product-modal__title">
                {localized.title}
              </h2>

              <div className="product-modal__price-row">
                <strong className="product-modal__price">
                  {formatPrice(localized.price)}
                </strong>
                {Number(localized.discountPercentage) > 0 && (
                  <span className="product-modal__discount">
                    {t(
                      `Diskon ${Math.round(localized.discountPercentage)}%`,
                      `立省 ${Math.round(localized.discountPercentage)}%`,
                      `Save ${Math.round(localized.discountPercentage)}%`
                    )}
                  </span>
                )}
                <span className="product-card__rating">
                  <svg
                    className="product-card__star"
                    viewBox="0 0 24 24"
                    width="15"
                    height="15"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M12 2.5l2.92 5.92 6.53.95-4.72 4.6 1.11 6.5L12 17.4l-5.84 3.07 1.11-6.5-4.72-4.6 6.53-.95L12 2.5z" />
                  </svg>
                  <span>{Number(localized.rating).toFixed(1)}</span>
                </span>
              </div>

              <p className="product-modal__desc">{localized.description}</p>

              {(localized.movement ||
                localized.caseSize ||
                localized.waterResistance) && (
                <dl className="watch-specs-grid watch-specs-grid--compact">
                  {localized.movement && (
                    <div>
                      <dt>{t("Kaliber", "机芯", "Calibre")}</dt>
                      <dd>{localized.movement}</dd>
                    </div>
                  )}
                  {localized.caseSize && (
                    <div>
                      <dt>{t("Diameter", "表径", "Diameter")}</dt>
                      <dd>{localized.caseSize}</dd>
                    </div>
                  )}
                  {localized.waterResistance && (
                    <div>
                      <dt>{t("Ketahanan Air", "防水", "Water Resist")}</dt>
                      <dd>{localized.waterResistance}</dd>
                    </div>
                  )}
                </dl>
              )}

              <p className="product-modal__stock-info">
                {isOutOfStock
                  ? t(
                      "Stok saat ini habis.",
                      "目前暂时缺货。",
                      "Currently out of stock."
                    )
                  : localized.stock <= 5
                  ? t(
                      `Stok menipis: Tersisa ${remainingStock} unit`,
                      `库存紧张：仅剩 ${remainingStock} 枚`,
                      `Low stock: Only ${remainingStock} left`
                    )
                  : t(
                      `Tersedia: ${remainingStock} unit`,
                      `现货供应：${remainingStock} 枚`,
                      `In stock: ${remainingStock} available`
                    )}
              </p>

              <div className="detail-qty-row">
                <span className="detail-qty-label">
                  {t("Kuantitas", "数量", "Quantity")}
                </span>
                <div className="qty-stepper">
                  <button
                    type="button"
                    onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
                    disabled={isOutOfStock || isMaxedOut || quantity <= 1}
                    aria-label={t("Kurangi jumlah", "减少数量", "Decrease quantity")}
                  >
                    -
                  </button>
                  <span>{isOutOfStock || isMaxedOut ? 0 : quantity}</span>
                  <button
                    type="button"
                    onClick={() =>
                      setQuantity((prev) => Math.min(maxSelectable, prev + 1))
                    }
                    disabled={
                      isOutOfStock || isMaxedOut || quantity >= maxSelectable
                    }
                    aria-label={t("Tambah jumlah", "增加数量", "Increase quantity")}
                  >
                    +
                  </button>
                </div>
              </div>

              <div className="detail-actions">
                <button
                  type="button"
                  className="detail-add-btn"
                  disabled={isOutOfStock || isMaxedOut}
                  onClick={() => {
                    onAddToCart(product, quantity);
                    onClose();
                  }}
                >
                  {isOutOfStock
                    ? t("Habis", "售罄", "Out of Stock")
                    : isMaxedOut
                    ? t("Batas Stok Tercapai", "已达库存上限", "Stock Limit Reached")
                    : t("+ Tambah ke Keranjang", "+ 加入购物车", "+ Add to Cart")}
                </button>

                <Link
                  to={`/product/${localized.id}`}
                  className="drawer-full-link"
                  onClick={onClose}
                >
                  {t(
                    "Buka Halaman Detail Lengkap",
                    "前往完整表款详情页",
                    "Open Full Product Page"
                  )}
                </Link>

                {onToggleCompare && (
                  <button
                    type="button"
                    className={`drawer-secondary-btn ${
                      isCompared ? "is-active-compare" : ""
                    }`}
                    onClick={() => onToggleCompare(localized.id)}
                  >
                    {isCompared
                      ? t(
                          "✓ Dalam Perbandingan",
                          "✓ 已加入对比",
                          "✓ In Comparison"
                        )
                      : t(
                          "⇄ Bandingkan Jam Ini",
                          "⇄ 加入对比表款",
                          "⇄ Compare This Watch"
                        )}
                  </button>
                )}

                {isCompared && (
                  <Link
                    to="/compare"
                    className="detail-compare-jump"
                    onClick={onClose}
                  >
                    {t(
                      "Buka Halaman Perbandingan →",
                      "前往独立对比页面 →",
                      "Open Comparison Page →"
                    )}
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
