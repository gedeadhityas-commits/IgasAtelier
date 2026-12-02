import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

const LANG_STORAGE_KEY = "igas-atelier-lang-v1";
const SUPPORTED_LANGS = ["id", "en", "zh"];

const LanguageContext = createContext({
  lang: "id",
  isZh: false,
  isEn: false,
  setLang: () => {},
  toggleLang: () => {},
  t: (idText) => idText,
});

function loadStoredLanguage() {
  try {
    const raw = localStorage.getItem(LANG_STORAGE_KEY);
    return SUPPORTED_LANGS.includes(raw) ? raw : "id";
  } catch {
    return "id";
  }
}

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(loadStoredLanguage);

  useEffect(() => {
    document.documentElement.lang =
      lang === "zh" ? "zh-CN" : lang === "en" ? "en" : "id";
    try {
      localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // Abaikan
    }
  }, [lang]);

  const toggleLang = useCallback(() => {
    setLang((prev) => {
      const idx = SUPPORTED_LANGS.indexOf(prev);
      return SUPPORTED_LANGS[(idx + 1) % SUPPORTED_LANGS.length];
    });
  }, []);

  const t = useCallback(
    (idText, zhText, enText) => {
      if (lang === "zh" && zhText) return zhText;
      if (lang === "en" && enText) return enText;
      return idText;
    },
    [lang]
  );

  const value = useMemo(
    () => ({
      lang,
      isZh: lang === "zh",
      isEn: lang === "en",
      setLang,
      toggleLang,
      t,
    }),
    [lang, toggleLang, t]
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
