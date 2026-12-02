import { useState } from "react";
import { Link } from "react-router-dom";
import { useCurrency } from "../context/CurrencyContext";
import { useLanguage } from "../context/LanguageContext";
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
  const { lang, t } = useLanguage();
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
    const result = validatePromoCode(promoInput, lang);
    if (!result.valid) {
      setPromoFeedback({ type: "error", text: result.error });
      return;
    }
    const desc =
      result.promo.type === "percent"
        ? t(`Diskon ${result.promo.value}%`, "9折优惠", `${result.promo.value}% off`)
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
        `已使用优惠码 ${result.promo.code}（${desc}）。`,
        `Promo ${result.promo.code} applied (${desc}).`
      ),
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
          <h1>
            {t("Keranjang Belanja Masih Kosong", "您的购物车目前为空", "Your Shopping Cart is Empty")}
          </h1>
          <p>
            {t(
              "Pilih produk dari katalog untuk mulai menambahkan barang.",
              "请先从腕表目录中选择心仪表款加入购物车。",
              "Select a timepiece from our catalog to get started."
            )}
          </p>
          <Link to="/catalog" className="cart-empty__cta">
            {t("Mulai Belanja", "开始选购", "Start Shopping")}
          </Link>
        </div>
      </main>
    );
  }

  const totalQty = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <main className="catalog-container">
      <div className="catalog-head">
        <div className="catalog-head__left">
          <h1 className="catalog-heading">
            {t("Keranjang Belanja", "购物车", "Shopping Cart")}
          </h1>
          <p className="catalog-lead">
            {t(
              "Periksa jumlah produk sebelum melanjutkan ke pembayaran.",
              "前往结算前请核对腕表数量与优惠信息。",
              "Review your quantities before proceeding to checkout."
            )}
          </p>
        </div>
        <div className="catalog-head__summary">
          <strong>{totalQty}</strong> {t("barang", "件商品", "items")}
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
                      aria-label={t(
                        `Hapus ${item.title} dari keranjang`,
                        `将 ${item.title} 移出购物车`,
                        `Remove ${item.title} from cart`
                      )}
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
                    {formatPrice(item.price)} / {t("unit", "枚", "unit")}
                  </span>

                  <div className="cart-item__bottom">
                    <div className="qty-stepper">
                      <button
                        type="button"
                        onClick={() => onUpdateQty(item.id, item.quantity - 1)}
                        aria-label={t(
                          `Kurangi jumlah ${item.title}`,
                          `减少 ${item.title} 数量`,
                          `Decrease quantity of ${item.title}`
                        )}
                      >
                        -
                      </button>
                      <span>{item.quantity}</span>
                      <button
                        type="button"
                        onClick={() => onUpdateQty(item.id, item.quantity + 1)}
                        disabled={atStockLimit}
                        aria-label={t(
                          `Tambah jumlah ${item.title}`,
                          `增加 ${item.title} 数量`,
                          `Increase quantity of ${item.title}`
                        )}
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

        <aside
          className="order-summary-card"
          aria-label={t("Ringkasan pesanan", "订单汇总", "Order summary")}
        >
          <h2>{t("Ringkasan Pesanan", "订单汇总", "Order Summary")}</h2>

          <form className="promo-box" onSubmit={handlePromoSubmit}>
            <label htmlFor="cart-promo" className="sr-only">
              {t("Kode promo", "优惠码", "Promo code")}
            </label>
            <input
              id="cart-promo"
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
                {t("Promo", "优惠", "Promo")} <strong>{promoCode}</strong>{" "}
                {t("aktif", "已生效", "active")} (-{formatPrice(discount)})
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

          <dl className="order-summary-card__rows">
            <div className="order-summary-row">
              <dt>{t("Subtotal", "小计", "Subtotal")}</dt>
              <dd>{formatPrice(subtotal)}</dd>
            </div>
            {discount > 0 && (
              <div className="order-summary-row">
                <dt>
                  {t(
                    `Diskon Promo (${promoCode})`,
                    `优惠折扣 (${promoCode})`,
                    `Promo Discount (${promoCode})`
                  )}
                </dt>
                <dd className="order-summary-free">-{formatPrice(discount)}</dd>
              </div>
            )}
            <div className="order-summary-row">
              <dt>{t("Estimasi Pajak (10%)", "预估税费 (10%)", "Estimated Tax (10%)")}</dt>
              <dd>{formatPrice(tax)}</dd>
            </div>
            <div className="order-summary-row">
              <dt>{t("Pengiriman", "运费", "Shipping")}</dt>
              <dd className="order-summary-free">{t("Gratis", "免运费", "Free")}</dd>
            </div>
            <div className="order-summary-row order-summary-total">
              <dt>{t("Total Bayar", "应付总额", "Total Due")}</dt>
              <dd>{formatPrice(total)}</dd>
            </div>
          </dl>

          <Link to="/checkout" className="order-summary-cta">
            {t("Lanjut ke Pembayaran", "前往结账", "Proceed to Checkout")}
          </Link>
        </aside>
      </div>
    </main>
  );
}
