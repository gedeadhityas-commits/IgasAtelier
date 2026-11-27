import { Link, NavLink } from "react-router-dom";
import { useCurrency } from "../context/CurrencyContext";

export default function Navbar({
  brandName,
  cartCount,
  onCartClick,
  theme = "light",
  onToggleTheme,
}) {
  const isDark = theme === "dark";
  const { currency, setCurrency, formatPrice } = useCurrency();

  return (
    <>
      <div className="top-strip">
        <div className="top-strip__inner">
          <span>
            Garansi mesin resmi 2 tahun — Pengiriman berasuransi gratis di atas{" "}
            {formatPrice(50)}
          </span>
          <span className="top-strip__hours">
            Kode promo: IGAS10 (10%) atau HEMAT20 ({formatPrice(20)})
          </span>
        </div>
      </div>

      <header className="navbar">
        <div className="navbar__inner">
          <Link to="/" className="navbar__brand">
            {brandName}
          </Link>

          <nav className="navbar__links" aria-label="Navigasi utama">
            <NavLink
              to="/"
              end
              className={({ isActive }) => (isActive ? "is-active" : "")}
            >
              Beranda
            </NavLink>
            <NavLink
              to="/catalog"
              className={({ isActive }) => (isActive ? "is-active" : "")}
            >
              Katalog
            </NavLink>
            <NavLink
              to="/journal"
              className={({ isActive }) => (isActive ? "is-active" : "")}
            >
              Jurnal
            </NavLink>
            <NavLink
              to="/contact"
              className={({ isActive }) => (isActive ? "is-active" : "")}
            >
              Kontak
            </NavLink>
            <NavLink
              to="/admin"
              className={({ isActive }) => (isActive ? "is-active" : "")}
            >
              Admin
            </NavLink>
          </nav>

          <div className="navbar__actions">
            <div
              className="currency-toggle"
              role="group"
              aria-label="Pilih mata uang"
            >
              <button
                type="button"
                className={`currency-toggle__btn ${
                  currency === "USD" ? "is-active" : ""
                }`}
                onClick={() => setCurrency("USD")}
                aria-pressed={currency === "USD"}
              >
                $
              </button>
              <button
                type="button"
                className={`currency-toggle__btn ${
                  currency === "IDR" ? "is-active" : ""
                }`}
                onClick={() => setCurrency("IDR")}
                aria-pressed={currency === "IDR"}
              >
                Rp
              </button>
            </div>

            <button
              type="button"
              className="theme-toggle-btn"
              onClick={onToggleTheme}
              aria-label={
                isDark ? "Aktifkan mode terang" : "Aktifkan mode gelap"
              }
              aria-pressed={isDark}
              title={isDark ? "Mode Terang" : "Mode Gelap"}
            >
              {isDark ? (
                <svg
                  viewBox="0 0 24 24"
                  width="17"
                  height="17"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2" />
                  <path d="M12 20v2" />
                  <path d="m4.93 4.93 1.41 1.41" />
                  <path d="m17.66 17.66 1.41 1.41" />
                  <path d="M2 12h2" />
                  <path d="M20 12h2" />
                  <path d="m6.34 17.66-1.41 1.41" />
                  <path d="m19.07 4.93-1.41 1.41" />
                </svg>
              ) : (
                <svg
                  viewBox="0 0 24 24"
                  width="17"
                  height="17"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
                </svg>
              )}
            </button>

            <button
              type="button"
              className="navbar__cart-btn"
              onClick={onCartClick}
              aria-label={`Buka keranjang belanja, ${cartCount} barang`}
            >
              <svg
                className="navbar__cart-icon"
                viewBox="0 0 24 24"
                width="18"
                height="18"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M6 7h12l1 13H5L6 7Z" />
                <path d="M9 7V5a3 3 0 0 1 6 0v2" />
              </svg>
              <span className="navbar__cart-label">Keranjang</span>
              <span className="navbar__cart-badge">{cartCount}</span>
            </button>
          </div>
        </div>
      </header>
    </>
  );
}
