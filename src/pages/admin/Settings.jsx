import { useState } from "react";

export default function Settings({ settings, onUpdateSettings }) {
  const [storeName, setStoreName] = useState(
    settings?.storeName || "Igas Atelier"
  );
  const [lowStockLimit, setLowStockLimit] = useState(
    String(settings?.lowStockLimit ?? 5)
  );
  const [conciergeEmail, setConciergeEmail] = useState(
    settings?.conciergeEmail || "concierge@igasatelier.id"
  );
  const [savedNotice, setSavedNotice] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    const parsedLimit = Math.max(1, Number(lowStockLimit) || 5);
    const nextSettings = {
      storeName: storeName.trim() || "Igas Atelier",
      lowStockLimit: parsedLimit,
      conciergeEmail: conciergeEmail.trim() || "concierge@igasatelier.id",
    };

    onUpdateSettings?.(nextSettings);
    setSavedNotice(
      `Pengaturan "${nextSettings.storeName}" & batas stok (${parsedLimit} unit) disimpan ke penyimpanan lokal.`
    );
  }

  return (
    <section className="admin-section" aria-labelledby="settings-heading">
      <div className="admin-page-head">
        <div>
          <h1 id="settings-heading">Pengaturan Admin</h1>
          <p>
            Perubahan disimpan di <code>localStorage</code> dan langsung
            memperbarui batas peringatan stok Dashboard &amp; Produk.
          </p>
        </div>
      </div>

      {savedNotice && (
        <div className="admin-notice" role="status">
          <span>{savedNotice}</span>
          <button type="button" onClick={() => setSavedNotice("")}>
            ✕
          </button>
        </div>
      )}

      <form className="checkout-panel admin-settings-form" onSubmit={handleSubmit}>
        <div className="checkout-field">
          <label htmlFor="setting-store-name">Nama Butik / Toko</label>
          <input
            id="setting-store-name"
            type="text"
            required
            value={storeName}
            onChange={(e) => setStoreName(e.target.value)}
          />
        </div>

        <div className="checkout-row-2col">
          <div className="checkout-field">
            <label htmlFor="setting-email">Email Concierge</label>
            <input
              id="setting-email"
              type="email"
              required
              value={conciergeEmail}
              onChange={(e) => setConciergeEmail(e.target.value)}
            />
          </div>

          <div className="checkout-field">
            <label htmlFor="setting-low-stock">
              Batas Peringatan Stok Menipis
            </label>
            <input
              id="setting-low-stock"
              type="number"
              min="1"
              max="50"
              required
              value={lowStockLimit}
              onChange={(e) => setLowStockLimit(e.target.value)}
            />
          </div>
        </div>

        <button type="submit" className="order-summary-cta">
          Simpan Pengaturan
        </button>
      </form>
    </section>
  );
}
