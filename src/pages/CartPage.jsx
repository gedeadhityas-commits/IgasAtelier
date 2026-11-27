import { useState } from "react";
import { Link } from "react-router-dom";
import { useCurrency } from "../context/CurrencyContext";
import { calculateDiscountAmount, validatePromoCode } from "../utils/promo";

export default function CartPage({
  cart,
  onUpdateQty,
  onRemove,
  promoCode = "",
  onApplyPromo,
  onRemovePromo,
}) {
  const { formatPrice } = useCurrency();
  const [promoInput, setPromoInput] = useState("");
  const [promoFeedback, setPromoFeedback] = useState(null);

  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const discount = calculateDiscountAmount(subtotal, promoCode);
  const discountedSubtotal = Math.max(0, subtotal - discount);
  const tax = discountedSubtotal * 0.1;
  const total = discountedSubtotal + tax;

  function handlePromoSubmit(event) {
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
  }

  if (cart.length === 0) {
    return (
      <main className="catalog-container">
        <div className="cart-empty">
          <svg
            className="cart-empty__svg"
            viewBox="0 0 80 80"
            width="72"
            height="72"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M18 28h44l-4 36H22L18 28Z" />
            <path d="M29 28v-6a11 11 0 0 1 22 0v6" />
            <line x1="33" y1="42" x2="47" y2="52" />
            <line x1="47" y1="42" x2="33" y2="52" />
          </svg>
          <h1>Keranjang Belanja Masih Kosong</h1>
          <p>Pilih produk dari katalog untuk mulai menambahkan barang.</p>
          <Link to="/catalog" className="cart-empty__cta">
            Mulai Belanja
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="catalog-container">
      <div className="catalog-head">
        <div className="catalog-head__left">
          <h1 className="catalog-heading">Keranjang Belanja</h1>
          <p className="catalog-lead">
            Periksa jumlah produk sebelum melanjutkan ke pembayaran.
          </p>
        </div>
        <div className="catalog-head__summary">
          <strong>
            {cart.reduce((sum, item) => sum + item.quantity, 0)}
          </strong>{" "}
          barang
        </div>
      </div>

      <div className="cart-layout">
        <ul className="cart-items-list">
          {cart.map((item) => {
            const itemSubtotal = item.price * item.quantity;
            const atStockLimit =
              typeof item.stock === "number" && item.quantity >= item.stock;

            return (
              <li key={item.id} className="cart-item">
                <Link to={`/product/${item.id}`} className="cart-item__media">
                  <img src={item.thumbnail} alt={item.title} />
                </Link>

                <div className="cart-item__details">
                  <div className="cart-item__top">
                    <Link
                      to={`/product/${item.id}`}
                      className="cart-item__title"
                    >
                      {item.title}
                    </Link>
                    <button
                      type="button"
                      className="cart-trash-btn"
                      onClick={() => onRemove(item.id)}
                      aria-label={`Hapus ${item.title} dari keranjang`}
                    >
                      <svg
                        viewBox="0 0 24 24"
                        width="17"
                        height="17"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M3 6h18" />
                        <path d="M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2" />
                        <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
                        <line x1="10" y1="11" x2="10" y2="17" />
                        <line x1="14" y1="11" x2="14" y2="17" />
                      </svg>
                    </button>
                  </div>

                  <span className="cart-item__unit-price">
                    {formatPrice(item.price)} / unit
                  </span>

                  <div className="cart-item__bottom">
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

                    <strong className="cart-item__subtotal">
                      {formatPrice(itemSubtotal)}
                    </strong>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>

        <aside className="order-summary-card" aria-label="Ringkasan pesanan">
          <h2>Ringkasan Pesanan</h2>

          <form className="promo-box" onSubmit={handlePromoSubmit}>
            <label htmlFor="cart-promo" className="sr-only">
              Kode promo
            </label>
            <input
              id="cart-promo"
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
                Promo <strong>{promoCode}</strong> aktif (-
                {formatPrice(discount)})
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

          <dl className="order-summary-card__rows">
            <div className="order-summary-row">
              <dt>Subtotal</dt>
              <dd>{formatPrice(subtotal)}</dd>
            </div>
            {discount > 0 && (
              <div className="order-summary-row">
                <dt>Diskon Promo ({promoCode})</dt>
                <dd className="order-summary-free">-{formatPrice(discount)}</dd>
              </div>
            )}
            <div className="order-summary-row">
              <dt>Estimasi Pajak (10%)</dt>
              <dd>{formatPrice(tax)}</dd>
            </div>
            <div className="order-summary-row">
              <dt>Pengiriman</dt>
              <dd className="order-summary-free">Gratis</dd>
            </div>
            <div className="order-summary-row order-summary-total">
              <dt>Total Bayar</dt>
              <dd>{formatPrice(total)}</dd>
            </div>
          </dl>

          <Link to="/checkout" className="order-summary-cta">
            Lanjut ke Pembayaran
          </Link>
        </aside>
      </div>
    </main>
  );
}
