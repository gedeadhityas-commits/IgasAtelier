import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useCurrency } from "../context/CurrencyContext";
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
  const dialogRef = useRef(null);
  const [promoInput, setPromoInput] = useState("");
  const [promoFeedback, setPromoFeedback] = useState(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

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

  const handleBackdropClick = (event) => {
    if (event.target === dialogRef.current) {
      onClose();
    }
  };

  const handlePromoSubmit = (event) => {
    event.preventDefault();
    const result = validatePromoCode(promoInput);
    if (!result.valid) {
      setPromoFeedback({ type: "error", text: result.error });
      return;
    }
    const desc =
      result.promo.type === "percent"
        ? `Diskon ${result.promo.value}%`
        : `Potongan ${formatPrice(result.promo.value)}`;
    onApplyPromo?.(result.promo.code);
    setPromoFeedback({
      type: "success",
      text: `Kode ${result.promo.code} diterapkan (${desc}).`,
    });
    setPromoInput("");
  };

  return (
    <dialog
      ref={dialogRef}
      className="cart-drawer"
      aria-labelledby="cart-drawer-title"
      onClose={onClose}
      onClick={handleBackdropClick}
    >
      <div className="cart-drawer__panel">
        <div className="cart-drawer__header">
          <h2 id="cart-drawer-title">Keranjang ({totalItems})</h2>
          <button
            type="button"
            className="drawer-close-btn"
            onClick={onClose}
            aria-label="Tutup keranjang belanja"
          >
            ✕
          </button>
        </div>

        <div className="cart-drawer__body">
          {items.length === 0 ? (
            <div className="drawer-empty">
              <p>Keranjang belanja Anda masih kosong.</p>
              <button
                type="button"
                className="drawer-secondary-btn"
                onClick={onClose}
              >
                Lihat Katalog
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
                            aria-label={`Kurangi jumlah ${item.title}`}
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
                            aria-label={`Tambah jumlah ${item.title}`}
                          >
                            +
                          </button>
                        </div>

                        <button
                          type="button"
                          className="drawer-remove-btn"
                          onClick={() => onRemoveItem(item.id)}
                        >
                          Hapus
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
            {/* Promo Code Form */}
            <form className="promo-box" onSubmit={handlePromoSubmit}>
              <label htmlFor="drawer-promo" className="sr-only">
                Kode promo
              </label>
              <input
                id="drawer-promo"
                type="text"
                value={promoInput}
                onChange={(e) => setPromoInput(e.target.value)}
                placeholder="Kode promo (IGAS10 / HEMAT20)"
              />
              <button type="submit">Pakai</button>
            </form>

            {promoCode && (
              <div className="promo-active-pill">
                <span>
                  Promo <strong>{promoCode}</strong> (-{formatPrice(discount)})
                </span>
                <button
                  type="button"
                  onClick={() => {
                    onRemovePromo?.();
                    setPromoFeedback(null);
                  }}
                >
                  Hapus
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
                  <span>Gratis ongkir aktif untuk pesanan ini.</span>
                ) : (
                  <span>
                    Tambah{" "}
                    <strong>{formatPrice(remainingForFreeShipping)}</strong>{" "}
                    lagi untuk gratis ongkir ({formatPrice(50)})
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
              <span>Subtotal</span>
              <strong>{formatPrice(netSubtotal)}</strong>
            </div>

            <div className="drawer-footer-actions">
              <button
                type="button"
                className="drawer-secondary-btn"
                onClick={onClearCart}
              >
                Kosongkan
              </button>
              <Link
                to="/checkout"
                className="drawer-primary-btn"
                onClick={onClose}
              >
                Checkout
              </Link>
            </div>

            <Link to="/cart" className="drawer-full-link" onClick={onClose}>
              Lihat Halaman Keranjang Lengkap
            </Link>
          </div>
        )}
      </div>
    </dialog>
  );
}
