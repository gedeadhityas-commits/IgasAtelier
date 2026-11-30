import { useMemo, useState } from "react";
import { FiExternalLink, FiPlus, FiRotateCcw } from "react-icons/fi";
import { Link } from "react-router-dom";

const ARTICLE_COVERS = [
  {
    label: "Jangka Sorong & Ergonomi 39mm",
    url: "/images/articles/ergonomy-caliper-3d.jpg",
  },
  {
    label: "Makro Kaliber Mekanis",
    url: "/images/articles/calibre-movement-3d.jpg",
  },
  {
    label: "Crown Gasket Diver 200M",
    url: "/images/articles/diver-crown-gasket-3d.jpg",
  },
  {
    label: "Kristal Safir Box-Form",
    url: "/images/articles/sapphire-crystal-3d.jpg",
  },
];

const INITIAL_ARTICLE_FORM = {
  title: "",
  category: "Catatan Meja Servis",
  author: "Arif Rahman",
  authorRole: "Kepala Teknisi Horologi, Galeri Senopati",
  readTime: "4 menit baca",
  coverImage: ARTICLE_COVERS[0].url,
  subtitle: "",
  body: "",
};

function slugifyTitle(text) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .slice(0, 60);
}

export default function Articles({
  articles = [],
  onAddArticle,
  onDeleteArticle,
  onResetArticles,
}) {
  const [searchQuery, setSearchQuery] = useState("");
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [form, setForm] = useState(INITIAL_ARTICLE_FORM);
  const [confirmDeleteSlug, setConfirmDeleteSlug] = useState(null);
  const [notice, setNotice] = useState("");

  const filteredArticles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return articles;
    return articles.filter((item) =>
      `${item.title} ${item.category} ${item.author}`.toLowerCase().includes(q)
    );
  }, [articles, searchQuery]);

  function handleCreateSubmit(event) {
    event.preventDefault();
    if (!form.title.trim() || !form.body.trim()) return;

    const baseSlug = slugifyTitle(form.title) || "catatan-horologi";
    const uniqueSlug = articles.some((a) => a.slug === baseSlug)
      ? `${baseSlug}-${Date.now().toString().slice(-3)}`
      : baseSlug;

    const paragraphs = form.body
      .split(/\n\s*\n/)
      .map((p) => p.trim())
      .filter(Boolean);

    onAddArticle?.({
      slug: uniqueSlug,
      category: form.category.trim() || "Catatan Meja Servis",
      title: form.title.trim(),
      subtitle:
        form.subtitle.trim() ||
        "Catatan teknis terbaru dari meja kurasi dan servis Igas Atelier.",
      author: form.author.trim() || "Tim Kurator Igas Atelier",
      authorRole: form.authorRole.trim() || "Galeri Senopati, Jakarta Selatan",
      date: "30 November 2026",
      readTime: form.readTime.trim() || "4 menit baca",
      coverImage: form.coverImage,
      imageAlt: form.title.trim(),
      imageCaption: `Ilustrasi teknis — ${form.title.trim()}`,
      relatedSkus: ["IC-SUB-126", "IC-SPD-310"],
      keySpecs: [
        { label: "Topik", value: form.category.trim() || "Horologi" },
        { label: "Penulis", value: form.author.trim() || "Arif Rahman" },
        { label: "Estimasi Baca", value: form.readTime.trim() || "4 menit" },
      ],
      excerpt: paragraphs[0]?.slice(0, 175) || form.subtitle.trim(),
      sections: paragraphs.map((p, index) => ({
        heading: index === 0 ? "Ringkasan Teknis" : `Catatan Bagian ${index + 1}`,
        body: p,
      })),
    });

    setNotice(`Artikel "${form.title.trim()}" diterbitkan ke Jurnal Horologi.`);
    setForm(INITIAL_ARTICLE_FORM);
    setShowCreateForm(false);
  }

  return (
    <section className="admin-section" aria-labelledby="articles-heading">
      <div className="admin-page-head">
        <div>
          <h1 id="articles-heading">Manajemen Artikel ({articles.length})</h1>
          <p>
            Kelola catatan horologi yang tampil di halaman Beranda &amp; Jurnal
            (/journal).
          </p>
        </div>

        <div className="admin-head-actions">
          <button
            type="button"
            className="drawer-secondary-btn"
            onClick={() => {
              onResetArticles?.();
              setNotice("Daftar artikel dikembalikan ke 4 catatan awal.");
            }}
          >
            <FiRotateCcw aria-hidden="true" />
            <span>Reset Artikel</span>
          </button>
          <button
            type="button"
            className="hero-btn-primary admin-icon-btn"
            onClick={() => setShowCreateForm((prev) => !prev)}
          >
            <FiPlus aria-hidden="true" />
            <span>{showCreateForm ? "Tutup Form" : "Tulis Artikel"}</span>
          </button>
        </div>
      </div>

      {notice && (
        <div className="admin-notice" role="status">
          <span>{notice}</span>
          <button type="button" onClick={() => setNotice("")}>
            ✕
          </button>
        </div>
      )}

      {showCreateForm && (
        <form
          className="checkout-panel admin-create-form"
          onSubmit={handleCreateSubmit}
        >
          <h2>Tulis Artikel Jurnal Baru</h2>

          <div className="checkout-row-2col">
            <div className="checkout-field">
              <label htmlFor="article-title">Judul Artikel</label>
              <input
                id="article-title"
                type="text"
                required
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                placeholder="Contoh: Mengenal Regulasi Akurasi COSC vs Metas"
              />
            </div>

            <div className="checkout-field">
              <label htmlFor="article-category">Kategori</label>
              <select
                id="article-category"
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
              >
                <option value="Catatan Meja Servis">Catatan Meja Servis</option>
                <option value="Ergonomi & Desain">Ergonomi &amp; Desain</option>
                <option value="Panduan Perawatan">Panduan Perawatan</option>
                <option value="Material & Optik">Material &amp; Optik</option>
              </select>
            </div>
          </div>

          <div className="checkout-row-3col">
            <div className="checkout-field">
              <label htmlFor="article-author">Penulis</label>
              <input
                id="article-author"
                type="text"
                value={form.author}
                onChange={(e) => setForm({ ...form, author: e.target.value })}
              />
            </div>

            <div className="checkout-field">
              <label htmlFor="article-readtime">Waktu Baca</label>
              <input
                id="article-readtime"
                type="text"
                value={form.readTime}
                onChange={(e) =>
                  setForm({ ...form, readTime: e.target.value })
                }
              />
            </div>

            <div className="checkout-field">
              <label htmlFor="article-cover">Foto Studio 3D</label>
              <select
                id="article-cover"
                value={form.coverImage}
                onChange={(e) =>
                  setForm({ ...form, coverImage: e.target.value })
                }
              >
                {ARTICLE_COVERS.map((opt) => (
                  <option key={opt.url} value={opt.url}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="checkout-field">
            <label htmlFor="article-subtitle">Subjudul Singkat</label>
            <input
              id="article-subtitle"
              type="text"
              value={form.subtitle}
              onChange={(e) => setForm({ ...form, subtitle: e.target.value })}
              placeholder="Ringkasan satu kalimat di bawah judul..."
            />
          </div>

          <div className="checkout-field">
            <label htmlFor="article-body">Isi Artikel</label>
            <textarea
              id="article-body"
              rows="5"
              required
              value={form.body}
              onChange={(e) => setForm({ ...form, body: e.target.value })}
              placeholder="Tulis isi artikel teknis (pisahkan paragraf dengan baris kosong)..."
            />
          </div>

          <div className="admin-form-actions">
            <button type="submit" className="hero-btn-primary">
              Terbitkan ke Jurnal
            </button>
          </div>
        </form>
      )}

      <div className="admin-toolbar">
        <div className="admin-search-wrap">
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari judul artikel, kategori, atau penulis..."
            aria-label="Cari artikel"
          />
        </div>
      </div>

      <div className="admin-table-panel">
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Artikel</th>
                <th>Kategori</th>
                <th>Penulis</th>
                <th>Tanggal</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {filteredArticles.map((article) => (
                <tr key={article.slug}>
                  <td>
                    <div className="admin-product-cell">
                      {article.coverImage && (
                        <img src={article.coverImage} alt="" />
                      )}
                      <div>
                        <strong>{article.title}</strong>
                        <span>{article.readTime}</span>
                      </div>
                    </div>
                  </td>
                  <td>{article.category}</td>
                  <td>{article.author}</td>
                  <td>{article.date}</td>
                  <td>
                    <div className="admin-row-actions">
                      <Link
                        to={`/journal/${article.slug}`}
                        className="admin-btn-ghost admin-link-btn"
                      >
                        <FiExternalLink aria-hidden="true" /> Baca
                      </Link>
                      {confirmDeleteSlug === article.slug ? (
                        <>
                          <button
                            type="button"
                            className="admin-btn-danger"
                            onClick={() => {
                              onDeleteArticle?.(article.slug);
                              setConfirmDeleteSlug(null);
                              setNotice(`Artikel "${article.title}" dihapus.`);
                            }}
                          >
                            Yakin
                          </button>
                          <button
                            type="button"
                            className="admin-btn-ghost"
                            onClick={() => setConfirmDeleteSlug(null)}
                          >
                            Batal
                          </button>
                        </>
                      ) : (
                        <button
                          type="button"
                          className="admin-btn-danger"
                          disabled={articles.length <= 1}
                          title={
                            articles.length <= 1
                              ? "Sisakan minimal 1 artikel"
                              : "Hapus artikel"
                          }
                          onClick={() => setConfirmDeleteSlug(article.slug)}
                        >
                          Hapus
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
