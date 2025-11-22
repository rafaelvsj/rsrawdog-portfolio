import { useTranslation } from "@/hooks/useTranslation";
import { SupportedLanguage } from "@/contexts/LanguageContext";

interface TranslatedTextProps {
  text: string | undefined | null;
  sourceLanguage?: SupportedLanguage;
  className?: string;
  as?: "span" | "p" | "h1" | "h2" | "h3" | "h4" | "h5" | "h6" | "div";
}

/**
 * Componente que traduz automaticamente o texto baseado no idioma selecionado
 */
export default function TranslatedText({
  text,
  sourceLanguage = "pt",
  className,
  as: Component = "span",
}: TranslatedTextProps) {
  const translatedText = useTranslation(text, sourceLanguage);

  if (!translatedText) return null;

  return <Component className={className}>{translatedText}</Component>;
}
