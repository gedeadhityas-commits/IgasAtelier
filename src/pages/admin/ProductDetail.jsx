import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { USD_TO_IDR_RATE } from "../../utils/currency";
import { formatRupiah } from "../../utils/format";

export default function ProductDetail({
  products = [],
  lowStockLimit = 5,
  onUpdateProduct,
  onDeleteProduct,
}) {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = products.find((item) => String(item.id) === String(id));

  const [title, setTitle] = useState(product?.title || "");
  const [priceIdr, setPriceIdr] = useState(
    product ? String(Math.round(Number(product.price || 0) * USD_TO_IDR_RATE)) : ""
  );
  const [stock, setStock] = useState(product ? String(product.stock) : "0");
  const [description, setDescription] = useState(product?.description || "");
  const [savedNotice, setSavedNotice] = useState("");
  const [confirmDelete, setConfirmDelete] = useState(false);

  if (!product) {
    return (
      <section className="admin-section">
        <div className="state-box" role="alert">
          <h2>Produk tidak ditemukan</h2>
          <p>Produk dengan ID {id} tidak tersedia di katalog admin.</p>
          <Link to="/admin/products" className="state-box__btn">
            Kembali ke Daftar Produk
          </Link>
        </div>
      </section>
    );
  }

  function handleSave(event) {
    event.preventDefault();
    const numericIdr = Number(priceIdr);
    const numericStock = Number(stock);
    if (!title.trim() || Number.isNaN(numericIdr) || numericIdr <= 0) return;

    onUpdateProduct?.(product.id, {
      title: title.trim(),
      price: Number((numericIdr / USD_TO_IDR_RATE).toFixed(2)),
      stock: Math.max(0, Number.isNaN(numericStock) ? 0 : numericStock),
      description: description.trim(),
    });
    setSavedNotice("Perubahan produk disimpan & langsung sinkron ke etalase.");
  }

  return (
    <section className="admin-section" aria-labelledby="detail-heading">
      <div className="detail-breadcrumb">
        <Link to="/admin/products">← Kembali ke Daftar Produk</Link>
      </div>

      {savedNotice && (
        <div className="admin-notice" role="status">
          <span>{savedNotice}</span>
          <button type="button" onClick={() => setSavedNotice("")}>
            ✕
          </button>
        </div>
      )}

      <div className="admin-detail-layout">
        <article className="admin-detail-card">
          <div className="admin-detail-card__head">
            <div>
              <span className="product-card__category">
                ID #{product.id} · {product.category}
              </span>
              <h1 id="detail-heading">{product.title}</h1>
            </div>

            <span
              className={`stock-badge ${
                product.stock === 0
                  ? "stock-badge--empty"
                  : product.stock <= lowStockLimit
                  ? "stock-badge--low"
                  : "stock-badge--ready"
              }`}
            >
              {product.stock === 0 ? "Stok Habis" : `Stok: ${product.stock} unit`}
            </span>
          </div>

          {product.thumbnail && (
            <div className="admin-detail-thumb">
              <img src={product.thumbnail} alt={product.title} />
            </div>
          )}

          <p className="admin-detail-card__desc">{product.description}</p>

          <dl className="watch-specs-grid">
            <div>
              <dt>SKU</dt>
              <dd>{product.sku || `IC-${product.id}`}</dd>
            </div>
            <div>
              <dt>Kaliber / Mesin</dt>
              <dd>{product.movement || "-"}</dd>
            </div>
            <div>
              <dt>Harga (IDR)</dt>
              <dd>
                {formatRupiah(
                  Math.round(Number(product.price || 0) * USD_TO_IDR_RATE)
                )}
              </dd>
            </div>
            <div>
              <dt>Ukuran Casing</dt>
              <dd>{product.caseSize || "-"}</dd>
            </div>
          </dl>
        </article>

        <form className="checkout-panel" onSubmit={handleSave}>
          <h2>Edit Unit Produk</h2>

          <div className="checkout-field">
            <label htmlFor="detail-edit-title">Nama Model</label>
            <input
              id="detail-edit-title"
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          <div className="checkout-row-2col">
            <div className="checkout-field">
              <label htmlFor="detail-edit-price">Harga (Rp)</label>
              <input
                id="detail-edit-price"
                type="number"
                min="10000"
                step="10000"
                required
                value={priceIdr}
                onChange={(e) => setPriceIdr(e.target.value)}
              />
            </div>

            <div className="checkout-field">
              <label htmlFor="detail-edit-stock">Stok</label>
              <input
                id="detail-edit-stock"
                type="number"
                min="0"
                required
                value={stock}
                onChange={(e) => setStock(e.target.value)}
              />
            </div>
          </div>

          <div className="checkout-field">
            <label htmlFor="detail-edit-desc">Deskripsi</label>
            <textarea
              id="detail-edit-desc"
              rows="4"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          <div className="admin-form-actions">
            <button type="submit" className="order-summary-cta">
              Simpan Perubahan
            </button>
          </div>

          <div className="admin-danger-zone">
            {confirmDelete ? (
              <div className="admin-row-actions">
                <button
                  type="button"
                  className="admin-btn-danger"
                  onClick={() => {
                    onDeleteProduct?.(product.id);
                    navigate("/admin/products", { replace: true });
                  }}
                >
                  Konfirmasi Hapus Produk
                </button>
                <button
                  type="button"
                  className="admin-btn-ghost"
                  onClick={() => setConfirmDelete(false)}
                >
                  Batal
                </button>
              </div>
            ) : (
              <button
                type="button"
                className="admin-btn-danger"
                onClick={() => setConfirmDelete(true)}
              >
                Hapus Produk Ini
              </button>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}
