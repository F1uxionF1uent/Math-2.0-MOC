import { persianNumbers } from "./persianNumbers"

export function navigationLabel(title: string) {
  // Keep the source prefixes for sorting and use Persian letters in navigation.
  const fullTitle = title
    .replace(/^[0۰]{2}[Bب](?=\s*[-ـ–—])/iu, "ب")
    .replace(/^[0۰]{2}(?=\s*[-ـ–—])/u, "الف")
  const numbered = fullTitle.match(/^(الف|ب|[0-9۰-۹]+[Bb]?)\s*[-ـ–—]\s*(.+)$/u)
  const name = (numbered?.[2] ?? fullTitle).replace(/^دروازه[ٔ‌ ]+ورود\s+[0-9۰-۹Bbب-]+\s*[—–-]\s*/u, "راهنمای ")
  const bilingual = name.match(/^(.+?\p{Script=Arabic}.*?)\s*\(([A-Za-z][^()\p{Script=Arabic}]*)\)\s*$/u)
  return {
    fullTitle,
    number: persianNumbers((numbered?.[1] ?? "").replace(/b/i, "ب")),
    primary: (bilingual?.[1] ?? name).trim(),
    english: bilingual?.[2] ?? "",
  }
}
