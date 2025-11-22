import { invokeLLM } from "./_core/llm";
import { getDb } from "./db";
import { translations } from "../drizzle/schema";
import { eq, and } from "drizzle-orm";

const SUPPORTED_LANGUAGES = ["pt", "es", "en"] as const;
export type SupportedLanguage = typeof SUPPORTED_LANGUAGES[number];

/**
 * Detecta o idioma preferido do usuário baseado no Accept-Language header
 * Retorna um dos idiomas suportados, com fallback para inglês
 */
export function detectUserLanguage(acceptLanguageHeader?: string): SupportedLanguage {
  if (!acceptLanguageHeader) return "en";

  const languages = acceptLanguageHeader
    .split(",")
    .map((lang) => {
      const [code, q = "1"] = lang.trim().split(";q=");
      return { code: code.toLowerCase().split("-")[0], priority: parseFloat(q) };
    })
    .sort((a, b) => b.priority - a.priority);

  for (const { code } of languages) {
    if (code === "pt" || code === "pb") return "pt";
    if (code === "es") return "es";
    if (code === "en") return "en";
  }

  return "en";
}

/**
 * Traduz um texto usando LLM com cache no banco de dados
 */
export async function translateText(
  sourceText: string,
  targetLanguage: SupportedLanguage,
  sourceLanguage: SupportedLanguage = "pt",
  contentType: string = "general",
  contentId?: number
): Promise<string> {
  // Se o idioma de origem e destino são iguais, retorna o texto original
  if (sourceLanguage === targetLanguage) {
    return sourceText;
  }

  // Verifica se já existe tradução em cache
  const db = await getDb();
  if (db) {
    const cached = await db
      .select()
      .from(translations)
      .where(
        and(
          eq(translations.sourceText, sourceText),
          eq(translations.sourceLanguage, sourceLanguage),
          eq(translations.targetLanguage, targetLanguage)
        )
      )
      .limit(1);

    if (cached.length > 0) {
      return cached[0].translatedText;
    }
  }

  // Traduz usando LLM
  const languageNames = {
    pt: "Portuguese (Brazil)",
    es: "Spanish",
    en: "English",
  };

  const response = await invokeLLM({
    messages: [
      {
        role: "system",
        content: `You are a professional translator. Translate the following text from ${languageNames[sourceLanguage]} to ${languageNames[targetLanguage]}. 
Maintain the tone, style, and formatting. Only return the translated text, nothing else.
If the text contains photography-related terms, use appropriate professional terminology.`,
      },
      {
        role: "user",
        content: sourceText,
      },
    ],
  });

  const content = response.choices[0]?.message?.content;
  const translatedText = typeof content === 'string' ? content.trim() : sourceText;

  // Salva no cache
  if (db) {
    try {
      await db.insert(translations).values({
        sourceText,
        sourceLanguage,
        targetLanguage,
        translatedText,
        contentType,
        contentId,
      });
    } catch (error) {
      console.error("[Translation] Failed to cache translation:", error);
    }
  }

  return translatedText;
}

/**
 * Traduz múltiplos textos em batch
 */
export async function translateBatch(
  texts: Array<{ text: string; contentType?: string; contentId?: number }>,
  targetLanguage: SupportedLanguage,
  sourceLanguage: SupportedLanguage = "pt"
): Promise<string[]> {
  return Promise.all(
    texts.map((item) =>
      translateText(item.text, targetLanguage, sourceLanguage, item.contentType, item.contentId)
    )
  );
}

/**
 * Limpa cache de traduções antigas (opcional, para manutenção)
 */
export async function clearOldTranslations(daysOld: number = 90): Promise<void> {
  const db = await getDb();
  if (!db) return;

  const cutoffDate = new Date();
  cutoffDate.setDate(cutoffDate.getDate() - daysOld);

  // Note: This would require adding a WHERE clause with date comparison
  // For now, we'll keep all translations as cache
  console.log(`[Translation] Cache cleanup not implemented yet`);
}
