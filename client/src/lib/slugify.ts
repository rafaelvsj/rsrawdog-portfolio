/**
 * Converte texto em slug válido para URLs
 * Remove acentos, caracteres especiais, converte para minúsculas
 * e substitui espaços por hífens
 */
export function slugify(text: string): string {
  return text
    .toString()
    .normalize('NFD') // Decompõe caracteres acentuados
    .replace(/[\u0300-\u036f]/g, '') // Remove acentos
    .toLowerCase() // Converte para minúsculas
    .trim() // Remove espaços das extremidades
    .replace(/[^a-z0-9\s-]/g, '') // Remove caracteres especiais (mantém letras, números, espaços e hífens)
    .replace(/\s+/g, '-') // Substitui espaços por hífens
    .replace(/-+/g, '-') // Remove hífens duplicados
    .replace(/^-+|-+$/g, ''); // Remove hífens do início e fim
}

/**
 * Exemplos de uso:
 * slugify("Fotografia de Rua") → "fotografia-de-rua"
 * slugify("Natureza & Paisagens") → "natureza-paisagens"
 * slugify("Retratos P&B 2025") → "retratos-pb-2025"
 * slugify("São Paulo - Noite") → "sao-paulo-noite"
 */
