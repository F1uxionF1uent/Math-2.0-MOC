import type { QuartzPluginData } from "../plugins/vfile"

export const topicNames: Record<string, string> = {
  "00": "نقشه و ابزارهای مطالعه",
  "00B": "ترم صفر و پیش‌نیازهای پایه",
  "01": "شناخت، تاریخ و رسانه‌های ریاضی",
  "02": "منطق و بنیادهای ریاضیات",
  "03": "شاخه‌ها و ساختارهای ریاضی",
  "04": "مسائل مرزی و فرضیهٔ ریمان",
  "05": "فلسفهٔ ریاضی و هوش مصنوعی",
  "06": "صوری‌سازی در Lean و mathlib",
  "07": "عامل‌های استدلال‌گر",
  "08": "مهارت‌های پژوهش در Math 2.0",
  "09": "پل‌های میان شاخه‌ها",
}

export function coursePages(files: QuartzPluginData[]) {
  // Every source folder and file carries a fixed-width curriculum code.
  // Walking by segment places a gate before its subfolders, including at chapter boundaries.
  const key = (slug: string) => slug.split("/").map(part => part.split("---", 1)[0]).join("/")
  return files.filter(page => page.slug === "index" || !page.slug?.endsWith("/index") && /^\d{2}B?---/i.test(page.slug ?? ""))
    .map(page => ({ page, key: page.slug === "index" ? "" : key(page.slug!) }))
    .sort((a, b) => a.key < b.key ? -1 : a.key > b.key ? 1 : (a.page.slug ?? "").localeCompare(b.page.slug ?? "", "fa"))
    .map(({ page }) => page)
}
