export const PROMO_CODES = {
  IGAS10: {
    code: "IGAS10",
    type: "percent",
    value: 10,
    description: "Diskon 10%",
  },
  HEMAT20: {
    code: "HEMAT20",
    type: "fixed",
    value: 20,
    description: "Potongan $20.00",
  },
};

export function validatePromoCode(rawCode, lang = "id") {
  const normalized = String(rawCode || "").trim().toUpperCase();
  if (!normalized) {
    return {
      valid: false,
      error:
        lang === "zh"
          ? "请先输入优惠码。"
          : lang === "en"
          ? "Please enter a promo code first."
          : "Masukkan kode promo terlebih dahulu.",
    };
  }
  const match = PROMO_CODES[normalized];
  if (!match) {
    return {
      valid: false,
      error:
        lang === "zh"
          ? "优惠码无效，请使用 IGAS10 或 HEMAT20。"
          : lang === "en"
          ? "Invalid promo code. Use IGAS10 or HEMAT20."
          : "Kode promo tidak dikenali. Gunakan IGAS10 atau HEMAT20.",
    };
  }
  return { valid: true, promo: match };
}

export function calculateDiscountAmount(subtotal, promoCode) {
  if (!promoCode || subtotal <= 0) return 0;
  const promo = PROMO_CODES[promoCode];
  if (!promo) return 0;
  if (promo.type === "percent") {
    return Number(((subtotal * promo.value) / 100).toFixed(2));
  }
  return Number(Math.min(subtotal, promo.value).toFixed(2));
}
