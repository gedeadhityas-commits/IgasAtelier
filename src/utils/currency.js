export const USD_TO_IDR_RATE = 16000;

const idrFormatter = new Intl.NumberFormat("id-ID", {
  style: "currency",
  currency: "IDR",
  maximumFractionDigits: 0,
});

export function formatPrice(usdAmount, currency = "USD") {
  const numeric = Number(usdAmount) || 0;
  if (currency === "IDR") {
    return idrFormatter.format(Math.round(numeric * USD_TO_IDR_RATE));
  }
  return `$${numeric.toFixed(2)}`;
}
