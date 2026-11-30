import { persianNumbers } from "./persianNumbers"

export function navigationLabel(title: string) {
  const numbered = title.match(/^([0-9۰-۹]+[Bb]?)\s*[-ـ–—]\s*(.+)$/u)
  const name = numbered?.[2] ?? title
  const bilingual = name.match(/^(.+?\p{Script=Arabic}.*?)\s*\(([A-Za-z][^()]*)\)\s*$/u)
  return {
    number: persianNumbers((numbered?.[1] ?? "").replace(/b/i, "ب")),
    primary: (bilingual?.[1] ?? name).trim(),
    english: bilingual?.[2] ?? "",
  }
}
