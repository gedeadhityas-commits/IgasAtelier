import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCurrency } from "../context/CurrencyContext";
import { useLanguage } from "../context/LanguageContext";
import { localizeArticle, localizeCategory } from "../data/translations";

export default function CommandPaletteModal({
  isOpen,
  onClose,
  products = [],
  articles = [],
  theme = "light",
  onToggleTheme,
  onOpenCart,
  compareCount = 0,
}) {
  const navigate = useNavigate();
  const { currency, setCurrency, formatPrice } = useCurrency();
  const { lang, setLang, t } = useLanguage();
  const dialogRef = useRef(null);
  const inputRef = useRef(null);
  const pressedOutsideRef = useRef(false);
  const [query, setQuery] = useState("");

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
      requestAnimationFrame(() => inputRef.current?.focus());
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  const handleClose = () => {
    setQuery("");
    onClose();
  };

  const isPointerOutside = (event) => {
    const dialog = dialogRef.current;
    if (!dialog) return false;
    const rect = dialog.getBoundingClientRect();
    return (
      event.clientX < rect.left ||
      event.clientX > rect.right ||
      event.clientY < rect.top ||
      event.clientY > rect.bottom
    );
  };

  const handlePointerDown = (event) => {
    pressedOutsideRef.current = isPointerOutside(event);
  };

  const handlePointerUp = (event) => {
    if (pressedOutsideRef.current && isPointerOutside(event)) {
      handleClose();
    }
    pressedOutsideRef.current = false;
  };

  const localizedArticles = useMemo(
    () => articles.map((item) => localizeArticle(item, lang)),
    [articles, lang]
  );

  const normalized = query.trim().toLowerCase();

  const matchingWatches = useMemo(() => {
    const source = !normalized
      ? products.slice(0, 4)
      : products.filter((item) =>
          [item.title, item.brand, item.sku, item.category, item.movement]
            .filter(Boolean)
            .some((field) => field.toLowerCase().includes(normalized))
        );
    return source.slice(0, 5);
  }, [products, normalized]);

  const matchingArticles = useMemo(() => {
    if (!normalized) return localizedArticles.slice(0, 2);
    return localizedArticles
      .filter((art) =>
        [art.title, art.subtitle, art.category]
          .filter(Boolean)
          .some((field) => field.toLowerCase().includes(normalized))
      )
      .slice(0, 3);
  }, [localizedArticles, normalized]);

  const goTo = (path) => {
    handleClose();
    navigate(path);
  };

  return (
    <dialog
      ref={dialogRef}
      className="command-modal"
      closedby="any"
      aria-labelledby="command-palette-title"
      onClose={handleClose}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
    >
      <div className="command-modal__panel">
        <div className="command-modal__header">
          <h2 id="command-palette-title" className="sr-only">
            {t(
              "Pencarian Cepat & Aksi Butik",
              "快速搜索与快捷操作",
              "Quick Search & Boutique Actions"
            )}
          </h2>
          <svg
            className="command-modal__icon"
            viewBox="0 0 24 24"
            width="18"
            height="18"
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
          <input
            ref={inputRef}
            type="search"
            className="command-modal__input"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t(
              "Cari jam tangan, kaliber, SKU, atau jurnal horologi...",
              "搜索腕表型号、机芯、SKU 或腕表志...",
              "Search watches, calibres, SKU, or journal..."
            )}
            autoComplete="off"
          />
          <button
            type="button"
            className="drawer-close-btn"
            onClick={handleClose}
            aria-label={t("Tutup pencarian", "关闭搜索", "Close search")}
          >
            ✕
          </button>
        </div>

        <div className="command-modal__body">
          {matchingWatches.length > 0 && (
            <section className="command-group">
              <div className="command-group__label">
                {normalized
                  ? t("Jam Tangan Cocok", "匹配腕表", "Matching Watches")
                  : t("Koleksi Pilihan", "精选表款", "Featured Timepieces")}
              </div>
              <ul className="command-list">
                {matchingWatches.map((watch) => (
                  <li key={watch.id}>
                    <button
                      type="button"
                      className="command-item"
                      onClick={() => goTo(`/product/${watch.id}`)}
                    >
                      <img
                        src={watch.thumbnail}
                        alt=""
                        width="40"
                        height="40"
                        className="command-item__thumb"
                      />
                      <div className="command-item__text">
                        <strong>{watch.title}</strong>
                        <span>
                          {watch.brand} · {localizeCategory(watch.category, lang)}{" "}
                          · {watch.caseSize}
                        </span>
                      </div>
                      <strong className="command-item__price">
                        {formatPrice(watch.price)}
                      </strong>
                    </button>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {matchingArticles.length > 0 && (
            <section className="command-group">
              <div className="command-group__label">
                {t("Jurnal Horologi", "腕表志文章", "Horology Journal")}
              </div>
              <ul className="command-list">
                {matchingArticles.map((art) => (
                  <li key={art.slug}>
                    <button
                      type="button"
                      className="command-item"
                      onClick={() => goTo(`/journal/${art.slug}`)}
                    >
                      <div className="command-item__badge">J</div>
                      <div className="command-item__text">
                        <strong>{art.title}</strong>
                        <span>
                          {art.category} · {art.readTime}
                        </span>
                      </div>
                    </button>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {matchingWatches.length === 0 && matchingArticles.length === 0 && (
            <div className="command-empty">
              <p>
                {t(
                  `Tidak ada hasil untuk "${query}".`,
                  `未找到与 “${query}” 相关的结果。`,
                  `No results found for "${query}".`
                )}
              </p>
              <button
                type="button"
                className="drawer-secondary-btn"
                onClick={() => goTo("/catalog")}
              >
                {t("Buka Katalog Lengkap", "查看全部表款目录", "Open Full Catalog")}
              </button>
            </div>
          )}

          <section className="command-group">
            <div className="command-group__label">
              {t("Aksi Cepat", "快捷操作", "Quick Actions")}
            </div>
            <div className="command-actions-grid">
              <button
                type="button"
                className="command-action-chip"
                onClick={() => {
                  onToggleTheme?.();
                }}
              >
                {theme === "dark"
                  ? t("☀ Mode Terang", "☀ 切换浅色", "☀ Light Mode")
                  : t("☾ Mode Gelap", "☾ 切换深色", "☾ Dark Mode")}
              </button>

              <button
                type="button"
                className="command-action-chip"
                onClick={() => {
                  const order = ["id", "en", "zh"];
                  const next = order[(order.indexOf(lang) + 1) % order.length];
                  setLang(next);
                }}
              >
                {t(
                  `Bahasa: ${lang.toUpperCase()}`,
                  `语言: 中文`,
                  `Language: ${lang.toUpperCase()}`
                )}
              </button>

              <button
                type="button"
                className="command-action-chip"
                onClick={() => {
                  const order = ["USD", "IDR", "CNY"];
                  const next =
                    order[(order.indexOf(currency) + 1) % order.length];
                  setCurrency(next);
                }}
              >
                {t(
                  `Mata Uang: ${currency}`,
                  `货币: ${currency}`,
                  `Currency: ${currency}`
                )}
              </button>

              <button
                type="button"
                className="command-action-chip"
                onClick={() => {
                  handleClose();
                  onOpenCart?.();
                }}
              >
                {t("Buka Keranjang", "打开购物车", "Open Cart")}
              </button>

              <button
                type="button"
                className="command-action-chip"
                onClick={() => goTo("/compare")}
              >
                {compareCount > 0
                  ? t(
                      `Bandingkan (${compareCount})`,
                      `对比表款 (${compareCount})`,
                      `Compare (${compareCount})`
                    )
                  : t("Halaman Bandingkan", "参数对比页", "Compare Watches")}
              </button>
            </div>
          </section>
        </div>

        <div className="command-modal__footer">
          <span>
            {t(
              "Tekan Esc untuk menutup · Ctrl/Cmd + K untuk membuka cepat",
              "按 Esc 关闭 · Ctrl/Cmd + K 快速唤起",
              "Press Esc to close · Ctrl/Cmd + K to toggle anytime"
            )}
          </span>
        </div>
      </div>
    </dialog>
  );
}
