import { useMemo, useState } from "react";
import { FiPlus, FiRotateCcw, FiSearch } from "react-icons/fi";
import { Link, useSearchParams } from "react-router-dom";
import { USD_TO_IDR_RATE } from "../../utils/currency";
import { formatRupiah } from "../../utils/format";

const DEFAULT_THUMBNAILS = [
  { label: "Rolex Submariner", url: "/images/watches/rolex-submariner.jpg" },
  { label: "Omega Speedmaster", url: "/images/watches/omega-speedmaster.jpg" },
  { label: "Tissot PRX Ice Blue", url: "/images/watches/tissot-prx.jpg" },
  { label: "Seiko Alpinist", url: "/images/watches/seiko-alpinist.jpg" },
  { label: "Tudor Black Bay 58", url: "/images/watches/tudor-bb58.jpg" },
];

const INITIAL_FORM = {
  title: "",
  brand: "",
  category: "Automatic",
  movement: "Automatic",
  caseSize: "40 mm",
  priceIdr: "",
  stock: "5",
  thumbnail: DEFAULT_THUMBNAILS[0].url,
  description: "",
};

export default function Products({
  products = [],
  lowStockLimit = 5,
  onAddProduct,
  onUpdateProduct,
  onDeleteProduct,
  onResetProducts,
}) {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState(
    searchParams.get("status") || "all"
  );
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [form, setForm] = useState(INITIAL_FORM);
  const [editingId, setEditingId] = useState(null);
  const [editPriceIdr, setEditPriceIdr] = useState("");
  const [editStock, setEditStock] = useState("");
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);
  const [notice, setNotice] = useState("");

  const categories = useMemo(
    () => Array.from(new Set(products.map((p) => p.category).filter(Boolean))),
    [products]
  );

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return products.filter((item) => {
      if (q) {
        const haystack = `${item.title} ${item.sku || ""} ${item.brand || ""}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      if (categoryFilter !== "all" && item.category !== categoryFilter) {
        return false;
      }
      if (statusFilter === "empty" && item.stock !== 0) return false;
      if (
        statusFilter === "low" &&
        (item.stock === 0 || item.stock > lowStockLimit)
      ) {
        return false;
      }
      if (statusFilter === "ready" && item.stock <= lowStockLimit) {
        return false;
      }
      return true;
    });
  }, [products, searchQuery, categoryFilter, statusFilter, lowStockLimit]);

  function handleStatusChange(nextStatus) {
    setStatusFilter(nextStatus);
    if (nextStatus === "all") {
      searchParams.delete("status");
      setSearchParams(searchParams, { replace: true });
    } else {
      setSearchParams({ status: nextStatus }, { replace: true });
    }
  }

  function handleCreateSubmit(event) {
    event.preventDefault();
    const numericIdr = Number(form.priceIdr);
    const numericStock = Number(form.stock);
    if (!form.title.trim() || Number.isNaN(numericIdr) || numericIdr <= 0) {
      return;
    }

    const usdPrice = Number((numericIdr / USD_TO_IDR_RATE).toFixed(2));

    onAddProduct?.({
      title: form.title.trim(),
      brand: form.brand.trim() || "Igas Atelier",
      category: form.category.trim() || "Automatic",
      movement: form.movement.trim() || "Automatic",
      caseSize: form.caseSize.trim() || "40 mm",
      waterResistance: "100 m",
      crystal: "Sapphire Anti-Reflective",
      sku: `IC-NEW-${Date.now().toString().slice(-4)}`,
      price: usdPrice,
      stock: Math.max(0, Number.isNaN(numericStock) ? 5 : numericStock),
      thumbnail: form.thumbnail || DEFAULT_THUMBNAILS[0].url,
      images: [
        form.thumbnail || DEFAULT_THUMBNAILS[0].url,
        "/images/articles/calibre-movement-3d.jpg",
      ],
      description:
        form.description.trim() ||
        "Unit jam tangan baru ditambahkan melalui Admin Katalog.",
      rating: 4.8,
      discountPercentage: 0,
    });

    setNotice(`"${form.title.trim()}" ditambahkan dan langsung tampil di etalase.`);
    setForm(INITIAL_FORM);
    setShowCreateForm(false);
  }

  function startEditing(item) {
    setEditingId(item.id);
    setEditPriceIdr(String(Math.round(Number(item.price || 0) * USD_TO_IDR_RATE)));
    setEditStock(String(item.stock));
    setConfirmDeleteId(null);
  }

  function saveEdit(itemId) {
    const nextIdr = Number(editPriceIdr);
    const nextStock = Number(editStock);
    if (Number.isNaN(nextIdr) || nextIdr <= 0) return;

    onUpdateProduct?.(itemId, {
      price: Number((nextIdr / USD_TO_IDR_RATE).toFixed(2)),
      stock: Math.max(0, Number.isNaN(nextStock) ? 0 : nextStock),
    });
    setEditingId(null);
    setNotice("Harga & stok produk diperbarui dan tersinkron ke etalase.");
  }

  return (
    <section className="admin-section" aria-labelledby="products-heading">
      <div className="admin-page-head">
        <div>
          <h1 id="products-heading">Manajemen Produk ({products.length})</h1>
          <p>
            Kelola katalog jam tangan dengan harga Rupiah dan sinkronisasi
            langsung ke etalase.
          </p>
        </div>

        <div className="admin-head-actions">
          <button
            type="button"
            className="drawer-secondary-btn"
            onClick={() => {
              onResetProducts?.();
              setNotice("Katalog dikembalikan ke koleksi awal.");
            }}
          >
            <FiRotateCcw aria-hidden="true" />
            <span>Reset Koleksi</span>
          </button>
          <button
            type="button"
            className="hero-btn-primary admin-icon-btn"
            onClick={() => setShowCreateForm((prev) => !prev)}
          >
            <FiPlus aria-hidden="true" />
            <span>{showCreateForm ? "Tutup Form" : "Tambah Produk"}</span>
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

      {showCreateForm && (
        <form
          className="checkout-panel admin-create-form"
          onSubmit={handleCreateSubmit}
        >
          <h2>Tambah Jam Tangan Baru</h2>

          <div className="checkout-row-2col">
            <div className="checkout-field">
              <label htmlFor="admin-new-title">Nama Model</label>
              <input
                id="admin-new-title"
                type="text"
                required
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                placeholder="Contoh: Seiko Presage Cocktail"
              />
            </div>

            <div className="checkout-field">
              <label htmlFor="admin-new-brand">Merek</label>
              <input
                id="admin-new-brand"
                type="text"
                value={form.brand}
                onChange={(e) => setForm({ ...form, brand: e.target.value })}
                placeholder="Seiko, Tissot, Omega..."
              />
            </div>
          </div>

          <div className="checkout-row-3col">
            <div className="checkout-field">
              <label htmlFor="admin-new-category">Kategori</label>
              <select
                id="admin-new-category"
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
              >
                <option value="Automatic">Automatic</option>
                <option value="Diver">Diver</option>
                <option value="Chronograph">Chronograph</option>
                <option value="Sport & Digital">Sport &amp; Digital</option>
              </select>
            </div>

            <div className="checkout-field">
              <label htmlFor="admin-new-price">Harga (Rp)</label>
              <input
                id="admin-new-price"
                type="number"
                min="10000"
                step="10000"
                required
                value={form.priceIdr}
                onChange={(e) =>
                  setForm({ ...form, priceIdr: e.target.value })
                }
                placeholder="10500000"
              />
            </div>

            <div className="checkout-field">
              <label htmlFor="admin-new-stock">Stok Awal</label>
              <input
                id="admin-new-stock"
                type="number"
                min="0"
                required
                value={form.stock}
                onChange={(e) => setForm({ ...form, stock: e.target.value })}
              />
            </div>
          </div>

          <div className="checkout-row-2col">
            <div className="checkout-field">
              <label htmlFor="admin-new-movement">Mesin / Kaliber</label>
              <input
                id="admin-new-movement"
                type="text"
                value={form.movement}
                onChange={(e) =>
                  setForm({ ...form, movement: e.target.value })
                }
              />
            </div>

            <div className="checkout-field">
              <label htmlFor="admin-new-thumb">Foto Studio</label>
              <select
                id="admin-new-thumb"
                value={form.thumbnail}
                onChange={(e) =>
                  setForm({ ...form, thumbnail: e.target.value })
                }
              >
                {DEFAULT_THUMBNAILS.map((opt) => (
                  <option key={opt.url} value={opt.url}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="checkout-field">
            <label htmlFor="admin-new-desc">Deskripsi</label>
            <textarea
              id="admin-new-desc"
              rows="2"
              value={form.description}
              onChange={(e) =>
                setForm({ ...form, description: e.target.value })
              }
              placeholder="Spesifikasi singkat unit..."
            />
          </div>

          <div className="admin-form-actions">
            <button type="submit" className="hero-btn-primary">
              Simpan ke Katalog
            </button>
          </div>
        </form>
      )}

      {/* Toolbar Pencarian & Filter */}
      <div className="admin-toolbar">
        <div className="admin-search-wrap">
          <FiSearch aria-hidden="true" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari nama model, merek, atau SKU..."
            aria-label="Cari produk admin"
          />
        </div>

        <select
          className="admin-select"
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          aria-label="Filter kategori"
        >
          <option value="all">Semua Kategori</option>
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>

        <select
          className="admin-select"
          value={statusFilter}
          onChange={(e) => handleStatusChange(e.target.value)}
          aria-label="Filter status stok"
        >
          <option value="all">Semua Status Stok</option>
          <option value="ready">Tersedia (&gt; {lowStockLimit})</option>
          <option value="low">Menipis (1–{lowStockLimit})</option>
          <option value="empty">Stok Habis (0)</option>
        </select>
      </div>

      <div className="admin-table-panel">
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Produk</th>
                <th>Kategori</th>
                <th>Harga (IDR)</th>
                <th>Stok</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {filteredProducts.length === 0 ? (
                <tr>
                  <td colSpan="5" className="admin-empty-row">
                    Tidak ada produk yang cocok dengan filter saat ini.
                  </td>
                </tr>
              ) : (
                filteredProducts.map((item) => {
                  const isEditing = editingId === item.id;
                  const priceIdr = Math.round(
                    Number(item.price || 0) * USD_TO_IDR_RATE
                  );

                  return (
                    <tr key={item.id}>
                      <td>
                        <div className="admin-product-cell">
                          {item.thumbnail && (
                            <img src={item.thumbnail} alt="" />
                          )}
                          <div>
                            <strong>{item.title}</strong>
                            <span>
                              {item.brand} · {item.sku || `#${item.id}`}
                            </span>
                          </div>
                        </div>
                      </td>

                      <td>{item.category}</td>

                      <td>
                        {isEditing ? (
                          <input
                            type="number"
                            min="10000"
                            step="10000"
                            className="admin-inline-input admin-inline-input--wide"
                            value={editPriceIdr}
                            onChange={(e) => setEditPriceIdr(e.target.value)}
                            aria-label={`Edit harga ${item.title}`}
                          />
                        ) : (
                          <span>{formatRupiah(priceIdr)}</span>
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
                            aria-label={`Edit stok ${item.title}`}
                          />
                        ) : (
                          <span
                            className={`stock-badge ${
                              item.stock === 0
                                ? "stock-badge--empty"
                                : item.stock <= lowStockLimit
                                ? "stock-badge--low"
                                : "stock-badge--ready"
                            }`}
                          >
                            {item.stock === 0 ? "Habis" : `${item.stock} unit`}
                          </span>
                        )}
                      </td>

                      <td>
                        <div className="admin-row-actions">
                          {isEditing ? (
                            <>
                              <button
                                type="button"
                                className="admin-btn-save"
                                onClick={() => saveEdit(item.id)}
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
                          ) : confirmDeleteId === item.id ? (
                            <>
                              <button
                                type="button"
                                className="admin-btn-danger"
                                onClick={() => {
                                  onDeleteProduct?.(item.id);
                                  setConfirmDeleteId(null);
                                  setNotice(`"${item.title}" dihapus dari katalog.`);
                                }}
                              >
                                Yakin Hapus
                              </button>
                              <button
                                type="button"
                                className="admin-btn-ghost"
                                onClick={() => setConfirmDeleteId(null)}
                              >
                                Batal
                              </button>
                            </>
                          ) : (
                            <>
                              <Link
                                to={String(item.id)}
                                className="admin-btn-ghost admin-link-btn"
                              >
                                Detail
                              </Link>
                              <button
                                type="button"
                                className="admin-btn-ghost"
                                onClick={() => startEditing(item)}
                              >
                                Edit
                              </button>
                              <button
                                type="button"
                                className="admin-btn-danger"
                                onClick={() => setConfirmDeleteId(item.id)}
                              >
                                Hapus
                              </button>
                            </>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
