import { useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useCurrency } from "../context/CurrencyContext";
import { useLanguage } from "../context/LanguageContext";
import { localizeCategory } from "../data/translations";

function parseNumber(val) {
  const m = String(val || "").match(/[\d.]+/);
  return m ? Number(m[0]) : 0;
}

function getMovementType(movement = "", t) {
  const lower = movement.toLowerCase();
  if (lower.includes("manual")) {
    return t("Mekanis Putar Manual", "手动上链机械", "Manual Mechanical");
  }
  if (lower.includes("solar") || lower.includes("eco-drive")) {
    return t("Tenaga Surya (Solar)", "太阳能驱动", "Solar Powered");
  }
  if (lower.includes("quartz")) {
    return t("Quartz Presisi", "高精石英", "Precision Quartz");
  }
  return t("Mekanis Otomatis", "自动上链机械", "Automatic Mechanical");
}

function getWaterActivity(wr = "", t) {
  const meters = parseNumber(wr);
  if (meters >= 300) {
    return t("Selam Profesional (300m)", "专业深潜级 (300米)", "Pro Saturation Diving (300m)");
  }
  if (meters >= 200) {
    return t("Selam Rekreasi / Snorkeling", "娱乐潜水 / 浮潜", "Recreational Diving / Snorkel");
  }
  if (meters >= 100) {
    return t("Renang & Aktivitas Air", "游泳与水上活动", "Swimming & Surface Water");
  }
  return t("Tahan Percikan Harian", "日常防泼溅", "Everyday Splash Resistant");
}

function getWristFitLabel(caseSize, wristCm, t) {
  const mm = parseNumber(caseSize) || 40;
  const pct = Math.round((mm / (wristCm * 3.25)) * 100);
  if (pct < 70) {
    return `${pct}% · ${t("Ramping", "纤细", "Sleek")}`;
  }
  if (pct <= 85) {
    return `${pct}% · ${t("Ideal", "黄金贴合", "Ideal")}`;
  }
  return `${pct}% · ${t("Bold", "大气风格", "Bold")}`;
}

