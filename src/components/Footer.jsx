import { Link } from "react-router-dom";
import { useCurrency } from "../context/CurrencyContext";

export default function Footer({ cartCount = 0 }) {
  const { formatPrice, rate } = useCurrency();

  return (
    <footer id="footer" className="site-footer">
      <div className="site-footer__inner">
        <div className="site-footer__grid">
          <div className="site-footer__about">
            <strong className="site-footer__brand">IGAS ATELIER</strong>
            <p className="site-footer__address">
              Galeri Senopati No. 24, Jakarta Selatan 12190
            </p>
            <p className="site-footer__contact">
              <a href="mailto:concierge@igasatelier.id">
                concierge@igasatelier.id
              </a>
            </p>
          </div>

          <div className="site-footer__col">
            <h2>Koleksi</h2>
            <ul>
              <li>
                <Link to="/catalog">Semua Jam Tangan</Link>
              </li>
              <li>
                <Link to="/catalog?category=Automatic">Automatic</Link>
              </li>
              <li>
                <Link to="/catalog?category=Diver">Diver</Link>
              </li>
              <li>
                <Link to="/journal">Jurnal Horologi</Link>
              </li>
              <li>
                <Link to="/cart">Keranjang ({cartCount})</Link>
              </li>
              <li>
                <Link to="/admin">Dashboard Admin</Link>
              </li>
            </ul>
          </div>

          <div className="site-footer__col">
            <h2>Layanan Butik</h2>
            <ul>
              <li>
                <span>Senin–Sabtu, 10.00–19.00 WIB</span>
              </li>
              <li>
                <span>Asuransi pengiriman gratis di atas {formatPrice(50)}</span>
              </li>
              <li>
                <span>
                  Kurs tetap: $1 = Rp {rate.toLocaleString("id-ID")}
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
                  <span>Kontak &amp; FAQ</span>
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="site-footer__bottom">
          <span>&copy; 2026 IGAS ATELIER</span>

          <div className="site-footer__bottom-right">
            <span>
              Pembayaran: Transfer Bank, QRIS, Kartu Debit &amp; Kredit
            </span>
            <Link
              to="/contact"
              className="site-footer__faq-pill"
              aria-label="Buka halaman FAQ dan Bantuan"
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
              <span>FAQ</span>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
