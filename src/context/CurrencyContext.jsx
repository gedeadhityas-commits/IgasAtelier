import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  USD_TO_IDR_RATE,
  formatPrice as formatCurrencyValue,
} from "../utils/currency";

const CURRENCY_STORAGE_KEY = "igas-store-currency-v1";

const CurrencyContext = createContext({
  currency: "USD",
  setCurrency: () => {},
  toggleCurrency: () => {},
  formatPrice: (amount) => formatCurrencyValue(amount, "USD"),
  rate: USD_TO_IDR_RATE,
});

function loadStoredCurrency() {
  try {
    const raw = localStorage.getItem(CURRENCY_STORAGE_KEY);
    return raw === "IDR" ? "IDR" : "USD";
  } catch {
    return "USD";
  }
}

export function CurrencyProvider({ children }) {
  const [currency, setCurrency] = useState(loadStoredCurrency);

  useEffect(() => {
    try {
      localStorage.setItem(CURRENCY_STORAGE_KEY, currency);
    } catch {
      // Abaikan jika penyimpanan lokal dibatasi
    }
  }, [currency]);

  const toggleCurrency = useCallback(() => {
    setCurrency((prev) => (prev === "USD" ? "IDR" : "USD"));
  }, []);

  const formatPrice = useCallback(
    (usdAmount) => formatCurrencyValue(usdAmount, currency),
    [currency]
  );

  const value = useMemo(
    () => ({
      currency,
      setCurrency,
      toggleCurrency,
      formatPrice,
      rate: USD_TO_IDR_RATE,
    }),
    [currency, toggleCurrency, formatPrice]
  );

  return (
    <CurrencyContext.Provider value={value}>
      {children}
    </CurrencyContext.Provider>
  );
}

export function useCurrency() {
  return useContext(CurrencyContext);
}
