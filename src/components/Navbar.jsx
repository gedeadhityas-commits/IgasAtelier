import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { useCurrency } from "../context/CurrencyContext";
import { useLanguage } from "../context/LanguageContext";

export default function Navbar({
  brandName,
  cartCount,
  wishlistCount = 0,
  compareCount = 0,
  onCartClick,
  onOpenCommand,
  theme = "light",
  onToggleTheme,
}) {
  const isDark = theme === "dark";
  const { currency, setCurrency, formatPrice } = useCurrency();
  const { lang, setLang, t } = useLanguage();
  const { pathname } = useLocation();
  const [menuState, setMenuState] = useState({ open: false, path: pathname });
  const mobileMenuOpen = menuState.open && menuState.path === pathname;

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setMenuState({ open: false, path: pathname });
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileMenuOpen, pathname]);

  return (
    <>
      <div className="top-strip">
        <div className="top-strip__inner">
          <span className="top-strip__promo">
            {t(
              `Garansi mesin 2 tahun · Gratis ongkir berasuransi di atas ${formatPrice(50)} · Promo: IGAS10`,
              `2 年官方机芯保修 · 满 ${formatPrice(50)} 全额保价包邮 · 优惠码 IGAS10`,
              `2-year movement warranty · Free insured shipping over ${formatPrice(50)} · Code: IGAS10`
            )}
          </span>

          <div className="top-strip__controls">
            <div
              className="utility-pill-group"
              role="group"
              aria-label={t("Pilih bahasa", "选择语言", "Select language")}
            >
              <button
                type="button"
                className={`utility-pill-btn ${lang === "id" ? "is-active" : ""}`}
                onClick={() => setLang("id")}
                aria-pressed={lang === "id"}
              >
                ID
              </button>
              <button
                type="button"
                className={`utility-pill-btn ${lang === "en" ? "is-active" : ""}`}
                onClick={() => setLang("en")}
                aria-pressed={lang === "en"}
              >
                EN
              </button>
              <button
                type="button"
                className={`utility-pill-btn ${lang === "zh" ? "is-active" : ""}`}
                onClick={() => setLang("zh")}
                aria-pressed={lang === "zh"}
              >
                中文
              </button>
            </div>

            <span className="top-strip__divider" aria-hidden="true" />

            <div
              className="utility-pill-group"
              role="group"
              aria-label={t("Pilih mata uang", "选择货币", "Select currency")}
            >
              <button
                type="button"
                className={`utility-pill-btn ${
                  currency === "USD" ? "is-active" : ""
                }`}
                onClick={() => setCurrency("USD")}
                aria-pressed={currency === "USD"}
              >
                $
              </button>
              <button
                type="button"
                className={`utility-pill-btn ${
                  currency === "IDR" ? "is-active" : ""
                }`}
                onClick={() => setCurrency("IDR")}
                aria-pressed={currency === "IDR"}
              >
                Rp
              </button>
              <button
                type="button"
                className={`utility-pill-btn ${
                  currency === "CNY" ? "is-active" : ""
                }`}
                onClick={() => setCurrency("CNY")}
                aria-pressed={currency === "CNY"}
              >
                ¥
              </button>
            </div>
          </div>
        </div>
      </div>

      <header className="navbar">
        <div className="navbar__inner">
          <Link to="/" className="navbar__brand">
            <svg
              className="navbar__brand-mark"
              viewBox="0 0 24 24"
              width="20"
              height="20"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.9"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="8" />
              <path d="M12 7.5V12l3 1.8" />
              <path d="M9.5 2h5" />
              <path d="M9.5 22h5" />
            </svg>
            <span>{brandName}</span>
          </Link>

          <nav
            className="navbar__nav"
            aria-label={t("Navigasi utama", "主导航", "Main navigation")}
          >
            <div
              id="primary-nav-links"
              className={`navbar__links ${mobileMenuOpen ? "is-open" : ""}`}
            >
              <NavLink
                to="/"
                end
                className={({ isActive }) => (isActive ? "is-active" : "")}
                onClick={() => setMenuState({ open: false, path: pathname })}
              >
                {t("Beranda", "首页", "Home")}
              </NavLink>
              <NavLink
                to="/catalog"
                className={({ isActive }) => (isActive ? "is-active" : "")}
                onClick={() => setMenuState({ open: false, path: pathname })}
              >
                {t("Katalog", "表款目录", "Catalog")}
              </NavLink>
              <NavLink
                to="/compare"
                className={({ isActive }) => (isActive ? "is-active" : "")}
                onClick={() => setMenuState({ open: false, path: pathname })}
              >
                <span>{t("Bandingkan", "对比", "Compare")}</span>
                {compareCount > 0 && (
                  <span className="navbar__link-count">{compareCount}</span>
                )}
              </NavLink>
              <NavLink
                to="/journal"
                className={({ isActive }) => (isActive ? "is-active" : "")}
                onClick={() => setMenuState({ open: false, path: pathname })}
              >
                {t("Jurnal", "腕表志", "Journal")}
              </NavLink>
              <NavLink
                to="/contact"
                className={({ isActive }) => (isActive ? "is-active" : "")}
                onClick={() => setMenuState({ open: false, path: pathname })}
              >
                {t("Kontak", "联系与问答", "Contact")}
              </NavLink>
              <NavLink
                to="/admin"
                className={({ isActive }) => (isActive ? "is-active" : "")}
                onClick={() => setMenuState({ open: false, path: pathname })}
              >
                {t("Admin", "管理后台", "Admin")}
              </NavLink>
            </div>
          </nav>

          <div className="navbar__actions">
            {onOpenCommand && (
              <button
                type="button"
                className="navbar__search-btn"
                onClick={onOpenCommand}
                aria-label={t(
                  "Buka pencarian cepat (Ctrl+K)",
                  "打开快捷搜索 (Ctrl+K)",
                  "Open quick search (Ctrl+K)"
                )}
                title={t("Cari Cepat (⌘K)", "快捷搜索 (⌘K)", "Quick Search (⌘K)")}
              >
                <svg
                  viewBox="0 0 24 24"
                  width="15"
                  height="15"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <circle cx="11" cy="11" r="8" />
                  <path d="m21 21-4.3-4.3" />
                </svg>
                <span className="navbar__search-label">
                  {t("Cari", "搜索", "Search")}
                </span>
                <kbd className="navbar__kbd" aria-hidden="true">
                  ⌘K
                </kbd>
              </button>
            )}

            <Link
              to="/catalog?wishlist=1"
              className="theme-toggle-btn navbar__icon-badge-btn"
              aria-label={t(
                `Lihat favorit (${wishlistCount} jam)`,
                `查看心愿单 (${wishlistCount})`,
                `View wishlist (${wishlistCount} items)`
              )}
              title={t(
                `Favorit (${wishlistCount})`,
                `心愿单 (${wishlistCount})`,
                `Wishlist (${wishlistCount})`
              )}
            >
              <svg
                viewBox="0 0 24 24"
                width="16"
                height="16"
                fill={wishlistCount > 0 ? "currentColor" : "none"}
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M19.5 12.57 12 20l-7.5-7.43A5 5 0 0 1 12 6.01a5 5 0 0 1 7.5 6.56Z" />
              </svg>
              {wishlistCount > 0 && (
                <span className="navbar__mini-count">{wishlistCount}</span>
              )}
            </Link>

            <button
              type="button"
              className="theme-toggle-btn"
              onClick={onToggleTheme}
              aria-label={
                isDark
                  ? t("Aktifkan mode terang", "切换浅色模式", "Enable light mode")
                  : t("Aktifkan mode gelap", "切换深色模式", "Enable dark mode")
              }
              aria-pressed={isDark}
              title={
                isDark
                  ? t("Mode Terang", "浅色模式", "Light Mode")
                  : t("Mode Gelap", "深色模式", "Dark Mode")
              }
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
              aria-label={t(
                `Buka keranjang belanja, ${cartCount} barang`,
                `打开购物车，共 ${cartCount} 件商品`,
                `Open shopping cart, ${cartCount} items`
              )}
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
              <span className="navbar__cart-label">
                {t("Keranjang", "购物车", "Cart")}
              </span>
              <span className="navbar__cart-badge">{cartCount}</span>
            </button>

            <button
              type="button"
              className="navbar__menu-btn"
              aria-expanded={mobileMenuOpen}
              aria-controls="primary-nav-links"
              aria-label={t("Buka menu navigasi", "打开导航菜单", "Toggle navigation menu")}
              onClick={() =>
                setMenuState((prev) => ({
                  open: !(prev.open && prev.path === pathname),
                  path: pathname,
                }))
              }
            >
              {mobileMenuOpen ? (
                <svg
                  viewBox="0 0 24 24"
                  width="18"
                  height="18"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <path d="M18 6 6 18" />
                  <path d="m6 6 12 12" />
                </svg>
              ) : (
                <svg
                  viewBox="0 0 24 24"
                  width="18"
                  height="18"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <path d="M4 7h16" />
                  <path d="M4 12h16" />
                  <path d="M4 17h16" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </header>
    </>
  );
}
