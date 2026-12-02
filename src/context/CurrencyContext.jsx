import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  USD_TO_CNY_RATE,
  USD_TO_IDR_RATE,
  formatPrice as formatCurrencyValue,
} from "../utils/currency";

const CURRENCY_STORAGE_KEY = "igas-store-currency-v1";
const SUPPORTED_CURRENCIES = ["USD", "IDR", "CNY"];

const CurrencyContext = createContext({
  currency: "USD",
  setCurrency: () => {},
  toggleCurrency: () => {},
  formatPrice: (amount) => formatCurrencyValue(amount, "USD"),
  rate: USD_TO_IDR_RATE,
  cnyRate: USD_TO_CNY_RATE,
});

function loadStoredCurrency() {
  try {
    const raw = localStorage.getItem(CURRENCY_STORAGE_KEY);
    return SUPPORTED_CURRENCIES.includes(raw) ? raw : "USD";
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
    setCurrency((prev) => {
      const idx = SUPPORTED_CURRENCIES.indexOf(prev);
      return SUPPORTED_CURRENCIES[(idx + 1) % SUPPORTED_CURRENCIES.length];
    });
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
      cnyRate: USD_TO_CNY_RATE,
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
