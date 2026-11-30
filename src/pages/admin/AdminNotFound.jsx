import { Link, useLocation } from "react-router-dom";

export default function AdminNotFound() {
  const { pathname } = useLocation();

  return (
    <section className="admin-section">
      <div className="state-box" role="alert">
        <h2>404 — Halaman Admin Tidak Ditemukan</h2>
        <p>
          Rute <code>{pathname}</code> tidak tersedia di dalam panel Admin
          Katalog.
        </p>
        <div className="notfound-card__actions">
          <Link to="/admin" className="hero-btn-primary">
            Ke Dashboard Admin
          </Link>
          <Link to="/admin/products" className="drawer-secondary-btn">
            Ke Daftar Produk
          </Link>
        </div>
      </div>
    </section>
  );
}
