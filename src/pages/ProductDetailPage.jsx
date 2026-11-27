import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import { useCurrency } from "../context/CurrencyContext";
import { articles } from "../data/articles";
import { products as fallbackWatches } from "../data/product";

const VIEW_LABELS = ["Foto Studio 3D", "Makro Kaliber / Gasket", "Konstruksi & Material"];

export default function ProductDetailPage({
  products = [],
  onAddToCart,
  wishlistIds = [],
  onToggleWishlist,
  onQuickView,
}) {
  const { id } = useParams();
  const { formatPrice } = useCurrency();
  const [activeImage, setActiveImage] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, glareX: 50, glareY: 30 });

  const catalogSource = products.length > 0 ? products : fallbackWatches;

  const product = useMemo(
    () => catalogSource.find((p) => String(p.id) === String(id)) || null,
    [catalogSource, id]
  );

  const relatedArticle = useMemo(() => {
    if (!product) return articles[0];
    return (
      articles.find((art) => art.relatedSkus?.includes(product.sku)) ||
      articles[0]
    );
  }, [product]);

  const relatedProducts = useMemo(() => {
    if (!product) return [];
    const sameCategory = catalogSource.filter(
      (item) => item.category === product.category && item.id !== product.id
    );
    if (sameCategory.length >= 3) return sameCategory.slice(0, 3);
    const others = catalogSource.filter(
      (item) => item.id !== product.id && item.category !== product.category
    );
    return [...sameCategory, ...others].slice(0, 3);
  }, [catalogSource, product]);

  useEffect(() => {
    setQuantity(1);
    setActiveImage(product?.images?.[0] || product?.thumbnail || "");
    setTilt({ rx: 0, ry: 0, glareX: 50, glareY: 30 });
  }, [id, product]);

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
      return { label: "Habis", className: "stock-badge--empty" };
    }
    if (currentStock <= 5) {
      return {
        label: `Menipis - Tersisa ${currentStock} unit`,
        className: "stock-badge--low is-urgent",
      };
    }
    return {
      label: `Tersedia (${currentStock} unit)`,
      className: "stock-badge--ready",
    };
  };

  if (!product) {
    return (
      <main className="catalog-container">
        <div className="detail-breadcrumb">
          <Link to="/catalog" className="detail-back-link">
            ← Kembali ke Katalog
          </Link>
        </div>
        <div className="state-box state-box--error" role="alert">
          <h2>Jam tangan tidak ditemukan</h2>
          <p>Referensi dengan ID tersebut tidak tersedia di katalog saat ini.</p>
          <Link to="/catalog" className="state-box__btn">
            ← Kembali ke Katalog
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

  return (
    <main className="catalog-container">
      <div className="detail-breadcrumb">
        <Link to="/catalog" className="detail-back-link">
          ← Kembali ke Katalog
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
                3D INTERACTIVE STUDIO · GERAKKAN KURSOR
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
              aria-label="Sudut pandang 3D produk"
            >
              {gallery.map((imgUrl, index) => (
                <button
                  key={`${imgUrl}-${index}`}
                  type="button"
                  className={`detail-thumb detail-thumb--with-label ${
                    activeImage === imgUrl ? "active" : ""
                  }`}
                  onClick={() => setActiveImage(imgUrl)}
                  aria-label={`Pilih sudut ${
                    VIEW_LABELS[index] || `Foto ${index + 1}`
                  }`}
                  aria-pressed={activeImage === imgUrl}
                >
                  <img src={imgUrl} alt="" />
                  <span>{VIEW_LABELS[index] || `Sudut ${index + 1}`}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="detail-buybox">
          <div className="detail-buybox__meta">
            <span className="product-card__category">{product.category}</span>
            {product.brand && (
              <span className="detail-buybox__brand">{product.brand}</span>
            )}
          </div>

          <h1 className="detail-title">{product.title}</h1>

          <div className="detail-buybox__rating-row">
            <span
              className="product-card__rating"
              aria-label={`Rating ${formattedRating} dari 5`}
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
                Hemat {Math.round(product.discountPercentage)}%
              </span>
            )}
          </div>

          <p className="detail-desc">{product.description}</p>

          {(product.sku ||
            product.movement ||
            product.caseSize ||
            product.waterResistance ||
            product.crystal) && (
            <dl className="watch-specs-grid" aria-label="Spesifikasi horologi">
              {product.sku && (
                <div>
                  <dt>Referensi / SKU</dt>
                  <dd>{product.sku}</dd>
                </div>
              )}
              {product.movement && (
                <div>
                  <dt>Mesin / Kaliber</dt>
                  <dd>{product.movement}</dd>
                </div>
              )}
              {product.caseSize && (
                <div>
                  <dt>Ukuran Casing</dt>
                  <dd>{product.caseSize}</dd>
                </div>
              )}
              {product.waterResistance && (
                <div>
                  <dt>Ketahanan Air</dt>
                  <dd>{product.waterResistance}</dd>
                </div>
              )}
              {product.crystal && (
                <div>
                  <dt>Kaca / Kristal</dt>
                  <dd>{product.crystal}</dd>
                </div>
              )}
            </dl>
          )}

          <div className="detail-buybox__purchase">
            <div className="detail-qty-row">
              <span className="detail-qty-label">Jumlah</span>
              <div className="qty-stepper">
                <button
                  type="button"
                  onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
                  disabled={isOutOfStock || quantity <= 1}
                  aria-label="Kurangi jumlah"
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
                  aria-label="Tambah jumlah"
                >
                  +
                </button>
              </div>
            </div>

            <button
              type="button"
              className="detail-add-btn"
              disabled={isOutOfStock}
              onClick={() => onAddToCart(product, quantity)}
            >
              {isOutOfStock ? "Stok Habis" : "+ Tambah ke Keranjang"}
            </button>
          </div>

          {relatedArticle && (
            <div className="detail-article-callout">
              <span className="detail-article-callout__kicker">
                Catatan Meja Servis · {relatedArticle.readTime}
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
            <h2 id="related-heading">Produk Serupa</h2>
            <span>Kategori {product.category}</span>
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
              />
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
