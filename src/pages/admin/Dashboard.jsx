import { Link } from "react-router-dom";
import { USD_TO_IDR_RATE } from "../../utils/currency";
import { formatRupiah } from "../../utils/format";

export default function Dashboard({
  products = [],
  articles = [],
  lowStockLimit = 5,
}) {
  const totalModels = products.length;
  const totalStock = products.reduce((sum, item) => sum + Number(item.stock || 0), 0);
  const lowStockItems = products.filter(
    (item) => Number(item.stock || 0) <= lowStockLimit
  );
  const totalInventoryValueIdr = products.reduce(
    (sum, item) =>
      sum + Math.round(Number(item.price || 0) * USD_TO_IDR_RATE) * Number(item.stock || 0),
    0
  );

  return (
    <section className="admin-section" aria-labelledby="dashboard-heading">
      <div className="admin-page-head">
        <div>
          <h1 id="dashboard-heading">Dashboard Admin</h1>
          <p>
            Ringkasan katalog jam tangan &amp; jurnal tersinkron real-time dengan
            etalase.
          </p>
        </div>
        <div className="admin-head-actions">
          <Link to="/admin/articles" className="drawer-secondary-btn">
            Kelola Artikel ({articles.length})
          </Link>
          <Link to="/admin/products" className="hero-btn-primary">
            Kelola Produk
          </Link>
        </div>
      </div>

      <div className="admin-stats-grid">
        <article className="admin-stat-card">
          <span>Total Model Jam</span>
          <strong>{totalModels}</strong>
        </article>
        <article className="admin-stat-card">
          <span>Total Unit Stok</span>
          <strong>{totalStock} unit</strong>
        </article>
        <article className="admin-stat-card">
          <span>Perlu Restok (&le; {lowStockLimit})</span>
          <strong>{lowStockItems.length} model</strong>
        </article>
        <article className="admin-stat-card">
          <span>Estimasi Nilai Stok</span>
          <strong>{formatRupiah(totalInventoryValueIdr)}</strong>
        </article>
      </div>

      <div className="admin-table-panel">
        <div className="admin-table-head admin-table-head--split">
          <h2>Perlu Perhatian Stok (&le; {lowStockLimit} unit)</h2>
          <Link to="/admin/settings" className="admin-link-inline">
            Ubah Batas Stok →
          </Link>
        </div>

        {lowStockItems.length === 0 ? (
          <div className="admin-empty-row">
            Seluruh model jam tangan memiliki stok di atas {lowStockLimit} unit.
          </div>
        ) : (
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
                {lowStockItems.map((item) => (
                  <tr key={item.id}>
                    <td>
                      <div className="admin-product-cell">
                        {item.thumbnail && (
                          <img src={item.thumbnail} alt="" />
                        )}
                        <div>
                          <strong>{item.title}</strong>
                          <span>{item.sku || `ID #${item.id}`}</span>
                        </div>
                      </div>
                    </td>
                    <td>{item.category}</td>
                    <td>
                      {formatRupiah(Math.round(Number(item.price || 0) * USD_TO_IDR_RATE))}
                    </td>
                    <td>
                      <span
                        className={`stock-badge ${
                          item.stock === 0
                            ? "stock-badge--empty"
                            : "stock-badge--low"
                        }`}
                      >
                        {item.stock === 0 ? "Habis" : `${item.stock} unit`}
                      </span>
                    </td>
                    <td>
                      <Link
                        to={`/admin/products/${item.id}`}
                        className="admin-btn-ghost admin-link-btn"
                      >
                        Kelola Detail
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
}
