import { useState } from "react";
import { Link } from "react-router-dom";
import { useCurrency } from "../context/CurrencyContext";
import { useLanguage } from "../context/LanguageContext";
import { calculateDiscountAmount } from "../utils/promo";

const WHATSAPP_NUMBER = "6281234567890";

export default function CheckoutPage({ cart, onClearCart, promoCode = "" }) {
  const { formatPrice } = useCurrency();
  const { t } = useLanguage();

  const shippingOptions = [
    {
      id: "regular",
      label: t(
        "Kurir Berasuransi Reguler (3-5 Hari)",
        "标准全额保价快递 (3-5 天)",
        "Regular Insured Courier (3-5 Days)"
      ),
      cost: 0,
    },
    {
      id: "express",
      label: t(
        "Ekspres Prioritas Berasuransi (1-2 Hari)",
        "优先航空保价特快 (1-2 天)",
        "Priority Insured Express (1-2 Days)"
      ),
      cost: 15,
    },
  ];

  const paymentOptions = [
    {
      id: "va",
      label: t("Transfer Bank", "银行转账", "Bank Transfer"),
      hint: "BCA, Mandiri, BNI, BRI",
    },
    {
      id: "qris",
      label: "QRIS",
      hint: t("Semua e-wallet & m-banking", "支持所有电子钱包与手机银行", "All e-wallets & mobile banking"),
    },
    {
      id: "card",
      label: t("Kartu Debit/Kredit", "借记卡 / 信用卡", "Debit / Credit Card"),
      hint: "Visa, Mastercard, UnionPay",
    },
  ];

  const [customerName, setCustomerName] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [postalCode, setPostalCode] = useState("");
  const [shippingId, setShippingId] = useState("regular");
  const [paymentId, setPaymentId] = useState("va");
  const [orderSuccess, setOrderSuccess] = useState(null);

  const selectedShipping =
    shippingOptions.find((opt) => opt.id === shippingId) || shippingOptions[0];
  const selectedPayment =
    paymentOptions.find((opt) => opt.id === paymentId) || paymentOptions[0];

  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const discount = calculateDiscountAmount(subtotal, promoCode);
  const discountedSubtotal = Math.max(0, subtotal - discount);
  const tax = discountedSubtotal * 0.1;
  const shippingCost = selectedShipping.cost;
  const total = discountedSubtotal + tax + shippingCost;

  function buildWhatsAppUrl() {
    const lines = [
      t(
        "Halo Concierge Igas Atelier, saya ingin memesan jam tangan:",
        "您好 Igas Atelier 礼宾顾问，我想订购以下腕表：",
        "Hello Igas Atelier Concierge, I would like to order these watches:"
      ),
      "",
      ...cart.map(
        (item) =>
          `- ${item.title} (${item.quantity}x) = ${formatPrice(
            item.price * item.quantity
          )}`
      ),
      "",
      `${t("Subtotal", "小计", "Subtotal")}: ${formatPrice(subtotal)}`,
    ];

    if (discount > 0) {
      lines.push(
        `${t("Promo", "优惠", "Promo")} (${promoCode}): -${formatPrice(discount)}`
      );
    }
    lines.push(
      `${t("Pengiriman", "配送", "Shipping")} (${selectedShipping.label}): ${formatPrice(
        shippingCost
      )}`
    );
    lines.push(`${t("Pajak PPN (10%)", "税费 (10%)", "Tax (10%)")}: ${formatPrice(tax)}`);
    lines.push(`${t("Total Bayar", "实付总额", "Total Due")}: ${formatPrice(total)}`);
    lines.push(
      `${t("Metode Pembayaran", "支付方式", "Payment Method")}: ${selectedPayment.label}`
    );
    lines.push("");
    lines.push(`${t("Nama", "姓名", "Name")}: ${customerName || "-"}`);
    lines.push(
      `${t("Alamat", "地址", "Address")}: ${
        [address, city, postalCode].filter(Boolean).join(", ") || "-"
      }`
    );

    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      lines.join("\n")
    )}`;
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (
      !customerName.trim() ||
      !email.trim() ||
      !address.trim() ||
      !city.trim() ||
      !postalCode.trim()
    ) {
      return;
    }

    const randomDigits = Math.floor(1000 + Math.random() * 9000);
    const snapshot = {
      orderId: `ORD-2026-${randomDigits}`,
      customerName: customerName.trim(),
      email: email.trim(),
      shippingLabel: selectedShipping.label,
      shippingCost,
      paymentMethod: selectedPayment.label,
      subtotal,
      discount,
      promoCode,
      tax,
      total,
      items: cart.map((item) => ({ ...item })),
    };

    setOrderSuccess(snapshot);
    onClearCart();
  }

  if (orderSuccess) {
    return (
      <main className="catalog-container">
        <section className="success-invoice-card" aria-live="polite">
          <div className="success-invoice-card__icon" aria-hidden="true">
            <svg
              viewBox="0 0 24 24"
              width="32"
              height="32"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="12" cy="12" r="10" />
              <path d="m8.5 12.5 2.5 2.5 4.5-5" />
            </svg>
          </div>

          <h1>{t("Pembayaran Berhasil", "支付成功", "Payment Successful")}</h1>
          <p className="success-invoice-card__subtitle">
            {t("Terima kasih, ", "感谢您，", "Thank you, ")}
            <strong>{orderSuccess.customerName}</strong>
            {t(
              ". Pesanan Anda sedang diproses dan konfirmasi dikirim ke ",
              "。您的订单正在处理中，确认函已发送至 ",
              ". Your order is being processed and confirmation has been sent to "
            )}
            <span>{orderSuccess.email}</span>.
          </p>

          <dl className="success-invoice-card__meta">
            <div>
              <dt>{t("Nomor Pesanan", "订单编号", "Order ID")}</dt>
              <dd>{orderSuccess.orderId}</dd>
            </div>
            <div>
              <dt>{t("Kurir", "配送方式", "Courier")}</dt>
              <dd>{orderSuccess.shippingLabel}</dd>
            </div>
            <div>
              <dt>{t("Metode Pembayaran", "支付方式", "Payment Method")}</dt>
              <dd>{orderSuccess.paymentMethod}</dd>
            </div>
          </dl>

          <div className="success-invoice-card__items">
            <h2>{t("Rincian Barang", "商品明细", "Order Items")}</h2>
            <ul>
              {orderSuccess.items.map((item) => (
                <li key={item.id}>
                  <span>
                    {item.title} × {item.quantity}
                  </span>
                  <strong>{formatPrice(item.price * item.quantity)}</strong>
                </li>
              ))}
            </ul>
          </div>

          <dl className="order-summary-card__rows">
            <div className="order-summary-row">
              <dt>{t("Subtotal", "小计", "Subtotal")}</dt>
              <dd>{formatPrice(orderSuccess.subtotal)}</dd>
            </div>
            {orderSuccess.discount > 0 && (
              <div className="order-summary-row">
                <dt>
                  {t("Diskon", "优惠", "Discount")} ({orderSuccess.promoCode})
                </dt>
                <dd className="order-summary-free">
                  -{formatPrice(orderSuccess.discount)}
                </dd>
              </div>
            )}
            <div className="order-summary-row">
              <dt>{t("Pajak PPN (10%)", "税费 (10%)", "Tax (10%)")}</dt>
              <dd>{formatPrice(orderSuccess.tax)}</dd>
            </div>
            <div className="order-summary-row">
              <dt>{t("Biaya Pengiriman", "保价运费", "Shipping Fee")}</dt>
              <dd>{formatPrice(orderSuccess.shippingCost)}</dd>
            </div>
            <div className="order-summary-row order-summary-total">
              <dt>{t("Total Dibayar", "实付总额", "Total Paid")}</dt>
              <dd>{formatPrice(orderSuccess.total)}</dd>
            </div>
          </dl>

          <Link to="/" className="order-summary-cta">
            {t("Kembali ke Beranda", "返回首页", "Back to Home")}
          </Link>
        </section>
      </main>
    );
  }

  if (cart.length === 0) {
    return (
      <main className="catalog-container">
        <div className="state-box" role="alert">
          <h2>{t("Keranjang Belanja Kosong", "您的购物车为空", "Shopping Cart is Empty")}</h2>
          <p>
            {t(
              "Anda belum memiliki barang di keranjang. Tambahkan produk terlebih dahulu sebelum mengakses halaman pembayaran.",
              "请先将心仪腕表加入购物车，然后再进入结账页面。",
              "You have no items in your cart yet. Please add a watch before proceeding to checkout."
            )}
          </p>
          <Link to="/catalog" className="state-box__btn">
            {t("Kembali ke Katalog", "返回表款目录", "Back to Catalog")}
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="catalog-container">
      <div className="detail-breadcrumb">
        <Link to="/cart">{t("← Kembali ke Keranjang", "← 返回购物车", "← Back to Cart")}</Link>
      </div>

      <div className="catalog-head">
        <div className="catalog-head__left">
          <h1 className="catalog-heading">{t("Checkout", "订单结算", "Checkout")}</h1>
          <p className="catalog-lead">
            {t(
              "Lengkapi informasi pengiriman dan pilih metode pembayaran.",
              "请填写收件信息并选择支付与保价配送方式。",
              "Complete your shipping details and select a payment method."
            )}
          </p>
        </div>
      </div>

      <form className="checkout-grid" onSubmit={handleSubmit}>
        <div className="checkout-form-col">
          <section className="checkout-panel">
            <h2>{t("Kontak & Alamat Pengiriman", "联系方式与收件地址", "Contact & Shipping Address")}</h2>

            <div className="checkout-row-2col">
              <div className="checkout-field">
                <label htmlFor="checkout-name">
                  {t("Nama Lengkap", "收件人姓名", "Full Name")}
                </label>
                <input
                  id="checkout-name"
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder={t("Nama lengkap penerima", "请输入收件人姓名", "Recipient full name")}
                />
              </div>

              <div className="checkout-field">
                <label htmlFor="checkout-email">
                  {t("Email", "电子邮箱", "Email")}
                </label>
                <input
                  id="checkout-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="nama@email.com"
                />
              </div>
            </div>

            <div className="checkout-field">
              <label htmlFor="checkout-address">
                {t("Alamat Lengkap", "详细地址", "Full Address")}
              </label>
              <textarea
                id="checkout-address"
                rows="3"
                required
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder={t(
                  "Nama jalan, nomor rumah, RT/RW, patokan",
                  "街道门牌号、楼层及配送备注",
                  "Street address, apartment, building, or landmarks"
                )}
              />
            </div>

            <div className="checkout-row-2col">
              <div className="checkout-field">
                <label htmlFor="checkout-city">{t("Kota", "城市", "City")}</label>
                <input
                  id="checkout-city"
                  type="text"
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder={t("Contoh: Jakarta Selatan", "例如：Jakarta Selatan", "e.g. South Jakarta")}
                />
              </div>

              <div className="checkout-field">
                <label htmlFor="checkout-postal">
                  {t("Kode Pos", "邮政编码", "Postal Code")}
                </label>
                <input
                  id="checkout-postal"
                  type="text"
                  required
                  value={postalCode}
                  onChange={(e) => setPostalCode(e.target.value)}
                  placeholder={t("Contoh: 12190", "例如：12190", "e.g. 12190")}
                />
              </div>
            </div>
          </section>

          <section className="checkout-panel">
            <h2>{t("Kurir Pengiriman", "配送方式", "Shipping Courier")}</h2>
            <div className="radio-card-group">
              {shippingOptions.map((option) => (
                <label
                  key={option.id}
                  className={`radio-card ${
                    shippingId === option.id ? "is-selected" : ""
                  }`}
                >
                  <input
                    type="radio"
                    name="shipping"
                    value={option.id}
                    checked={shippingId === option.id}
                    onChange={(e) => setShippingId(e.target.value)}
                  />
                  <span className="radio-card__label">{option.label}</span>
                  <strong className="radio-card__price">
                    {formatPrice(option.cost)}
                  </strong>
                </label>
              ))}
            </div>
          </section>

          <section className="checkout-panel">
            <h2>{t("Metode Pembayaran", "支付方式", "Payment Method")}</h2>
            <div className="radio-card-group">
              {paymentOptions.map((option) => (
                <label
                  key={option.id}
                  className={`radio-card ${
                    paymentId === option.id ? "is-selected" : ""
                  }`}
                >
                  <input
                    type="radio"
                    name="payment"
                    value={option.id}
                    checked={paymentId === option.id}
                    onChange={(e) => setPaymentId(e.target.value)}
                  />
                  <span className="radio-card__label">{option.label}</span>
                  <span className="radio-card__hint">{option.hint}</span>
                </label>
              ))}
            </div>
          </section>
        </div>

        <aside
          className="order-summary-card"
          aria-label={t("Ringkasan pesanan", "订单汇总", "Order summary")}
        >
          <h2>{t("Ringkasan Pesanan", "订单汇总", "Order Summary")}</h2>

          <ul className="checkout-items-preview">
            {cart.map((item) => (
              <li key={item.id}>
                <span>
                  {item.title} × {item.quantity}
                </span>
                <strong>{formatPrice(item.price * item.quantity)}</strong>
              </li>
            ))}
          </ul>

          <dl className="order-summary-card__rows">
            <div className="order-summary-row">
              <dt>{t("Subtotal", "小计", "Subtotal")}</dt>
              <dd>{formatPrice(subtotal)}</dd>
            </div>
            {discount > 0 && (
              <div className="order-summary-row">
                <dt>
                  {t("Diskon", "优惠", "Discount")} ({promoCode})
                </dt>
                <dd className="order-summary-free">-{formatPrice(discount)}</dd>
              </div>
            )}
            <div className="order-summary-row">
              <dt>{t("Biaya Pengiriman", "保价运费", "Shipping Fee")}</dt>
              <dd>{formatPrice(shippingCost)}</dd>
            </div>
            <div className="order-summary-row">
              <dt>{t("Pajak PPN (10%)", "税费 (10%)", "Tax (10%)")}</dt>
              <dd>{formatPrice(tax)}</dd>
            </div>
            <div className="order-summary-row order-summary-total">
              <dt>{t("Total Pembayaran Akhir", "实付总额", "Final Total")}</dt>
              <dd>{formatPrice(total)}</dd>
            </div>
          </dl>

          <button type="submit" className="order-summary-cta">
            {t("Bayar Sekarang", "立即支付", "Pay Now")} {formatPrice(total)}
          </button>

          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="whatsapp-checkout-btn"
          >
            <svg
              viewBox="0 0 24 24"
              width="17"
              height="17"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
            </svg>
            <span>{t("Pesan via WhatsApp", "通过 WhatsApp 订购", "Order via WhatsApp")}</span>
          </a>
        </aside>
      </form>
    </main>
  );
}
