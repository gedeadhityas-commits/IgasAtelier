import { useState } from "react";

const FAQ_ITEMS = [
  {
    question: "Apakah seluruh jam tangan dilengkapi box, papers, dan garansi?",
    answer:
      "Ya, setiap unit disertai kotak orisinal, kartu garansi resmi pabrikan atau sertifikat keaslian Igas Atelier, serta garansi mesin 2 tahun.",
  },
  {
    question: "Bagaimana sistem pengemasan dan asuransi pengiriman?",
    answer:
      "Seluruh pengiriman jam tangan menggunakan pelindung keras kedap benturan, segel keamanan butik, dan perlindungan asuransi penuh hingga diterima di tangan Anda.",
  },
  {
    question: "Apakah jam tangan dapat dilihat langsung di galeri?",
    answer:
      "Anda dapat membuat janji temu private viewing di Galeri Senopati setiap Senin–Minggu pukul 10.00–20.00 WIB atau konsultasi stok melalui formulir di samping.",
  },
];

export default function ContactPage() {
  const [openFaqIndex, setOpenFaqIndex] = useState(0);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submittedSender, setSubmittedSender] = useState("");

  function handleToggleFaq(index) {
    setOpenFaqIndex((prev) => (prev === index ? null : index));
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;

    setSubmittedSender(name.trim());
    setName("");
    setEmail("");
    setMessage("");
  }

  return (
    <main className="catalog-container">
      <div className="catalog-head">
        <div className="catalog-head__left">
          <h1 className="catalog-heading">Kontak &amp; FAQ</h1>
          <p className="catalog-lead">
            Hubungi tim concierge Igas Atelier atau cek jawaban seputar
            keaslian unit, garansi mesin, dan pengiriman berasuransi.
          </p>
        </div>
      </div>

      <div className="contact-grid">
        {/* Kolom Kiri: Info Toko & Accordion FAQ */}
        <div className="contact-left-col">
          <section className="contact-info-card" aria-label="Informasi toko">
            <h2>Galeri &amp; Jam Operasional</h2>
            <dl className="contact-info-list">
              <div>
                <dt>Alamat Galeri</dt>
                <dd>Galeri Senopati No. 24, Jakarta Selatan 12190</dd>
              </div>
              <div>
                <dt>Jam Operasional</dt>
                <dd>Senin–Minggu, 10.00–20.00 WIB</dd>
              </div>
              <div>
                <dt>Email Concierge</dt>
                <dd>
                  <a href="mailto:concierge@igasatelier.id">
                    concierge@igasatelier.id
                  </a>
                </dd>
              </div>
            </dl>
          </section>

          <section className="faq-accordion" aria-label="Pertanyaan umum">
            <h2>Pertanyaan Umum</h2>
            <div className="faq-accordion__list">
              {FAQ_ITEMS.map((item, index) => {
                const isOpen = openFaqIndex === index;
                const panelId = `faq-panel-${index}`;

                return (
                  <div
                    key={item.question}
                    className={`faq-accordion__item ${isOpen ? "is-open" : ""}`}
                  >
                    <button
                      type="button"
                      className="faq-accordion__trigger"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => handleToggleFaq(index)}
                    >
                      <span>{item.question}</span>
                      <span className="faq-accordion__symbol" aria-hidden="true">
                        {isOpen ? "-" : "+"}
                      </span>
                    </button>

                    {isOpen && (
                      <div id={panelId} className="faq-accordion__panel">
                        <p>{item.answer}</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        </div>

        {/* Kolom Kanan: Form Kontak */}
        <section className="contact-form-card" aria-label="Formulir kontak">
          <h2>Kirim Pesan</h2>

          {submittedSender ? (
            <div className="contact-success" role="status">
              <div className="contact-success__icon" aria-hidden="true">
                <svg
                  viewBox="0 0 24 24"
                  width="24"
                  height="24"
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
              <strong>Pesan Anda telah diterima.</strong>
              <p>
                Terima kasih, {submittedSender}. Tim kami akan membalas melalui
                email pada jam operasional berikutnya.
              </p>
              <button
                type="button"
                className="drawer-secondary-btn"
                onClick={() => setSubmittedSender("")}
              >
                Kirim Pesan Lain
              </button>
            </div>
          ) : (
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="checkout-field">
                <label htmlFor="contact-name">Nama</label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Nama lengkap Anda"
                />
              </div>

              <div className="checkout-field">
                <label htmlFor="contact-email">Email</label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="nama@email.com"
                />
              </div>

              <div className="checkout-field">
                <label htmlFor="contact-message">Pesan</label>
                <textarea
                  id="contact-message"
                  rows="5"
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tulis pertanyaan atau kendala pesanan Anda..."
                />
              </div>

              <button type="submit" className="order-summary-cta">
                Kirim Pesan
              </button>
            </form>
          )}
        </section>
      </div>
    </main>
  );
}
