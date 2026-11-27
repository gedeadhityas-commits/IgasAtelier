import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useCurrency } from "../context/CurrencyContext";

export default function ProductModal({
  product,
  onClose,
  onAddToCart,
  cartQuantity = 0,
}) {
  const { formatPrice } = useCurrency();
  const dialogRef = useRef(null);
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

  const handleBackdropClick = (event) => {
    if (event.target === dialogRef.current) {
      onClose();
    }
  };

  const gallery = product
    ? product.images?.length
      ? product.images
      : [product.thumbnail].filter(Boolean)
    : [];

  const remainingStock = product ? Math.max(0, product.stock - cartQuantity) : 0;
  const isOutOfStock = product ? product.stock === 0 : false;
  const isMaxedOut = product ? !isOutOfStock && remainingStock === 0 : false;
  const maxSelectable = Math.max(1, remainingStock);

  return (
    <dialog
      ref={dialogRef}
      className="product-modal"
      aria-labelledby="product-modal-title"
      onClose={onClose}
      onClick={handleBackdropClick}
    >
      {product && (
        <div className="product-modal__panel">
          <button
            type="button"
            className="product-modal__close"
            onClick={onClose}
            aria-label="Tutup Quick View"
          >
            ✕
          </button>

          <div className="product-modal__grid">
            <div className="product-modal__gallery">
              <div className="product-modal__main-media">
                <img
                  src={activeImage || product.thumbnail}
                  alt={product.title}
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
                      aria-label={`Tampilkan gambar ${index + 1}`}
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
                  {product.category}
                </span>
                {product.brand && (
                  <span className="product-modal__brand">{product.brand}</span>
                )}
              </div>

              <h2 id="product-modal-title" className="product-modal__title">
                {product.title}
              </h2>

              <div className="product-modal__price-row">
                <strong className="product-modal__price">
                  {formatPrice(product.price)}
                </strong>
                {Number(product.discountPercentage) > 0 && (
                  <span className="product-modal__discount">
                    Diskon {Math.round(product.discountPercentage)}%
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
                  <span>{Number(product.rating).toFixed(1)}</span>
                </span>
              </div>

              <p className="product-modal__desc">{product.description}</p>

              {(product.movement || product.caseSize || product.waterResistance) && (
                <dl className="watch-specs-grid watch-specs-grid--compact">
                  {product.movement && (
                    <div>
                      <dt>Kaliber</dt>
                      <dd>{product.movement}</dd>
                    </div>
                  )}
                  {product.caseSize && (
                    <div>
                      <dt>Diameter</dt>
                      <dd>{product.caseSize}</dd>
                    </div>
                  )}
                  {product.waterResistance && (
                    <div>
                      <dt>Ketahanan Air</dt>
                      <dd>{product.waterResistance}</dd>
                    </div>
                  )}
                </dl>
              )}

              <p className="product-modal__stock-info">
                {isOutOfStock
                  ? "Stok saat ini habis."
                  : product.stock <= 5
                  ? `Stok menipis: Tersisa ${remainingStock} unit`
                  : `Tersedia: ${remainingStock} unit`}
              </p>

              <div className="detail-qty-row">
                <span className="detail-qty-label">Kuantitas</span>
                <div className="qty-stepper">
                  <button
                    type="button"
                    onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
                    disabled={isOutOfStock || isMaxedOut || quantity <= 1}
                    aria-label="Kurangi jumlah"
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
                    aria-label="Tambah jumlah"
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
                    ? "Habis"
                    : isMaxedOut
                    ? "Batas Stok Tercapai"
                    : "+ Tambah ke Keranjang"}
                </button>

                <Link
                  to={`/product/${product.id}`}
                  className="drawer-full-link"
                  onClick={onClose}
                >
                  Buka Halaman Detail Lengkap
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
