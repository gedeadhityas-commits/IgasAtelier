import { Link } from "react-router-dom";
import { USD_TO_IDR_RATE } from "../../utils/currency";
import { formatRupiah } from "../../utils/format";

export default function Reports({ products = [], lowStockLimit = 5 }) {
  const totalProducts = products.length;
  const totalStock = products.reduce(
    (sum, item) => sum + Number(item.stock || 0),
    0
  );
  const outOfStockCount = products.filter(
    (item) => Number(item.stock || 0) === 0
  ).length;
  const lowStockCount = products.filter((item) => {
    const stock = Number(item.stock || 0);
    return stock > 0 && stock <= lowStockLimit;
  }).length;
  const readyStockCount = products.filter(
    (item) => Number(item.stock || 0) > lowStockLimit
  ).length;
  const totalInventoryIdr = products.reduce(
    (sum, item) =>
      sum +
      Math.round(Number(item.price || 0) * USD_TO_IDR_RATE) *
        Number(item.stock || 0),
    0
  );

  const categoryRows = Array.from(
    products.reduce((map, item) => {
      const key = item.category || "Lainnya";
      const prev = map.get(key) || { category: key, count: 0, stock: 0, valueIdr: 0 };
      const unitStock = Number(item.stock || 0);
      const priceIdr = Math.round(Number(item.price || 0) * USD_TO_IDR_RATE);
      map.set(key, {
        category: key,
        count: prev.count + 1,
        stock: prev.stock + unitStock,
        valueIdr: prev.valueIdr + priceIdr * unitStock,
      });
      return map;
    }, new Map()).values()
  );

  return (
    <section className="admin-section" aria-labelledby="reports-heading">
      <div className="admin-page-head">
        <div>
          <h1 id="reports-heading">Laporan Katalog &amp; Stok</h1>
          <p>
            Ringkasan jumlah produk, total stok unit, dan sebaran kategori dari
            data katalog aktif.
          </p>
        </div>
        <Link to="/admin/products" className="hero-btn-primary">
          Lihat Daftar Produk
        </Link>
      </div>

      <div className="admin-stats-grid">
        <article className="admin-stat-card">
          <span>Jumlah Produk</span>
          <strong>{totalProducts} model</strong>
        </article>
        <article className="admin-stat-card">
          <span>Total Stok Keseluruhan</span>
          <strong>{totalStock} unit</strong>
        </article>
        <article className="admin-stat-card">
          <span>Status Stok (Aman / Tipis / Habis)</span>
          <strong>
            {readyStockCount} / {lowStockCount} / {outOfStockCount}
          </strong>
        </article>
        <article className="admin-stat-card">
          <span>Total Nilai Aset (IDR)</span>
          <strong>{formatRupiah(totalInventoryIdr)}</strong>
        </article>
      </div>

      <div className="admin-table-panel">
        <div className="admin-table-head admin-table-head--split">
          <h2>Rekap Stok per Kategori</h2>
          <Link to="/admin" className="admin-link-inline">
            ← Kembali ke Dashboard
          </Link>
        </div>

        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Kategori</th>
                <th>Jumlah Produk</th>
                <th>Total Stok</th>
                <th>Estimasi Nilai</th>
              </tr>
            </thead>
            <tbody>
              {categoryRows.map((row) => (
                <tr key={row.category}>
                  <td>
                    <strong>{row.category}</strong>
                  </td>
                  <td>{row.count} model</td>
                  <td>{row.stock} unit</td>
                  <td>{formatRupiah(row.valueIdr)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
