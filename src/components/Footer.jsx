import { Link } from "react-router-dom";
import { useCurrency } from "../context/CurrencyContext";
import { useLanguage } from "../context/LanguageContext";

export default function Footer({ cartCount = 0 }) {
  const { formatPrice, rate, cnyRate } = useCurrency();
  const { t } = useLanguage();

  return (
    <footer id="footer" className="site-footer">
      <div className="site-footer__inner">
        <div className="site-footer__grid">
          <div className="site-footer__about">
            <strong className="site-footer__brand">IGAS ATELIER</strong>
            <p className="site-footer__address">
              {t(
                "Galeri Senopati No. 24, Jakarta Selatan 12190",
                "雅加达南部 Senopati 画廊 24 号 12190",
                "Senopati Gallery No. 24, South Jakarta 12190"
              )}
            </p>
            <p className="site-footer__contact">
              <a href="mailto:concierge@igasatelier.id">
                concierge@igasatelier.id
              </a>
            </p>
          </div>

          <div className="site-footer__col">
            <h2>{t("Koleksi", "腕表系列", "Collections")}</h2>
            <ul>
              <li>
                <Link to="/catalog">
                  {t("Semua Jam Tangan", "全部腕表", "All Timepieces")}
                </Link>
              </li>
              <li>
                <Link to="/catalog?category=Automatic">
                  {t("Automatic", "自动机械", "Automatic")}
                </Link>
              </li>
              <li>
                <Link to="/catalog?category=Diver">
                  {t("Diver", "潜水腕表", "Diver")}
                </Link>
              </li>
              <li>
                <Link to="/journal">
                  {t("Jurnal Horologi", "腕表志", "Horology Journal")}
                </Link>
              </li>
              <li>
                <Link to="/cart">
                  {t(
                    `Keranjang (${cartCount})`,
                    `购物车 (${cartCount})`,
                    `Cart (${cartCount})`
                  )}
                </Link>
              </li>
              <li>
                <Link to="/admin">
                  {t("Dashboard Admin", "管理后台", "Admin Dashboard")}
                </Link>
              </li>
            </ul>
          </div>

          <div className="site-footer__col">
            <h2>{t("Layanan Butik", "精品店服务", "Boutique Services")}</h2>
            <ul>
              <li>
                <span>
                  {t(
                    "Senin–Sabtu, 10.00–19.00 WIB",
                    "周一至周六，10:00–19:00 WIB",
                    "Mon–Sat, 10:00–19:00 WIB"
                  )}
                </span>
              </li>
              <li>
                <span>
                  {t(
                    `Asuransi pengiriman gratis di atas ${formatPrice(50)}`,
                    `满 ${formatPrice(50)} 免保价运费`,
                    `Free insured shipping above ${formatPrice(50)}`
                  )}
                </span>
              </li>
              <li>
                <span>
                  {t(
                    `Kurs tetap: $1 = Rp ${rate.toLocaleString("id-ID")} · ¥${cnyRate}`,
                    `固定汇率：$1 = Rp ${rate.toLocaleString("id-ID")} · ¥${cnyRate}`,
                    `Fixed rate: $1 = Rp ${rate.toLocaleString("id-ID")} · ¥${cnyRate}`
                  )}
                </span>
              </li>
              <li>
                <Link to="/contact" className="site-footer__faq-inline">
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
                    <circle cx="12" cy="12" r="10" />
                    <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
                    <line x1="12" y1="17" x2="12.01" y2="17" />
                  </svg>
                  <span>{t("Kontak & FAQ", "联系与常见问答", "Contact & FAQ")}</span>
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="site-footer__bottom">
          <span>&copy; 2026 IGAS ATELIER</span>

          <div className="site-footer__bottom-right">
            <span>
              {t(
                "Pembayaran: Transfer Bank, QRIS, Kartu Debit & Kredit",
                "支付方式：银行转账、QRIS、借记卡与信用卡",
                "Payments: Bank Transfer, QRIS, Debit & Credit Card"
              )}
            </span>
            <Link
              to="/contact"
              className="site-footer__faq-pill"
              aria-label={t(
                "Buka halaman FAQ dan Bantuan",
                "打开常见问题与帮助页面",
                "Open FAQ & Help page"
              )}
            >
              <svg
                viewBox="0 0 24 24"
                width="16"
                height="16"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="10" />
                <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
                <line x1="12" y1="17" x2="12.01" y2="17" />
              </svg>
              <span>{t("FAQ", "常见问答", "FAQ")}</span>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
