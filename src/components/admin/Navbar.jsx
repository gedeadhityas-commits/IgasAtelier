import { Link, useLocation } from "react-router-dom";
import { FiAlertTriangle, FiLogOut, FiMoon, FiSun } from "react-icons/fi";

function getAdminRouteTitle(pathname) {
  if (pathname === "/admin" || pathname === "/admin/") {
    return { title: "Dashboard Admin", subtitle: "Ringkasan katalog & stok" };
  }
  if (pathname.startsWith("/admin/products/")) {
    return { title: "Detail Produk", subtitle: "Inspeksi & ubah unit jam tangan" };
  }
  if (pathname.startsWith("/admin/products")) {
    return { title: "Manajemen Produk", subtitle: "Kelola katalog, harga & stok" };
  }
  if (pathname.startsWith("/admin/articles")) {
    return { title: "Manajemen Artikel", subtitle: "Publikasi Jurnal Horologi" };
  }
  if (pathname.startsWith("/admin/reports")) {
    return { title: "Laporan Katalog", subtitle: "Ringkasan jumlah produk & stok" };
  }
  if (pathname.startsWith("/admin/settings")) {
    return { title: "Pengaturan Admin", subtitle: "Konfigurasi toko & batas stok" };
  }
  return { title: "Panel Admin Katalog", subtitle: "Rute tidak dikenal" };
}

export default function Navbar({
  storeName = "Igas Atelier",
  lowStockCount = 0,
  theme = "light",
  onToggleTheme,
  onLogout,
}) {
  const { pathname } = useLocation();
  const isDark = theme === "dark";
  const meta = getAdminRouteTitle(pathname);

  return (
    <header className="admin-topbar">
      <div className="admin-topbar__title">
        <strong>{meta.title}</strong>
        <span>
          {storeName} · {meta.subtitle}
        </span>
      </div>

      <div className="admin-topbar__actions">
        {lowStockCount > 0 && (
          <Link
            to="/admin/products?status=low"
            className="admin-topbar__alert"
            title="Lihat produk dengan stok menipis"
          >
            <FiAlertTriangle aria-hidden="true" />
            <span>{lowStockCount} stok menipis</span>
          </Link>
        )}

        {onToggleTheme && (
          <button
            type="button"
            className="theme-toggle-btn"
            onClick={onToggleTheme}
            aria-label={
              isDark ? "Aktifkan mode terang" : "Aktifkan mode gelap"
            }
            title={isDark ? "Mode Terang" : "Mode Gelap"}
          >
            {isDark ? <FiSun aria-hidden="true" /> : <FiMoon aria-hidden="true" />}
          </button>
        )}

        <Link to="/" className="admin-topbar__home-link">
          Ke Etalase
        </Link>

        {onLogout && (
          <button
            type="button"
            className="admin-logout-btn"
            onClick={onLogout}
          >
            <FiLogOut aria-hidden="true" />
            <span>Keluar</span>
          </button>
        )}
      </div>
    </header>
  );
}
