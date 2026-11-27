import { formatRupiah } from "../utils/format";

function ProductIllustration({ type, accent }) {
  switch (type) {
    case "tshirt":
      return (
        <svg viewBox="0 0 160 140" className="product-svg" aria-hidden="true">
          <path
            d="M48 26 L64 20 C72 28 88 28 96 20 L112 26 L136 48 L120 68 L108 56 L108 118 L52 118 L52 56 L40 68 L24 48 Z"
            fill="#FFFFFF"
            stroke="#14181F"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <path
            d="M64 20 C72 32 88 32 96 20"
            fill="none"
            stroke={accent}
            strokeWidth="2.5"
          />
          <line
            x1="52"
            y1="108"
            x2="108"
            y2="108"
            stroke="#14181F"
            strokeWidth="1.5"
            strokeDasharray="3 3"
          />
          <rect
            x="84"
            y="54"
            width="14"
            height="16"
            fill="none"
            stroke={accent}
            strokeWidth="2"
          />
        </svg>
      );
    case "cap":
      return (
        <svg viewBox="0 0 160 140" className="product-svg" aria-hidden="true">
          <path
            d="M36 86 C36 52 58 34 86 34 C112 34 128 54 128 86 Z"
            fill="#FFFFFF"
            stroke="#14181F"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <path
            d="M36 86 L16 96 C16 102 38 102 68 92 L128 86"
            fill={accent}
            fillOpacity="0.14"
            stroke="#14181F"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <path
            d="M84 34 C72 50 70 68 70 86"
            fill="none"
            stroke="#14181F"
            strokeWidth="1.5"
          />
          <circle cx="85" cy="33" r="3.5" fill={accent} />
        </svg>
      );
    case "tote":
      return (
        <svg viewBox="0 0 160 140" className="product-svg" aria-hidden="true">
          <path
            d="M62 48 L62 26 C62 16 98 16 98 26 L98 48"
            fill="none"
            stroke="#14181F"
            strokeWidth="2.5"
          />
          <polygon
            points="44,48 116,48 122,120 38,120"
            fill="#FFFFFF"
            stroke="#14181F"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <rect
            x="62"
            y="72"
            width="36"
            height="32"
            fill={accent}
            fillOpacity="0.12"
            stroke={accent}
            strokeWidth="2"
          />
          <line
            x1="62"
            y1="48"
            x2="62"
            y2="62"
            stroke="#14181F"
            strokeWidth="2.5"
          />
          <line
            x1="98"
            y1="48"
            x2="98"
            y2="62"
            stroke="#14181F"
            strokeWidth="2.5"
          />
        </svg>
      );
    case "bottle":
      return (
        <svg viewBox="0 0 160 140" className="product-svg" aria-hidden="true">
          <rect x="68" y="18" width="24" height="12" rx="2" fill="#14181F" />
          <path
            d="M72 18 L72 11 C72 8 88 8 88 11 L88 18"
            fill="none"
            stroke="#14181F"
            strokeWidth="2.5"
          />
          <path
            d="M68 30 L92 30 L100 46 L100 116 C100 120 97 122 93 122 L67 122 C63 122 60 120 60 116 L60 46 Z"
            fill="#FFFFFF"
            stroke="#14181F"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <line
            x1="60"
            y1="54"
            x2="100"
            y2="54"
            stroke={accent}
            strokeWidth="2.5"
          />
          <line
            x1="60"
            y1="104"
            x2="100"
            y2="104"
            stroke="#14181F"
            strokeWidth="1.5"
          />
        </svg>
      );
    case "notebook":
    default:
      return (
        <svg viewBox="0 0 160 140" className="product-svg" aria-hidden="true">
          <rect
            x="48"
            y="24"
            width="68"
            height="96"
            rx="3"
            fill="#FFFFFF"
            stroke="#14181F"
            strokeWidth="2.5"
          />
          <rect
            x="48"
            y="24"
            width="12"
            height="96"
            fill={accent}
            fillOpacity="0.2"
            stroke="#14181F"
            strokeWidth="2.5"
          />
          <line
            x1="98"
            y1="24"
            x2="98"
            y2="120"
            stroke={accent}
            strokeWidth="2.5"
          />
          <rect
            x="68"
            y="42"
            width="22"
            height="10"
            fill="none"
            stroke="#14181F"
            strokeWidth="1.8"
          />
        </svg>
      );
  }
}

export default function ProductCard({
  product,
  onAddToCart,
  cartQuantity = 0,
}) {
  const isOutOfStock = product.stock === 0;
  const remainingStock = product.stock - cartQuantity;
  const isMaxedOut = remainingStock <= 0;

  return (
    <article className={`product-card ${isOutOfStock ? "is-soldout" : ""}`}>
      <div className="product-card__top">
        <span className="product-card__sku">{product.sku}</span>
        <span className="product-card__category">{product.category}</span>
        <span
          className={`product-card__stock ${
            isOutOfStock
              ? "stock--empty"
              : remainingStock <= 5
              ? "stock--low"
              : "stock--ready"
          }`}
        >
          {isOutOfStock
            ? "Stok habis"
            : `Tersedia: ${remainingStock} unit`}
        </span>
      </div>

      <div className="product-card__visual">
        <ProductIllustration
          type={product.illustration}
          accent={product.accent}
        />
        <div className="product-card__dimension">{product.dimension}</div>
      </div>

      <div className="product-card__body">
        <div className="product-card__material">{product.material}</div>
        <h3 className="product-card__title">{product.title}</h3>
        <p className="product-card__desc">{product.description}</p>
      </div>

      <div className="product-card__footer">
        <div className="product-card__price-block">
          <span className="product-card__price-label">Harga satuan</span>
          <strong className="product-card__price">
            {formatRupiah(product.price)}
          </strong>
        </div>

        <button
          type="button"
          className="product-card__btn"
          disabled={isOutOfStock || isMaxedOut}
          onClick={() => onAddToCart(product)}
        >
          {isOutOfStock
            ? "Habis Terjual"
            : isMaxedOut
            ? "Batas Stok"
            : cartQuantity > 0
            ? `Tambah Lagi (${cartQuantity})`
            : "Tambah ke Tas"}
        </button>
      </div>
    </article>
  );
}
