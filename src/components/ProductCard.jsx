import { memo, useState } from "react";
import { Link } from "react-router-dom";
import { useCurrency } from "../context/CurrencyContext";

function ProductCard({
  product,
  onAddToCart,
  onQuickView,
  isWishlisted = false,
  onToggleWishlist,
  cartQuantity = 0,
}) {
  const { formatPrice } = useCurrency();
  const [showPerspective, setShowPerspective] = useState(false);
  const {
    id,
    title,
    brand,
    caseSize,
    movement,
    price,
    stock,
    thumbnail,
    images = [],
    category,
    rating,
    discountPercentage = 0,
  } = product;
  const activeThumb =
    showPerspective && images[1] ? images[1] : thumbnail || images[0];

  const remainingStock = Math.max(0, stock - cartQuantity);
  const isOutOfStock = stock === 0;
  const isLowStock = !isOutOfStock && stock <= 5;
  const isMaxedOut = !isOutOfStock && remainingStock === 0;

  const hasNotableDiscount = Number(discountPercentage) >= 5;
  const originalPrice = hasNotableDiscount
    ? price / (1 - discountPercentage / 100)
    : null;

  const getStockStatus = (currentStock) => {
    if (currentStock === 0) {
      return { label: "Habis", className: "stock-badge--empty" };
    }
    if (currentStock <= 5) {
      return {
        label: `Menipis - Tersisa ${currentStock} unit`,
        className: "stock-badge--low",
      };
    }
    return { label: "Tersedia", className: "stock-badge--ready" };
  };

  const stockStatus = getStockStatus(stock);
  const formattedPrice = formatPrice(price);
  const formattedRating = Number(rating).toFixed(1);

  return (
    <article className={`product-card ${isOutOfStock ? "is-soldout" : ""}`}>
      <div className="product-card__media-wrap">
        <Link
          to={`/product/${id}`}
          className="product-card__media-btn"
          aria-label={`Lihat halaman ${title}`}
        >
          {hasNotableDiscount && (
            <span className="product-card__discount-tag">
              -{Math.round(discountPercentage)}%
            </span>
          )}
          <img
            src={activeThumb}
            alt={title}
            width="300"
            height="300"
            className="product-card__img"
            loading="lazy"
            decoding="async"
          />
        </Link>

        {images.length > 1 && (
          <button
            type="button"
            className={`card-3d-toggle ${showPerspective ? "is-active" : ""}`}
            onClick={() => setShowPerspective((prev) => !prev)}
            aria-label={`Ubah tampilan makro ${title}`}
            aria-pressed={showPerspective}
          >
            {showPerspective ? "Foto Unit" : "Makro Detail"}
          </button>
        )}

        <button
          type="button"
          className={`wishlist-btn ${isWishlisted ? "is-wishlisted" : ""}`}
          onClick={() => onToggleWishlist?.(id)}
          aria-label={
            isWishlisted
              ? `Hapus ${title} dari favorit`
              : `Simpan ${title} ke favorit`
          }
          aria-pressed={isWishlisted}
        >
          <svg
            viewBox="0 0 24 24"
            width="16"
            height="16"
            fill={isWishlisted ? "currentColor" : "none"}
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M19.5 12.57 12 20l-7.5-7.43A5 5 0 0 1 12 6.01a5 5 0 0 1 7.5 6.56Z" />
          </svg>
        </button>
      </div>

      <div className="product-card__body">
        <div className="product-card__meta">
          <span className="product-card__category">{category}</span>
          <span
            className={`stock-badge ${stockStatus.className} ${
              isLowStock ? "is-urgent" : ""
            }`}
          >
            {stockStatus.label}
          </span>
        </div>

        <h2 className="product-card__title" title={title}>
          <Link to={`/product/${id}`} className="product-card__title-btn">
            {title}
          </Link>
        </h2>

        {(brand || caseSize || movement) && (
          <p className="product-card__spec">
            {[brand, caseSize, movement].filter(Boolean).join(" · ")}
          </p>
        )}

        <div className="product-card__stats">
          <div className="product-card__price-group">
            <strong className="product-card__price">{formattedPrice}</strong>
            {originalPrice && (
              <span className="product-card__old-price">
                {formatPrice(originalPrice)}
              </span>
            )}
          </div>

          <span
            className="product-card__rating"
            aria-label={`Rating ${formattedRating} dari 5`}
          >
            <svg
              className="product-card__star"
              viewBox="0 0 24 24"
              width="14"
              height="14"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M12 2.5l2.92 5.92 6.53.95-4.72 4.6 1.11 6.5L12 17.4l-5.84 3.07 1.11-6.5-4.72-4.6 6.53-.95L12 2.5z" />
            </svg>
            <span>{formattedRating}</span>
          </span>
        </div>

        <div className="product-card__actions">
          <button
            type="button"
            className="product-card__btn"
            disabled={isOutOfStock || isMaxedOut}
            onClick={() => onAddToCart?.(product)}
          >
            {isOutOfStock
              ? "Habis"
              : isMaxedOut
              ? "Stok Maksimal"
              : cartQuantity > 0
              ? `+ Keranjang (${cartQuantity})`
              : "+ Keranjang"}
          </button>

          <button
            type="button"
            className="product-card__detail-link"
            onClick={() => onQuickView?.(product)}
          >
            Lihat Detail
          </button>
        </div>
      </div>
    </article>
  );
}

export default memo(ProductCard);
