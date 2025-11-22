import { useState, useEffect } from "react";
import { trpc } from "@/lib/trpc";
import { useLanguage, SupportedLanguage } from "@/contexts/LanguageContext";

interface TranslationCache {
  [key: string]: string;
}

const cache: TranslationCache = {};

function getCacheKey(text: string, targetLang: SupportedLanguage, sourceLang: SupportedLanguage): string {
  return `${sourceLang}:${targetLang}:${text}`;
}

/**
 * Hook para traduzir um texto automaticamente baseado no idioma selecionado
 */
export function useTranslation(
  text: string | undefined | null,
  sourceLanguage: SupportedLanguage = "pt"
): string {
  const { language } = useLanguage();
  const [translatedText, setTranslatedText] = useState(text || "");
  
  const translateMutation = trpc.translate.text.useMutation();

  useEffect(() => {
    if (!text) {
      setTranslatedText("");
      return;
    }

    // Se o idioma é o mesmo da fonte, retorna o texto original
    if (language === sourceLanguage) {
      setTranslatedText(text);
      return;
    }

    // Verifica cache
    const cacheKey = getCacheKey(text, language, sourceLanguage);
    if (cache[cacheKey]) {
      setTranslatedText(cache[cacheKey]);
      return;
    }

    // Traduz
    translateMutation.mutate(
      {
        text,
        targetLanguage: language,
        sourceLanguage,
        contentType: 'general',
        contentId: undefined,
      },
      {
        onSuccess: (data) => {
          const translated = data.translatedText || text;
          cache[cacheKey] = translated;
          setTranslatedText(translated);
        },
        onError: () => {
          // Em caso de erro, usa o texto original
          setTranslatedText(text);
        },
      }
    );
  }, [text, language, sourceLanguage]);

  return translatedText;
}

/**
 * Hook para traduzir múltiplos textos de uma vez
 */
export function useBatchTranslation(
  texts: Array<{ text: string; contentType?: string; contentId?: number }>,
  sourceLanguage: SupportedLanguage = "pt"
): string[] {
  const { language } = useLanguage();
  const [translations, setTranslations] = useState<string[]>(texts.map((t) => t.text));
  
  const translateBatchMutation = trpc.translate.batch.useMutation();

  useEffect(() => {
    if (texts.length === 0) {
      setTranslations([]);
      return;
    }

    // Se o idioma é o mesmo da fonte, retorna os textos originais
    if (language === sourceLanguage) {
      setTranslations(texts.map((t) => t.text));
      return;
    }

    // Traduz em batch
    translateBatchMutation.mutate(
      {
        texts,
        targetLanguage: language,
        sourceLanguage,
      },
      {
        onSuccess: (data) => {
          setTranslations(data.translations);
          // Atualiza cache
          texts.forEach((item, index) => {
            const cacheKey = getCacheKey(item.text, language, sourceLanguage);
            const translated = data.translations[index];
            if (translated) {
              cache[cacheKey] = translated;
            }
          });
        },
        onError: () => {
          // Em caso de erro, usa os textos originais
          setTranslations(texts.map((t) => t.text));
        },
      }
    );
  }, [JSON.stringify(texts), language, sourceLanguage]);

  return translations;
}
