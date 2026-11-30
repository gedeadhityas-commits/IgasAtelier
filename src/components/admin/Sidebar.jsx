import { Link, NavLink } from "react-router-dom";
import {
  FiBarChart2,
  FiBox,
  FiExternalLink,
  FiFileText,
  FiGrid,
  FiLogOut,
  FiSettings,
} from "react-icons/fi";

export default function Sidebar({
  storeName = "IGAS ATELIER",
  lowStockCount = 0,
  onLogout,
}) {
  return (
    <aside className="admin-sidebar" aria-label="Menu Admin Katalog">
      <div className="admin-sidebar__brand">
        <Link to="/admin">
          <strong>{storeName.toUpperCase()}</strong>
          <span>Admin Katalog</span>
        </Link>
      </div>

      <nav className="admin-sidebar__nav">
        <NavLink
          to="/admin"
          end
          className={({ isActive }) =>
            `admin-sidebar__link ${isActive ? "is-active" : ""}`
          }
        >
          <FiGrid aria-hidden="true" />
          <span>Dashboard</span>
        </NavLink>

        <NavLink
          to="/admin/products"
          className={({ isActive }) =>
            `admin-sidebar__link ${isActive ? "is-active" : ""}`
          }
        >
          <FiBox aria-hidden="true" />
          <span>Produk</span>
          {lowStockCount > 0 && (
            <span className="admin-nav-pill">{lowStockCount}</span>
          )}
        </NavLink>

        <NavLink
          to="/admin/articles"
          className={({ isActive }) =>
            `admin-sidebar__link ${isActive ? "is-active" : ""}`
          }
        >
          <FiFileText aria-hidden="true" />
          <span>Artikel Jurnal</span>
        </NavLink>

        <NavLink
          to="/admin/reports"
          className={({ isActive }) =>
            `admin-sidebar__link ${isActive ? "is-active" : ""}`
          }
        >
          <FiBarChart2 aria-hidden="true" />
          <span>Laporan</span>
        </NavLink>

        <NavLink
          to="/admin/settings"
          className={({ isActive }) =>
            `admin-sidebar__link ${isActive ? "is-active" : ""}`
          }
        >
          <FiSettings aria-hidden="true" />
          <span>Pengaturan</span>
        </NavLink>
      </nav>

      <div className="admin-sidebar__footer">
        <Link to="/" className="admin-sidebar__store-link">
          <FiExternalLink aria-hidden="true" />
          <span>Lihat Toko</span>
        </Link>
        {onLogout && (
          <button
            type="button"
            className="admin-sidebar__logout"
            onClick={onLogout}
          >
            <FiLogOut aria-hidden="true" />
            <span>Keluar</span>
          </button>
        )}
      </div>
    </aside>
  );
}