export default function ComparePage({
  products = [],
  compareWatches = [],
  onSelectSlotWatch,
  onRemoveWatch,
  onClearAll,
  onAddToCart,
}) {
  const { formatPrice } = useCurrency();
  const { lang, t } = useLanguage();
  const [activeTab, setActiveTab] = useState("overview");
  const [onlyDifferences, setOnlyDifferences] = useState(false);
  const tabRefs = useRef([]);

  const tabs = useMemo(
    () => [
      {
        id: "overview",
        label: t("Semua Spesifikasi", "综合规格总览", "All Specifications"),
      },
      {
        id: "case",
        label: t("Casing & Ukuran Pergelangan", "表壳与腕围贴合", "Case & Wrist Fit"),
      },
      {
        id: "movement",
        label: t("Kaliber & Ketahanan Air", "机芯与防水性能", "Movement & Performance"),
      },
      {
        id: "pricing",
        label: t("Harga, Cicilan & Garansi", "价格、分期与保修", "Pricing, Installment & Warranty"),
      },
    ],
    [t]
  );

  const slots = useMemo(() => {
    const arr = [...compareWatches.slice(0, 3)];
    while (arr.length < 3) arr.push(null);
    return arr;
  }, [compareWatches]);

  const compareIdsSet = useMemo(
    () => new Set(compareWatches.map((w) => w.id)),
    [compareWatches]
  );

  const handleTabKeyDown = (event, index) => {
    let nextIndex = null;
    if (event.key === "ArrowRight") {
      nextIndex = (index + 1) % tabs.length;
    } else if (event.key === "ArrowLeft") {
      nextIndex = (index - 1 + tabs.length) % tabs.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = tabs.length - 1;
    }
    if (nextIndex !== null) {
      event.preventDefault();
      setActiveTab(tabs[nextIndex].id);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  const tabRows = useMemo(() => {
    if (compareWatches.length === 0) return {};

    const minPrice = Math.min(...compareWatches.map((w) => Number(w.price) || 0));
    const maxRating = Math.max(...compareWatches.map((w) => Number(w.rating) || 0));
    const maxWr = Math.max(...compareWatches.map((w) => parseNumber(w.waterResistance)));

    const buildRowsFor = (defs) =>
      defs.map((def) => {
        const values = compareWatches.map((w) => def.getValue(w));
        const allSame =
          values.length > 1 && values.every((v) => v.raw === values[0].raw);
        return { ...def, values, allSame };
      });

    const rowDefs = {
      category: {
        key: "category",
        label: t("Kategori", "表款分类", "Category"),
        getValue: (w) => {
          const text = localizeCategory(w.category, lang);
          return { text, raw: w.category, best: false };
        },
      },
      sku: {
        key: "sku",
        label: t("Referensi / SKU", "型号 / SKU", "Reference / SKU"),
        getValue: (w) => ({ text: w.sku || "-", raw: w.sku || "-", best: false }),
      },
      caseSize: {
        key: "caseSize",
        label: t("Diameter Casing", "表壳直径", "Case Diameter"),
        getValue: (w) => ({
          text: w.caseSize || "-",
          raw: w.caseSize || "-",
          best: false,
        }),
      },
      wrist155: {
        key: "wrist155",
        label: t("Fit di Pergelangan 15.5 cm", "15.5 cm 腕围适配", "15.5 cm Wrist Fit"),
        getValue: (w) => {
          const txt = getWristFitLabel(w.caseSize, 15.5, t);
          return { text: txt, raw: txt, best: false };
        },
      },
      wrist170: {
        key: "wrist170",
        label: t("Fit di Pergelangan 17.0 cm", "17.0 cm 腕围适配", "17.0 cm Wrist Fit"),
        getValue: (w) => {
          const txt = getWristFitLabel(w.caseSize, 17, t);
          return { text: txt, raw: txt, best: false };
        },
      },
      crystal: {
        key: "crystal",
        label: t("Material Kristal", "表镜材质", "Crystal Material"),
        getValue: (w) => ({
          text: w.crystal || "-",
          raw: w.crystal || "-",
          best: false,
        }),
      },
      movement: {
        key: "movement",
        label: t("Mesin / Kaliber", "机芯型号", "Calibre / Movement"),
        getValue: (w) => ({
          text: w.movement || "-",
          raw: w.movement || "-",
          best: false,
        }),
      },
      powerType: {
        key: "powerType",
        label: t("Jenis Penggerak", "动力类型", "Power Source"),
        getValue: (w) => {
          const txt = getMovementType(w.movement, t);
          return { text: txt, raw: txt, best: false };
        },
      },
      waterResistance: {
        key: "waterResistance",
        label: t("Ketahanan Air", "防水深度", "Water Resistance"),
        getValue: (w) => ({
          text: w.waterResistance || "-",
          raw: w.waterResistance || "-",
          best:
            compareWatches.length > 1 &&
            maxWr > 0 &&
            parseNumber(w.waterResistance) === maxWr,
        }),
      },
      waterActivity: {
        key: "waterActivity",
        label: t("Saran Aktivitas Air", "适用涉水场景", "Water Usage Level"),
        getValue: (w) => {
          const txt = getWaterActivity(w.waterResistance, t);
          return { text: txt, raw: txt, best: false };
        },
      },
      rating: {
        key: "rating",
        label: t("Rating Kolektor", "藏家评分", "Collector Rating"),
        getValue: (w) => ({
          text: `★ ${Number(w.rating).toFixed(1)} / 5.0`,
          raw: Number(w.rating).toFixed(1),
          best: compareWatches.length > 1 && Number(w.rating) === maxRating,
        }),
      },
      price: {
        key: "price",
        label: t("Harga Saat Ini", "当前售价", "Current Price"),
        getValue: (w) => ({
          text: formatPrice(w.price),
          raw: Number(w.price),
          best: compareWatches.length > 1 && Number(w.price) === minPrice,
        }),
      },
      discount: {
        key: "discount",
        label: t("Diskon Aktif", "限时优惠", "Active Discount"),
        getValue: (w) => {
          const pct = Math.round(Number(w.discountPercentage) || 0);
          const txt = pct > 0 ? `-${pct}%` : t("Harga Normal", "无折扣", "Standard Price");
          return { text: txt, raw: pct, best: false };
        },
      },
      installment6: {
        key: "installment6",
        label: t("Cicilan 0% (6 Bulan)", "6期免息参考", "0% Installment (6 Months)"),
        getValue: (w) => ({
          text: `${formatPrice(w.price / 6)} / ${t("bln", "月", "mo")}`,
          raw: Number(w.price),
          best: false,
        }),
      },
      stock: {
        key: "stock",
        label: t("Ketersediaan Stok", "库存状态", "Stock Status"),
        getValue: (w) => ({
          text:
            w.stock === 0
              ? t("Habis", "售罄", "Out of Stock")
              : `${w.stock} ${t("unit tersedia", "枚现货", "in stock")}`,
          raw: w.stock,
          best: false,
        }),
      },
      warranty: {
        key: "warranty",
        label: t("Garansi Butik", "精品店保修", "Boutique Warranty"),
        getValue: () => {
          const txt = t("2 Tahun Mesin Resmi", "2 年官方机芯保修", "2-Year Official Movement");
          return { text: txt, raw: txt, best: false };
        },
      },
    };

    return {
      overview: buildRowsFor([
        rowDefs.category,
        rowDefs.price,
        rowDefs.caseSize,
        rowDefs.movement,
        rowDefs.waterResistance,
        rowDefs.crystal,
        rowDefs.rating,
        rowDefs.stock,
      ]),
      case: buildRowsFor([
        rowDefs.caseSize,
        rowDefs.wrist155,
        rowDefs.wrist170,
        rowDefs.crystal,
        rowDefs.category,
        rowDefs.sku,
      ]),
      movement: buildRowsFor([
        rowDefs.movement,
        rowDefs.powerType,
        rowDefs.waterResistance,
        rowDefs.waterActivity,
        rowDefs.rating,
        rowDefs.sku,
      ]),
      pricing: buildRowsFor([
        rowDefs.price,
        rowDefs.discount,
        rowDefs.installment6,
        rowDefs.stock,
        rowDefs.warranty,
      ]),
    };
  }, [compareWatches, formatPrice, lang, t]);

  return (
    <main id="main-content" className="catalog-container">
      <div className="detail-breadcrumb">
        <Link to="/catalog" className="detail-back-link">
          {t("← Kembali ke Katalog", "← 返回表款目录", "← Back to Catalog")}
        </Link>
      </div>

      <section
        className="compare-page-section"
        aria-labelledby="compare-page-heading"
      >
        <div className="catalog-head">
          <div className="catalog-head__left">
            <h1 id="compare-page-heading" className="catalog-heading">
              {t(
                "Bandingkan Spesifikasi Jam Tangan",
                "腕表参数专项对比",
                "Compare Watch Specifications"
              )}
            </h1>
            <p className="catalog-lead">
              {t(
                "Pilih hingga 3 referensi jam tangan lalu telusuri tab di bawah untuk membandingkan ukuran casing, kaliber mesin, ketahanan air, hingga cicilan.",
                "最多可同时对比 3 枚腕表，切换下方分类标签即可细致比较表壳尺寸、机芯性能与价格分期。",
                "Select up to 3 watches and switch between the specification tabs below to compare case ergonomics, movements, water resistance, and pricing."
              )}
            </p>
          </div>

          {compareWatches.length > 0 && (
            <div className="catalog-head__summary">
              <button
                type="button"
                className="drawer-secondary-btn"
                onClick={onClearAll}
              >
                {t("Kosongkan Semua", "清空对比栏", "Clear All")}
              </button>
            </div>
          )}
        </div>

        {/* 3 Visual Selection Slots */}
        <div className="compare-slots-grid">
          {slots.map((watch, slotIndex) =>
            watch ? (
              <article key={watch.id} className="compare-slot-card">
                <button
                  type="button"
                  className="compare-slot-card__remove"
                  onClick={() => onRemoveWatch?.(watch.id)}
                  aria-label={t(
                    `Hapus ${watch.title} dari perbandingan`,
                    `将 ${watch.title} 移出对比`,
                    `Remove ${watch.title} from compare`
                  )}
                >
                  ×
                </button>
                <Link
                  to={`/product/${watch.id}`}
                  className="compare-slot-card__media"
                >
                  <img src={watch.thumbnail} alt={watch.title} />
                </Link>
                <span className="compare-slot-card__brand">{watch.brand}</span>
                <h2>
                  <Link to={`/product/${watch.id}`}>{watch.title}</Link>
                </h2>
                <strong className="compare-slot-card__price">
                  {formatPrice(watch.price)}
                </strong>

                <div className="compare-slot-card__actions">
                  <button
                    type="button"
                    className="product-card__btn"
                    disabled={watch.stock === 0}
                    onClick={() => onAddToCart?.(watch)}
                  >
                    {watch.stock === 0
                      ? t("Stok Habis", "售罄", "Out of Stock")
                      : t("+ Keranjang", "+ 加购", "+ Add to Cart")}
                  </button>
                </div>

                <label className="compare-slot-swap">
                  <span className="sr-only">
                    {t(
                      `Ganti unit pada slot ${slotIndex + 1}`,
                      `更换槽位 ${slotIndex + 1} 表款`,
                      `Swap watch in slot ${slotIndex + 1}`
                    )}
                  </span>
                  <select
                    value={watch.id}
                    onChange={(e) =>
                      onSelectSlotWatch?.(Number(e.target.value), watch.id)
                    }
                  >
                    {products.map((p) => (
                      <option
                        key={p.id}
                        value={p.id}
                        disabled={
                          p.id !== watch.id && compareIdsSet.has(p.id)
                        }
                      >
                        {p.brand} — {p.title}
                      </option>
                    ))}
                  </select>
                </label>
              </article>
            ) : (
              <div key={`empty-${slotIndex}`} className="compare-slot-empty">
                <span className="compare-slot-empty__badge">
                  {t(
                    `Slot ${slotIndex + 1} Kosong`,
                    `对比槽位 ${slotIndex + 1}`,
                    `Slot ${slotIndex + 1} Open`
                  )}
                </span>
                <p>
                  {t(
                    "Tambahkan jam tangan untuk dibandingkan",
                    "选择一枚腕表加入此位置",
                    "Add a timepiece to compare"
                  )}
                </p>
                <label className="compare-slot-swap">
                  <span className="sr-only">
                    {t(
                      `Pilih jam untuk slot ${slotIndex + 1}`,
                      `为槽位 ${slotIndex + 1} 选择腕表`,
                      `Choose watch for slot ${slotIndex + 1}`
                    )}
                  </span>
                  <select
                    value=""
                    onChange={(e) => {
                      if (e.target.value) {
                        onSelectSlotWatch?.(Number(e.target.value));
                      }
                    }}
                  >
                    <option value="">
                      {t("+ Pilih model jam...", "+ 选择腕表...", "+ Select a watch...")}
                    </option>
                    {products.map((p) => (
                      <option
                        key={p.id}
                        value={p.id}
                        disabled={compareIdsSet.has(p.id)}
                      >
                        {p.brand} — {p.title}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
            )
          )}
        </div>

        {/* Specific Comparison Tabs */}
        {compareWatches.length === 0 ? (
          <div className="state-box">
            <h2>
              {t(
                "Belum ada jam tangan yang dipilih",
                "尚未选择要对比的腕表",
                "No watches selected yet"
              )}
            </h2>
            <p>
              {t(
                "Pilih jam menggunakan dropdown di atas atau klik tombol ⇄ pada kartu jam di Katalog.",
                "您可通过上方下拉列表直接选表，或在目录中点击腕表卡片上的 ⇄ 按钮。",
                "Pick watches from the selectors above or tap the ⇄ button on any card in our Catalog."
              )}
            </p>
            <Link to="/catalog" className="state-box__btn">
              {t("Jelajahi Katalog", "浏览表款目录", "Browse Catalog")}
            </Link>
          </div>
        ) : (
          <div className="compare-tabs-shell">
            <div className="compare-tabs-toolbar">
              <div
                role="tablist"
                aria-label={t(
                  "Kategori spesifikasi perbandingan",
                  "规格对比分类标签",
                  "Comparison specification categories"
                )}
                className="compare-tablist"
              >
                {tabs.map((tab, index) => {
                  const isSelected = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      ref={(el) => {
                        tabRefs.current[index] = el;
                      }}
                      id={`compare-tab-${tab.id}`}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      tabIndex={isSelected ? 0 : -1}
                      onClick={() => setActiveTab(tab.id)}
                      onKeyDown={(e) => handleTabKeyDown(e, index)}
                      className="compare-tab-btn"
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              {compareWatches.length >= 2 && (
                <label className="stock-toggle compare-diff-toggle">
                  <input
                    type="checkbox"
                    checked={onlyDifferences}
                    onChange={(e) => setOnlyDifferences(e.target.checked)}
                  />
                  <span>
                    {t(
                      "Hanya tampilkan perbedaan",
                      "仅显示差异项",
                      "Show differences only"
                    )}
                  </span>
                </label>
              )}
            </div>

            {tabs.map((tab) => {
              const isSelected = activeTab === tab.id;
              const rows = (tabRows[tab.id] || []).filter(
                (r) => !onlyDifferences || !r.allSame
              );

              return (
                <div
                  key={tab.id}
                  role="tabpanel"
                  aria-labelledby={`compare-tab-${tab.id}`}
                  hidden={!isSelected}
                  tabIndex={isSelected ? 0 : undefined}
                >
                  <div className="compare-matrix-card">
                    <div
                      role="region"
                      aria-labelledby={`compare-tab-${tab.id}`}
                      className="compare-matrix-scroll"
                    >
                      {rows.length === 0 ? (
                        <p className="compare-matrix-empty">
                          {t(
                            "Semua parameter pada tab ini bernilai sama di antara jam yang dipilih.",
                            "所选腕表在此分类下的全部参数完全一致。",
                            "All specifications in this tab match across the selected watches."
                          )}
                        </p>
                      ) : (
                        <table className="compare-matrix-table">
                          <thead>
                            <tr>
                              <th scope="col">
                                {t("Parameter", "参数项", "Specification")}
                              </th>
                              {compareWatches.map((w) => (
                                <th key={w.id} scope="col">
                                  <span className="compare-matrix-th-brand">
                                    {w.brand}
                                  </span>
                                  {w.title}
                                </th>
                              ))}
                            </tr>
                          </thead>
                          <tbody>
                            {rows.map((row) => (
                              <tr key={row.key}>
                                <th scope="row">{row.label}</th>
                                {row.values.map((cell, idx) => (
                                  <td
                                    key={`${row.key}-${compareWatches[idx].id}`}
                                    className={cell.best ? "is-best-cell" : ""}
                                  >
                                    <span>{cell.text}</span>
                                    {cell.best && (
                                      <span className="compare-best-tag">
                                        {t("Unggul", "领先", "Best")}
                                      </span>
                                    )}
                                  </td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </main>
  );
}
