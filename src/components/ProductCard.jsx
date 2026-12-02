import { memo, useState } from "react";
import { Link } from "react-router-dom";
import { useCurrency } from "../context/CurrencyContext";
import { useLanguage } from "../context/LanguageContext";
import { localizeCategory, localizeProduct } from "../data/translations";

function ProductCard({
  product,
  onAddToCart,
  onQuickView,
  isWishlisted = false,
  onToggleWishlist,
  isCompared = false,
  onToggleCompare,
  cartQuantity = 0,
  viewMode = "grid",
}) {
  const { formatPrice } = useCurrency();
  const { lang, t } = useLanguage();
  const [showPerspective, setShowPerspective] = useState(false);
  const localized = localizeProduct(product, lang) || product;
  const {
    id,
    title,
    brand,
    caseSize,
    movement,
    waterResistance,
    crystal,
    description,
    price,
    stock,
    thumbnail,
    images = [],
    category,
    rating,
    discountPercentage = 0,
  } = localized;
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
      return {
        label: t("Habis", "售罄", "Out of Stock"),
        className: "stock-badge--empty",
      };
    }
    if (currentStock <= 5) {
      return {
        label: t(
          `Menipis - Tersisa ${currentStock} unit`,
          `库存紧张 - 仅余 ${currentStock} 枚`,
          `Low Stock - Only ${currentStock} left`
        ),
        className: "stock-badge--low",
      };
    }
    return {
      label: t("Tersedia", "现货", "In Stock"),
      className: "stock-badge--ready",
    };
  };

  const stockStatus = getStockStatus(stock);
  const formattedPrice = formatPrice(price);
  const formattedRating = Number(rating).toFixed(1);

  return (
    <article
      className={`product-card ${isOutOfStock ? "is-soldout" : ""} ${
        viewMode === "list" ? "product-card--list" : ""
      }`}
    >
      <div className="product-card__media-wrap">
        <Link
          to={`/product/${id}`}
          className="product-card__media-btn"
          aria-label={t(
            `Lihat halaman ${title}`,
            `查看 ${title} 详情页`,
            `View ${title} details`
          )}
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
            aria-label={t(
              `Ubah tampilan makro ${title}`,
              `切换 ${title} 微距图`,
              `Toggle macro view for ${title}`
            )}
            aria-pressed={showPerspective}
          >
            {showPerspective
              ? t("Foto Unit", "腕表主图", "Watch Photo")
              : t("Makro Detail", "微距细节", "Macro Detail")}
          </button>
        )}

        <button
          type="button"
          className={`wishlist-btn ${isWishlisted ? "is-wishlisted" : ""}`}
          onClick={() => onToggleWishlist?.(id)}
          aria-label={
            isWishlisted
              ? t(
                  `Hapus ${title} dari favorit`,
                  `将 ${title} 移出心愿单`,
                  `Remove ${title} from wishlist`
                )
              : t(
                  `Simpan ${title} ke favorit`,
                  `收藏 ${title} 到心愿单`,
                  `Save ${title} to wishlist`
                )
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

        {onToggleCompare && (
          <button
            type="button"
            className={`compare-btn ${isCompared ? "is-compared" : ""}`}
            onClick={() => onToggleCompare(id)}
            aria-label={
              isCompared
                ? t(
                    `Hapus ${title} dari perbandingan`,
                    `将 ${title} 移出对比`,
                    `Remove ${title} from comparison`
                  )
                : t(
                    `Bandingkan ${title}`,
                    `对比 ${title}`,
                    `Compare ${title}`
                  )
            }
            aria-pressed={isCompared}
            title={
              isCompared
                ? t("Dalam perbandingan", "已加入对比", "In comparison")
                : t("Bandingkan", "对比参数", "Compare")
            }
          >
            <svg
              viewBox="0 0 24 24"
              width="14"
              height="14"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M16 3h5v5" />
              <path d="M4 20 21 3" />
              <path d="M21 16v5h-5" />
              <path d="M15 15l6 6" />
              <path d="M4 4l5 5" />
            </svg>
          </button>
        )}
      </div>

      <div className="product-card__body">
        <div className="product-card__meta">
          <span className="product-card__category">
            {localizeCategory(category, lang)}
          </span>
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

        {viewMode === "list" && (
          <div className="product-card__list-extras">
            {description && (
              <p className="product-card__list-desc">{description}</p>
            )}
            <div className="product-card__list-chips">
              {waterResistance && <span>WR {waterResistance}</span>}
              {crystal && <span>{crystal}</span>}
            </div>
          </div>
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
            aria-label={t(
              `Rating ${formattedRating} dari 5`,
              `评分 ${formattedRating} / 5`,
              `Rated ${formattedRating} out of 5`
            )}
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
              ? t("Habis", "售罄", "Sold Out")
              : isMaxedOut
              ? t("Stok Maksimal", "已达上限", "Max Stock")
              : cartQuantity > 0
              ? t(
                  `+ Keranjang (${cartQuantity})`,
                  `+ 加购 (${cartQuantity})`,
                  `+ Cart (${cartQuantity})`
                )
              : t("+ Keranjang", "+ 加入购物车", "+ Add to Cart")}
          </button>

          <button
            type="button"
            className="product-card__detail-link"
            onClick={() => onQuickView?.(product)}
          >
            {t("Lihat Detail", "快速预览", "Quick View")}
          </button>
        </div>
      </div>
    </article>
  );
}

export default memo(ProductCard);
