import { persianNumbers } from "./persianNumbers"

export function navigationLabel(title: string) {
  const numbered = title.match(/^([0-9۰-۹]+[Bb]?)\s*[-ـ–—]\s*(.+)$/u)
  const name = (numbered?.[2] ?? title).replace(/^دروازه[ٔ‌ ]+ورود\s+[0-9۰-۹Bbب-]+\s*[—–-]\s*/u, "راهنمای ")
  const bilingual = name.match(/^(.+?\p{Script=Arabic}.*?)\s*\(([A-Za-z][^()\p{Script=Arabic}]*)\)\s*$/u)
  return {
    number: persianNumbers((numbered?.[1] ?? "").replace(/b/i, "ب")),
    primary: (bilingual?.[1] ?? name).trim(),
    english: bilingual?.[2] ?? "",
  }
}
