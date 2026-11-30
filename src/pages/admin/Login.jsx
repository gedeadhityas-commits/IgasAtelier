import { useState } from "react";
import { FiArrowRight, FiEye, FiEyeOff, FiLock } from "react-icons/fi";
import { Link, useLocation, useNavigate } from "react-router-dom";

const ADMIN_ACCESS_CODE =
  import.meta.env.VITE_ADMIN_CODE || "ATELIER2026";

export default function Login({ onLogin }) {
  const navigate = useNavigate();
  const location = useLocation();
  const [accessCode, setAccessCode] = useState("");
  const [showCode, setShowCode] = useState(false);
  const [error, setError] = useState("");

  const redirectTarget = location.state?.from || "/admin";

  function handleSubmit(event) {
    event.preventDefault();
    const trimmed = accessCode.trim();

    if (!trimmed) {
      setError("Masukkan kode akses admin terlebih dahulu.");
      return;
    }

    if (trimmed !== ADMIN_ACCESS_CODE) {
      setError("Kode akses tidak valid. Silakan periksa kembali.");
      return;
    }

    setError("");
    onLogin?.();
    navigate(redirectTarget, { replace: true });
  }

  return (
    <main id="main-content" className="admin-login-page">
      <section className="admin-login-card" aria-labelledby="admin-login-title">
        <div className="admin-login-card__head">
          <span className="admin-login-badge">
            <FiLock aria-hidden="true" />
            <span>IGAS ATELIER · ADMIN ACCESS</span>
          </span>
          <h1 id="admin-login-title">Masuk ke Dashboard</h1>
          <p>
            Otorisasi internal diperlukan untuk mengelola katalog jam tangan,
            stok, dan publikasi jurnal.
          </p>
        </div>

        <form className="admin-login-form" onSubmit={handleSubmit} noValidate>
          <div className="checkout-field">
            <label htmlFor="admin-access-code">Kode Akses Admin</label>
            <div className="admin-login-input-wrap">
              <input
                id="admin-access-code"
                type={showCode ? "text" : "password"}
                value={accessCode}
                onChange={(e) => {
                  setAccessCode(e.target.value);
                  if (error) setError("");
                }}
                placeholder="Masukkan kode akses..."
                autoComplete="current-password"
                aria-invalid={Boolean(error)}
              />
              <button
                type="button"
                className="admin-login-eye-btn"
                onClick={() => setShowCode((prev) => !prev)}
                aria-label={
                  showCode ? "Sembunyikan kode akses" : "Tampilkan kode akses"
                }
              >
                {showCode ? (
                  <FiEyeOff aria-hidden="true" />
                ) : (
                  <FiEye aria-hidden="true" />
                )}
              </button>
            </div>
          </div>

          {error && (
            <p className="admin-login-error" role="alert">
              {error}
            </p>
          )}

          <button type="submit" className="admin-login-submit">
            <span>Masuk ke Dashboard</span>
            <FiArrowRight aria-hidden="true" />
          </button>
        </form>

        <div className="admin-login-footer">
          <span className="admin-login-hint">
            Akses terbatas staf Galeri Senopati
          </span>
          <Link to="/" className="admin-login-back">
            ← Kembali ke Etalase
          </Link>
        </div>
      </section>
    </main>
  );
}
