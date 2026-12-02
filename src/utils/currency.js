export const USD_TO_IDR_RATE = 16000;
export const USD_TO_CNY_RATE = 7.25;

const idrFormatter = new Intl.NumberFormat("id-ID", {
  style: "currency",
  currency: "IDR",
  maximumFractionDigits: 0,
});

const cnyFormatter = new Intl.NumberFormat("zh-CN", {
  style: "currency",
  currency: "CNY",
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
});

export function formatPrice(usdAmount, currency = "USD") {
  const numeric = Number(usdAmount) || 0;
  if (currency === "IDR") {
    return idrFormatter.format(Math.round(numeric * USD_TO_IDR_RATE));
  }
  if (currency === "CNY") {
    return cnyFormatter.format(Math.round(numeric * USD_TO_CNY_RATE));
  }
  return `$${numeric.toFixed(2)}`;
}
