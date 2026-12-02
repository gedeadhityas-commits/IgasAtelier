import { useState } from "react";
import { useLanguage } from "../context/LanguageContext";

export default function ContactPage() {
  const { t } = useLanguage();
  const [openFaqIndex, setOpenFaqIndex] = useState(0);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submittedSender, setSubmittedSender] = useState("");

  const faqItems = [
    {
      question: t(
        "Apakah seluruh jam tangan dilengkapi box, papers, dan garansi?",
        "所有腕表是否均附带原装表盒、保修卡及保修服务？",
        "Do all watches include original box, papers, and warranty?"
      ),
      answer: t(
        "Ya, setiap unit disertai kotak orisinal, kartu garansi resmi pabrikan atau sertifikat keaslian Igas Atelier, serta garansi mesin 2 tahun.",
        "是的，每一枚腕表均配备原装表盒、品牌官方保修卡或 Igas Atelier 真品鉴定证书，以及 2 年机芯质保。",
        "Yes, every watch includes its original box, official manufacturer warranty card or Igas Atelier certificate of authenticity, plus a 2-year movement warranty."
      ),
    },
    {
      question: t(
        "Bagaimana sistem pengemasan dan asuransi pengiriman?",
        "配送包装与运输保险如何保障？",
        "How are watches packaged and insured during shipping?"
      ),
      answer: t(
        "Seluruh pengiriman jam tangan menggunakan pelindung keras kedap benturan, segel keamanan butik, dan perlindungan asuransi penuh hingga diterima di tangan Anda.",
        "所有腕表寄送均采用抗震硬壳保护箱、精品店防拆封条，并提供全程全额运输保险直至签收。",
        "All watch shipments use impact-resistant hard cases, boutique security seals, and full transit insurance coverage until delivery."
      ),
    },
    {
      question: t(
        "Apakah jam tangan dapat dilihat langsung di galeri?",
        "可以前往线下画廊预约实物鉴赏吗？",
        "Can I inspect a watch in person at the gallery?"
      ),
      answer: t(
        "Anda dapat membuat janji temu private viewing di Galeri Senopati setiap Senin–Minggu pukul 10.00–20.00 WIB atau konsultasi stok melalui formulir di samping.",
        "您可以预约每天 10:00–20:00 WIB 前往 Senopati 画廊进行私密鉴赏，或通过右侧表单向顾问确认现货状态。",
        "You can book a private viewing at Galeri Senopati Monday–Sunday from 10:00 to 20:00 WIB, or check stock via the inquiry form alongside."
      ),
    },
  ];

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
          <h1 className="catalog-heading">{t("Kontak & FAQ", "联系我们与常见问答", "Contact & FAQ")}</h1>
          <p className="catalog-lead">
            {t(
              "Hubungi tim concierge Igas Atelier atau cek jawaban seputar keaslian unit, garansi mesin, dan pengiriman berasuransi.",
              "欢迎联系 Igas Atelier 礼宾顾问，或查阅有关真品保障、机芯保修与保价配送的常见问题。",
              "Reach our Igas Atelier concierge team or check answers regarding authenticity, movement warranty, and insured delivery."
            )}
          </p>
        </div>
      </div>

      <div className="contact-grid">
        <div className="contact-left-col">
          <section
            className="contact-info-card"
            aria-label={t("Informasi toko", "精品店信息", "Store information")}
          >
            <h2>{t("Galeri & Jam Operasional", "画廊地址与营业时间", "Gallery & Opening Hours")}</h2>
            <dl className="contact-info-list">
              <div>
                <dt>{t("Alamat Galeri", "画廊地址", "Gallery Address")}</dt>
                <dd>
                  {t(
                    "Galeri Senopati No. 24, Jakarta Selatan 12190",
                    "雅加达南部 Senopati 画廊 24 号 12190",
                    "Galeri Senopati No. 24, South Jakarta 12190"
                  )}
                </dd>
              </div>
              <div>
                <dt>{t("Jam Operasional", "营业时间", "Opening Hours")}</dt>
                <dd>
                  {t(
                    "Senin–Minggu, 10.00–20.00 WIB",
                    "周一至周日，10:00–20:00 WIB",
                    "Monday–Sunday, 10:00–20:00 WIB"
                  )}
                </dd>
              </div>
              <div>
                <dt>{t("Email Concierge", "礼宾邮箱", "Concierge Email")}</dt>
                <dd>
                  <a href="mailto:concierge@igasatelier.id">
                    concierge@igasatelier.id
                  </a>
                </dd>
              </div>
            </dl>
          </section>

          <section
            className="faq-accordion"
            aria-label={t("Pertanyaan umum", "常见问题", "Frequently asked questions")}
          >
            <h2>{t("Pertanyaan Umum", "常见问题", "Frequently Asked Questions")}</h2>
            <div className="faq-accordion__list">
              {faqItems.map((item, index) => {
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

        <section
          className="contact-form-card"
          aria-label={t("Formulir kontak", "在线咨询表单", "Contact form")}
        >
          <h2>{t("Kirim Pesan", "发送咨询消息", "Send a Message")}</h2>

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
              <strong>
                {t(
                  "Pesan Anda telah diterima.",
                  "我们已收到您的留言。",
                  "Your message has been received."
                )}
              </strong>
              <p>
                {t(
                  `Terima kasih, ${submittedSender}. Tim kami akan membalas melalui email pada jam operasional berikutnya.`,
                  `感谢您，${submittedSender}。我们的顾问将在下一个营业时段通过电子邮件回复您。`,
                  `Thank you, ${submittedSender}. Our team will reply via email during our next operating hours.`
                )}
              </p>
              <button
                type="button"
                className="drawer-secondary-btn"
                onClick={() => setSubmittedSender("")}
              >
                {t("Kirim Pesan Lain", "发送其他咨询", "Send Another Message")}
              </button>
            </div>
          ) : (
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="checkout-field">
                <label htmlFor="contact-name">{t("Nama", "姓名", "Name")}</label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={t("Nama lengkap Anda", "请输入您的姓名", "Your full name")}
                />
              </div>

              <div className="checkout-field">
                <label htmlFor="contact-email">{t("Email", "电子邮箱", "Email")}</label>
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
                <label htmlFor="contact-message">{t("Pesan", "咨询内容", "Message")}</label>
                <textarea
                  id="contact-message"
                  rows="5"
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={t(
                    "Tulis pertanyaan atau kendala pesanan Anda...",
                    "请描述您想咨询的表款或订单问题...",
                    "Write your inquiry or order question..."
                  )}
                />
              </div>

              <button type="submit" className="order-summary-cta">
                {t("Kirim Pesan", "提交发送", "Send Message")}
              </button>
            </form>
          )}
        </section>
      </div>
    </main>
  );
}
