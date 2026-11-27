import { useState } from "react";
import { Link } from "react-router-dom";
import { useCurrency } from "../context/CurrencyContext";
import { products as initialWatches } from "../data/product";

const INITIAL_FORM = {
  title: "",
  brand: "",
  category: "Automatic",
  movement: "Automatic",
  caseSize: "40 mm",
  price: "",
  stock: "",
  thumbnail: "",
  description: "",
};

export default function AdminPage({
  products,
  onAddProduct,
  onUpdateProduct,
  onDeleteProduct,
  onResetProducts,
}) {
  const { formatPrice } = useCurrency();
  const [form, setForm] = useState(INITIAL_FORM);
  const [editingId, setEditingId] = useState(null);
  const [editPrice, setEditPrice] = useState("");
  const [editStock, setEditStock] = useState("");
  const [notice, setNotice] = useState("");

  function handleCreateSubmit(event) {
    event.preventDefault();
    const numericPrice = Number(form.price);
    const numericStock = Number(form.stock);
    if (!form.title.trim() || Number.isNaN(numericPrice) || numericPrice <= 0) {
      return;
    }

    onAddProduct({
      title: form.title.trim(),
      brand: form.brand.trim() || "IGAS Edition",
      category: form.category.trim() || "Automatic",
      movement: form.movement.trim() || "Automatic",
      caseSize: form.caseSize.trim() || "40 mm",
      waterResistance: "100m / 10 ATM",
      crystal: "Sapphire Crystal",
      sku: `IGAS-ADM-${Date.now().toString().slice(-4)}`,
      price: numericPrice,
      stock: Math.max(0, Number.isNaN(numericStock) ? 5 : numericStock),
      thumbnail: form.thumbnail.trim() || initialWatches[0]?.thumbnail || "",
      description:
        form.description.trim() ||
        "Unit jam tangan baru ditambahkan melalui Dashboard Admin Igas Atelier.",
      rating: 4.8,
      discountPercentage: 0,
    });

    setForm(INITIAL_FORM);
    setNotice(`"${form.title.trim()}" ditambahkan ke katalog.`);
  }

  function startEditing(product) {
    setEditingId(product.id);
    setEditPrice(String(product.price));
    setEditStock(String(product.stock));
  }

  function saveEdit(productId) {
    const nextPrice = Number(editPrice);
    const nextStock = Number(editStock);
    if (Number.isNaN(nextPrice) || nextPrice <= 0) return;

    onUpdateProduct(productId, {
      price: nextPrice,
      stock: Math.max(0, Number.isNaN(nextStock) ? 0 : nextStock),
    });
    setEditingId(null);
    setNotice("Perubahan harga & stok disimpan.");
  }

  return (
    <main className="catalog-container">
      <div className="catalog-head">
        <div className="catalog-head__left">
          <h1 className="catalog-heading">Dashboard Admin</h1>
          <p className="catalog-lead">
            Kelola katalog produk yang tersinkron langsung dengan halaman utama
            melalui penyimpanan lokal.
          </p>
        </div>

        <div className="admin-head-actions">
          <Link to="/catalog" className="drawer-secondary-btn">
            Lihat Katalog
          </Link>
          <button
            type="button"
            className="drawer-secondary-btn"
            onClick={() => {
              onResetProducts();
              setNotice("Katalog jam tangan direset ke koleksi awal.");
            }}
          >
            Reset Katalog Awal
          </button>
        </div>
      </div>

      {notice && (
        <div className="admin-notice" role="status">
          <span>{notice}</span>
          <button type="button" onClick={() => setNotice("")}>
            ✕
          </button>
        </div>
      )}

      <div className="admin-layout">
        {/* Form Tambah Jam Tangan */}
        <section className="checkout-panel" aria-label="Tambah jam tangan baru">
          <h2>Tambah Jam Tangan Baru</h2>
          <form className="contact-form" onSubmit={handleCreateSubmit}>
            <div className="checkout-row-2col">
              <div className="checkout-field">
                <label htmlFor="admin-title">Nama Model</label>
                <input
                  id="admin-title"
                  type="text"
                  required
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  placeholder="Contoh: Seiko Presage Cocktail"
                />
              </div>

              <div className="checkout-field">
                <label htmlFor="admin-brand">Merek</label>
                <input
                  id="admin-brand"
                  type="text"
                  value={form.brand}
                  onChange={(e) => setForm({ ...form, brand: e.target.value })}
                  placeholder="Seiko, Tissot, Omega..."
                />
              </div>
            </div>

            <div className="checkout-row-2col">
              <div className="checkout-field">
                <label htmlFor="admin-category">Kategori</label>
                <input
                  id="admin-category"
                  type="text"
                  value={form.category}
                  onChange={(e) =>
                    setForm({ ...form, category: e.target.value })
                  }
                  placeholder="Diver, Chronograph, Automatic..."
                />
              </div>

              <div className="checkout-field">
                <label htmlFor="admin-price">Harga ($)</label>
                <input
                  id="admin-price"
                  type="number"
                  step="0.01"
                  min="0.1"
                  required
                  value={form.price}
                  onChange={(e) => setForm({ ...form, price: e.target.value })}
                  placeholder="650.00"
                />
              </div>
            </div>

            <div className="checkout-row-2col">
              <div className="checkout-field">
                <label htmlFor="admin-stock">Stok</label>
                <input
                  id="admin-stock"
                  type="number"
                  min="0"
                  required
                  value={form.stock}
                  onChange={(e) => setForm({ ...form, stock: e.target.value })}
                  placeholder="10"
                />
              </div>

              <div className="checkout-field">
                <label htmlFor="admin-thumb">URL Foto (opsional)</label>
                <input
                  id="admin-thumb"
                  type="url"
                  value={form.thumbnail}
                  onChange={(e) =>
                    setForm({ ...form, thumbnail: e.target.value })
                  }
                  placeholder="https://..."
                />
              </div>
            </div>

            <div className="checkout-row-2col">
              <div className="checkout-field">
                <label htmlFor="admin-movement">Mesin / Kaliber</label>
                <input
                  id="admin-movement"
                  type="text"
                  value={form.movement}
                  onChange={(e) =>
                    setForm({ ...form, movement: e.target.value })
                  }
                  placeholder="Automatic Cal. 4R35"
                />
              </div>

              <div className="checkout-field">
                <label htmlFor="admin-case-size">Ukuran Casing</label>
                <input
                  id="admin-case-size"
                  type="text"
                  value={form.caseSize}
                  onChange={(e) =>
                    setForm({ ...form, caseSize: e.target.value })
                  }
                  placeholder="40 mm"
                />
              </div>
            </div>

            <div className="checkout-field">
              <label htmlFor="admin-desc">Deskripsi</label>
              <textarea
                id="admin-desc"
                rows="3"
                value={form.description}
                onChange={(e) =>
                  setForm({ ...form, description: e.target.value })
                }
                placeholder="Catatan singkat spesifikasi & kondisi jam tangan..."
              />
            </div>

            <button type="submit" className="order-summary-cta">
              + Simpan Jam Tangan
            </button>
          </form>
        </section>

        {/* Tabel Daftar Produk */}
        <section className="admin-table-panel" aria-label="Daftar produk">
          <div className="admin-table-head">
            <h2>Daftar Produk ({products.length})</h2>
          </div>

          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Produk</th>
                  <th>Harga ($)</th>
                  <th>Stok</th>
                  <th>Aksi</th>
                </tr>
              </thead>
              <tbody>
                {products.map((product) => {
                  const isEditing = editingId === product.id;

                  return (
                    <tr key={product.id}>
                      <td>
                        <div className="admin-product-cell">
                          <img src={product.thumbnail} alt="" />
                          <div>
                            <strong>{product.title}</strong>
                            <span>{product.category}</span>
                          </div>
                        </div>
                      </td>

                      <td>
                        {isEditing ? (
                          <input
                            type="number"
                            step="0.01"
                            min="0.1"
                            className="admin-inline-input"
                            value={editPrice}
                            onChange={(e) => setEditPrice(e.target.value)}
                            aria-label={`Edit harga ${product.title}`}
                          />
                        ) : (
                          <span>{formatPrice(product.price)}</span>
                        )}
                      </td>

                      <td>
                        {isEditing ? (
                          <input
                            type="number"
                            min="0"
                            className="admin-inline-input"
                            value={editStock}
                            onChange={(e) => setEditStock(e.target.value)}
                            aria-label={`Edit stok ${product.title}`}
                          />
                        ) : (
                          <span>{product.stock}</span>
                        )}
                      </td>

                      <td>
                        <div className="admin-row-actions">
                          {isEditing ? (
                            <>
                              <button
                                type="button"
                                className="admin-btn-save"
                                onClick={() => saveEdit(product.id)}
                              >
                                Simpan
                              </button>
                              <button
                                type="button"
                                className="admin-btn-ghost"
                                onClick={() => setEditingId(null)}
                              >
                                Batal
                              </button>
                            </>
                          ) : (
                            <>
                              <button
                                type="button"
                                className="admin-btn-ghost"
                                onClick={() => startEditing(product)}
                              >
                                Edit
                              </button>
                              <button
                                type="button"
                                className="admin-btn-danger"
                                onClick={() => {
                                  onDeleteProduct(product.id);
                                  setNotice(`"${product.title}" dihapus.`);
                                }}
                              >
                                Hapus
                              </button>
                            </>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </main>
  );
}
