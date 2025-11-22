import { describe, expect, it } from "vitest";
import { detectUserLanguage, translateText } from "./translation";

describe("translation", () => {
  describe("detectUserLanguage", () => {
    it("detects Portuguese from pt-BR header", () => {
      const result = detectUserLanguage("pt-BR,pt;q=0.9,en-US;q=0.8,en;q=0.7");
      expect(result).toBe("pt");
    });

    it("detects Spanish from es header", () => {
      const result = detectUserLanguage("es-ES,es;q=0.9");
      expect(result).toBe("es");
    });

    it("detects English from en header", () => {
      const result = detectUserLanguage("en-US,en;q=0.9");
      expect(result).toBe("en");
    });

    it("defaults to English when no header provided", () => {
      const result = detectUserLanguage();
      expect(result).toBe("en");
    });

    it("defaults to English for unsupported languages", () => {
      const result = detectUserLanguage("fr-FR,fr;q=0.9");
      expect(result).toBe("en");
    });

    it("respects priority order in Accept-Language", () => {
      const result = detectUserLanguage("en-US;q=0.7,pt-BR;q=0.9,es;q=0.8");
      expect(result).toBe("pt");
    });
  });

  describe("translateText", () => {
    it("returns original text when source and target languages are the same", async () => {
      const text = "Olá mundo";
      const result = await translateText(text, "pt", "pt");
      expect(result).toBe(text);
    });

    it("translates text from Portuguese to English", async () => {
      const text = "Olá";
      const result = await translateText(text, "en", "pt");
      expect(result).toBeTruthy();
      expect(typeof result).toBe("string");
      // Should be different from original (translated)
      expect(result.toLowerCase()).toContain("hello");
    }, 30000); // Increased timeout for LLM call

    it("translates text from Portuguese to Spanish", async () => {
      const text = "Olá";
      const result = await translateText(text, "es", "pt");
      expect(result).toBeTruthy();
      expect(typeof result).toBe("string");
      // Should be different from original (translated)
      expect(result.toLowerCase()).toContain("hola");
    }, 30000);

    it("caches translations for repeated requests", async () => {
      const text = "Teste de cache";
      
      // First call - will hit LLM
      const result1 = await translateText(text, "en", "pt");
      
      // Second call - should use cache
      const result2 = await translateText(text, "en", "pt");
      
      expect(result1).toBe(result2);
    }, 30000);
  });
});
