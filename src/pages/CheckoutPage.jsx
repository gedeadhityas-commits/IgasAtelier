import { useState } from "react";
import { Link } from "react-router-dom";
import { useCurrency } from "../context/CurrencyContext";
import { calculateDiscountAmount } from "../utils/promo";

const WHATSAPP_NUMBER = "6281234567890";

const SHIPPING_OPTIONS = [
  {
    id: "regular",
    label: "Kurir Berasuransi Reguler (3-5 Hari)",
    cost: 0,
  },
  {
    id: "express",
    label: "Ekspres Prioritas Berasuransi (1-2 Hari)",
    cost: 15,
  },
];

const PAYMENT_OPTIONS = [
  { id: "va", label: "Transfer Bank", hint: "BCA, Mandiri, BNI, BRI" },
  { id: "qris", label: "QRIS", hint: "Semua e-wallet & m-banking" },
  { id: "card", label: "Kartu Debit/Kredit", hint: "Visa, Mastercard" },
];

export default function CheckoutPage({ cart, onClearCart, promoCode = "" }) {
  const { formatPrice } = useCurrency();
  const [customerName, setCustomerName] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [postalCode, setPostalCode] = useState("");
  const [shippingId, setShippingId] = useState("regular");
  const [paymentMethod, setPaymentMethod] = useState("Transfer Bank");
  const [orderSuccess, setOrderSuccess] = useState(null);

  const selectedShipping =
    SHIPPING_OPTIONS.find((opt) => opt.id === shippingId) ||
    SHIPPING_OPTIONS[0];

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
      "Halo Concierge Igas Atelier, saya ingin memesan jam tangan:",
      "",
      ...cart.map(
        (item) =>
          `- ${item.title} (${item.quantity}x) = ${formatPrice(
            item.price * item.quantity
          )}`
      ),
      "",
      `Subtotal: ${formatPrice(subtotal)}`,
    ];

    if (discount > 0) {
      lines.push(`Promo (${promoCode}): -${formatPrice(discount)}`);
    }
    lines.push(
      `Pengiriman (${selectedShipping.label}): ${formatPrice(shippingCost)}`
    );
    lines.push(`Pajak PPN (10%): ${formatPrice(tax)}`);
    lines.push(`Total Bayar: ${formatPrice(total)}`);
    lines.push(`Metode Pembayaran: ${paymentMethod}`);
    lines.push("");
    lines.push(`Nama: ${customerName || "-"}`);
    lines.push(
      `Alamat: ${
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
      paymentMethod,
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

          <h1>Pembayaran Berhasil</h1>
          <p className="success-invoice-card__subtitle">
            Terima kasih, <strong>{orderSuccess.customerName}</strong>. Pesanan
            Anda sedang diproses dan konfirmasi dikirim ke{" "}
            <span>{orderSuccess.email}</span>.
          </p>

          <dl className="success-invoice-card__meta">
            <div>
              <dt>Nomor Pesanan</dt>
              <dd>{orderSuccess.orderId}</dd>
            </div>
            <div>
              <dt>Kurir</dt>
              <dd>{orderSuccess.shippingLabel}</dd>
            </div>
            <div>
              <dt>Metode Pembayaran</dt>
              <dd>{orderSuccess.paymentMethod}</dd>
            </div>
          </dl>

          <div className="success-invoice-card__items">
            <h2>Rincian Barang</h2>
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
              <dt>Subtotal</dt>
              <dd>{formatPrice(orderSuccess.subtotal)}</dd>
            </div>
            {orderSuccess.discount > 0 && (
              <div className="order-summary-row">
                <dt>Diskon ({orderSuccess.promoCode})</dt>
                <dd className="order-summary-free">
                  -{formatPrice(orderSuccess.discount)}
                </dd>
              </div>
            )}
            <div className="order-summary-row">
              <dt>Pajak PPN (10%)</dt>
              <dd>{formatPrice(orderSuccess.tax)}</dd>
            </div>
            <div className="order-summary-row">
              <dt>Biaya Pengiriman</dt>
              <dd>{formatPrice(orderSuccess.shippingCost)}</dd>
            </div>
            <div className="order-summary-row order-summary-total">
              <dt>Total Dibayar</dt>
              <dd>{formatPrice(orderSuccess.total)}</dd>
            </div>
          </dl>

          <Link to="/" className="order-summary-cta">
            Kembali ke Beranda
          </Link>
        </section>
      </main>
    );
  }

  if (cart.length === 0) {
    return (
      <main className="catalog-container">
        <div className="state-box" role="alert">
          <h2>Keranjang Belanja Kosong</h2>
          <p>
            Anda belum memiliki barang di keranjang. Tambahkan produk terlebih
            dahulu sebelum mengakses halaman pembayaran.
          </p>
          <Link to="/catalog" className="state-box__btn">
            Kembali ke Katalog
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="catalog-container">
      <div className="detail-breadcrumb">
        <Link to="/cart">← Kembali ke Keranjang</Link>
      </div>

      <div className="catalog-head">
        <div className="catalog-head__left">
          <h1 className="catalog-heading">Checkout</h1>
          <p className="catalog-lead">
            Lengkapi informasi pengiriman dan pilih metode pembayaran.
          </p>
        </div>
      </div>

      <form className="checkout-grid" onSubmit={handleSubmit}>
        <div className="checkout-form-col">
          <section className="checkout-panel">
            <h2>Kontak &amp; Alamat Pengiriman</h2>

            <div className="checkout-row-2col">
              <div className="checkout-field">
                <label htmlFor="checkout-name">Nama Lengkap</label>
                <input
                  id="checkout-name"
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Nama lengkap penerima"
                />
              </div>

              <div className="checkout-field">
                <label htmlFor="checkout-email">Email</label>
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
              <label htmlFor="checkout-address">Alamat Lengkap</label>
              <textarea
                id="checkout-address"
                rows="3"
                required
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="Nama jalan, nomor rumah, RT/RW, patokan"
              />
            </div>

            <div className="checkout-row-2col">
              <div className="checkout-field">
                <label htmlFor="checkout-city">Kota</label>
                <input
                  id="checkout-city"
                  type="text"
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="Contoh: Jakarta Selatan"
                />
              </div>

              <div className="checkout-field">
                <label htmlFor="checkout-postal">Kode Pos</label>
                <input
                  id="checkout-postal"
                  type="text"
                  required
                  value={postalCode}
                  onChange={(e) => setPostalCode(e.target.value)}
                  placeholder="Contoh: 12730"
                />
              </div>
            </div>
          </section>

          <section className="checkout-panel">
            <h2>Kurir Pengiriman</h2>
            <div className="radio-card-group">
              {SHIPPING_OPTIONS.map((option) => (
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
            <h2>Metode Pembayaran</h2>
            <div className="radio-card-group">
              {PAYMENT_OPTIONS.map((option) => (
                <label
                  key={option.id}
                  className={`radio-card ${
                    paymentMethod === option.label ? "is-selected" : ""
                  }`}
                >
                  <input
                    type="radio"
                    name="payment"
                    value={option.label}
                    checked={paymentMethod === option.label}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                  />
                  <span className="radio-card__label">{option.label}</span>
                  <span className="radio-card__hint">{option.hint}</span>
                </label>
              ))}
            </div>
          </section>
        </div>

        <aside className="order-summary-card" aria-label="Ringkasan pesanan">
          <h2>Ringkasan Pesanan</h2>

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
              <dt>Subtotal</dt>
              <dd>{formatPrice(subtotal)}</dd>
            </div>
            {discount > 0 && (
              <div className="order-summary-row">
                <dt>Diskon ({promoCode})</dt>
                <dd className="order-summary-free">-{formatPrice(discount)}</dd>
              </div>
            )}
            <div className="order-summary-row">
              <dt>Biaya Pengiriman</dt>
              <dd>{formatPrice(shippingCost)}</dd>
            </div>
            <div className="order-summary-row">
              <dt>Pajak PPN (10%)</dt>
              <dd>{formatPrice(tax)}</dd>
            </div>
            <div className="order-summary-row order-summary-total">
              <dt>Total Pembayaran Akhir</dt>
              <dd>{formatPrice(total)}</dd>
            </div>
          </dl>

          <button type="submit" className="order-summary-cta">
            Bayar Sekarang {formatPrice(total)}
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
            <span>Pesan via WhatsApp</span>
          </a>
        </aside>
      </form>
    </main>
  );
}
