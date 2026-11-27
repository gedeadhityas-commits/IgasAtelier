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

export function validatePromoCode(rawCode) {
  const normalized = String(rawCode || "").trim().toUpperCase();
  if (!normalized) {
    return { valid: false, error: "Masukkan kode promo terlebih dahulu." };
  }
  const match = PROMO_CODES[normalized];
  if (!match) {
    return {
      valid: false,
      error: "Kode promo tidak dikenali. Gunakan IGAS10 atau HEMAT20.",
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
