import { Outlet } from "react-router-dom";
import Navbar from "../components/admin/Navbar";
import Sidebar from "../components/admin/Sidebar";

export default function AdminLayout({
  storeName,
  lowStockCount = 0,
  theme,
  onToggleTheme,
  onLogout,
}) {
  return (
    <div className="admin-shell">
      <Sidebar
        storeName={storeName}
        lowStockCount={lowStockCount}
        onLogout={onLogout}
      />
      <div className="admin-main">
        <Navbar
          storeName={storeName}
          lowStockCount={lowStockCount}
          theme={theme}
          onToggleTheme={onToggleTheme}
          onLogout={onLogout}
        />
        <main id="main-content" className="admin-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
