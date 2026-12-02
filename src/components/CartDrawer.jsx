import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useCurrency } from "../context/CurrencyContext";
import { useLanguage } from "../context/LanguageContext";
import { calculateDiscountAmount, validatePromoCode } from "../utils/promo";

const FREE_SHIPPING_THRESHOLD = 50;

export default function CartDrawer({
  isOpen,
  onClose,
  items,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
  promoCode = "",
  onApplyPromo,
  onRemovePromo,
}) {
  const { formatPrice } = useCurrency();
  const { lang, t } = useLanguage();
  const dialogRef = useRef(null);
  const [promoInput, setPromoInput] = useState("");
  const [promoFeedback, setPromoFeedback] = useState(null);

  const pressedOutsideRef = useRef(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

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
      onClose();
    }
    pressedOutsideRef.current = false;
  };

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const discount = calculateDiscountAmount(subtotal, promoCode);
  const netSubtotal = Math.max(0, subtotal - discount);

  const shippingProgress = Math.min(
    100,
    (netSubtotal / FREE_SHIPPING_THRESHOLD) * 100
  );
  const remainingForFreeShipping = Math.max(
    0,
    FREE_SHIPPING_THRESHOLD - netSubtotal
  );

  const handlePromoSubmit = (event) => {
    event.preventDefault();
    const result = validatePromoCode(promoInput, lang);
    if (!result.valid) {
      setPromoFeedback({ type: "error", text: result.error });
      return;
    }
    const desc =
      result.promo.type === "percent"
        ? t(
            `Diskon ${result.promo.value}%`,
            `立享 ${100 - result.promo.value === 90 ? "9折" : `${100 - result.promo.value}% 折扣`}`,
            `${result.promo.value}% off`
          )
        : t(
            `Potongan ${formatPrice(result.promo.value)}`,
            `立减 ${formatPrice(result.promo.value)}`,
            `${formatPrice(result.promo.value)} off`
          );
    onApplyPromo?.(result.promo.code);
    setPromoFeedback({
      type: "success",
      text: t(
        `Kode ${result.promo.code} diterapkan (${desc}).`,
        `已应用优惠码 ${result.promo.code}（${desc}）。`,
        `Code ${result.promo.code} applied (${desc}).`
      ),
    });
    setPromoInput("");
  };

  return (
    <dialog
      ref={dialogRef}
      className="cart-drawer"
      closedby="any"
      aria-labelledby="cart-drawer-title"
      onClose={onClose}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
    >
      <div className="cart-drawer__panel">
        <div className="cart-drawer__header">
          <h2 id="cart-drawer-title">
            {t(
              `Keranjang (${totalItems})`,
              `购物车 (${totalItems})`,
              `Cart (${totalItems})`
            )}
          </h2>
          <button
            type="button"
            className="drawer-close-btn"
            onClick={onClose}
            aria-label={t(
              "Tutup keranjang belanja",
              "关闭购物车",
              "Close shopping cart"
            )}
          >
            ✕
          </button>
        </div>

        <div className="cart-drawer__body">
          {items.length === 0 ? (
            <div className="drawer-empty">
              <p>
                {t(
                  "Keranjang belanja Anda masih kosong.",
                  "您的购物车目前为空。",
                  "Your shopping cart is currently empty."
                )}
              </p>
              <button
                type="button"
                className="drawer-secondary-btn"
                onClick={onClose}
              >
                {t("Lihat Katalog", "浏览表款", "Browse Catalog")}
              </button>
            </div>
          ) : (
            <ul className="drawer-list">
              {items.map((item) => {
                const atStockLimit =
                  typeof item.stock === "number" && item.quantity >= item.stock;

                return (
                  <li key={item.id} className="drawer-item">
                    <Link to={`/product/${item.id}`} onClick={onClose}>
                      <img
                        src={item.thumbnail}
                        alt={item.title}
                        className="drawer-item__img"
                      />
                    </Link>

                    <div className="drawer-item__info">
                      <Link
                        to={`/product/${item.id}`}
                        className="drawer-item__title"
                        onClick={onClose}
                      >
                        {item.title}
                      </Link>
                      <span className="drawer-item__price">
                        {formatPrice(item.price)} × {item.quantity} ={" "}
                        <b>{formatPrice(item.price * item.quantity)}</b>
                      </span>

                      <div className="drawer-item__controls">
                        <div className="qty-stepper">
                          <button
                            type="button"
                            onClick={() =>
                              onUpdateQty(item.id, item.quantity - 1)
                            }
                            aria-label={t(
                              `Kurangi jumlah ${item.title}`,
                              `减少 ${item.title} 数量`,
                              `Decrease ${item.title} quantity`
                            )}
                          >
                            -
                          </button>
                          <span>{item.quantity}</span>
                          <button
                            type="button"
                            onClick={() =>
                              onUpdateQty(item.id, item.quantity + 1)
                            }
                            disabled={atStockLimit}
                            aria-label={t(
                              `Tambah jumlah ${item.title}`,
                              `增加 ${item.title} 数量`,
                              `Increase ${item.title} quantity`
                            )}
                          >
                            +
                          </button>
                        </div>

                        <button
                          type="button"
                          className="drawer-remove-btn"
                          onClick={() => onRemoveItem(item.id)}
                        >
                          {t("Hapus", "移除", "Remove")}
                        </button>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <div className="cart-drawer__footer">
            <form className="promo-box" onSubmit={handlePromoSubmit}>
              <label htmlFor="drawer-promo" className="sr-only">
                {t("Kode promo", "优惠码", "Promo code")}
              </label>
              <input
                id="drawer-promo"
                type="text"
                value={promoInput}
                onChange={(e) => setPromoInput(e.target.value)}
                placeholder={t(
                  "Kode promo (IGAS10 / HEMAT20)",
                  "优惠码 (IGAS10 / HEMAT20)",
                  "Promo code (IGAS10 / HEMAT20)"
                )}
              />
              <button type="submit">{t("Pakai", "应用", "Apply")}</button>
            </form>

            {promoCode && (
              <div className="promo-active-pill">
                <span>
                  {t("Promo", "优惠", "Promo")} <strong>{promoCode}</strong> (-
                  {formatPrice(discount)})
                </span>
                <button
                  type="button"
                  onClick={() => {
                    onRemovePromo?.();
                    setPromoFeedback(null);
                  }}
                >
                  {t("Hapus", "取消", "Remove")}
                </button>
              </div>
            )}

            {promoFeedback && (
              <p
                className={`promo-msg ${
                  promoFeedback.type === "error" ? "is-error" : "is-success"
                }`}
                role="status"
              >
                {promoFeedback.text}
              </p>
            )}

            <div className="shipping-meter">
              <div className="shipping-meter__text">
                {remainingForFreeShipping === 0 ? (
                  <span>
                    {t(
                      "Gratis ongkir aktif untuk pesanan ini.",
                      "本笔订单已享全额保价包邮。",
                      "Free insured shipping is active for this order."
                    )}
                  </span>
                ) : (
                  <span>
                    {t("Tambah ", "再添 ", "Add ")}
                    <strong>{formatPrice(remainingForFreeShipping)}</strong>{" "}
                    {t(
                      `lagi untuk gratis ongkir (${formatPrice(50)})`,
                      `即可享受满 ${formatPrice(50)} 包邮`,
                      `more for free shipping (${formatPrice(50)})`
                    )}
                  </span>
                )}
              </div>
              <div
                className="shipping-meter__track"
                role="progressbar"
                aria-valuenow={Math.round(shippingProgress)}
                aria-valuemin={0}
                aria-valuemax={100}
              >
                <div
                  className="shipping-meter__fill"
                  style={{ width: `${shippingProgress}%` }}
                />
              </div>
            </div>

            <div className="drawer-subtotal">
              <span>{t("Subtotal", "小计", "Subtotal")}</span>
              <strong>{formatPrice(netSubtotal)}</strong>
            </div>

            <div className="drawer-footer-actions">
              <button
                type="button"
                className="drawer-secondary-btn"
                onClick={onClearCart}
              >
                {t("Kosongkan", "清空", "Clear")}
              </button>
              <Link
                to="/checkout"
                className="drawer-primary-btn"
                onClick={onClose}
              >
                {t("Checkout", "去结算", "Checkout")}
              </Link>
            </div>

            <Link to="/cart" className="drawer-full-link" onClick={onClose}>
              {t(
                "Lihat Halaman Keranjang Lengkap",
                "查看完整购物车页面",
                "View Full Cart Page"
              )}
            </Link>
          </div>
        )}
      </div>
    </dialog>
  );
}
