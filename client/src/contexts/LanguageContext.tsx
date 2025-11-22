import { createContext, useContext, useState, useEffect, ReactNode } from "react";

export type SupportedLanguage = "pt" | "es" | "en";

interface LanguageContextType {
  language: SupportedLanguage;
  setLanguage: (lang: SupportedLanguage) => void;
  isLoading: boolean;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const LANGUAGE_STORAGE_KEY = "preferred-language";

/**
 * Detecta o idioma preferido do navegador
 */
function detectBrowserLanguage(): SupportedLanguage {
  const browserLang = navigator.language.toLowerCase().split("-")[0];
  
  if (browserLang === "pt" || browserLang === "pb") return "pt";
  if (browserLang === "es") return "es";
  
  return "en"; // fallback
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<SupportedLanguage>(() => {
    // Tenta carregar do localStorage primeiro
    const stored = localStorage.getItem(LANGUAGE_STORAGE_KEY) as SupportedLanguage | null;
    if (stored && ["pt", "es", "en"].includes(stored)) {
      return stored;
    }
    // Caso contrário, detecta do navegador
    return detectBrowserLanguage();
  });
  
  const [isLoading, setIsLoading] = useState(false);

  const setLanguage = (lang: SupportedLanguage) => {
    setLanguageState(lang);
    localStorage.setItem(LANGUAGE_STORAGE_KEY, lang);
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, isLoading }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }
  return context;
}
