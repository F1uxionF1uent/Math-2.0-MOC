// Read the actual Pages artifact. The manifest, review inventory and build gate use the same traversal.
import "./restore-v4-addresses.mjs"
import { exportDocuments } from "./export-documents.mjs"
import fs from "node:fs"
import path from "node:path"
import { createHash } from "node:crypto"
import { createRequire } from "node:module"
import { fileURLToPath } from "node:url"

const repo = fileURLToPath(new URL("../../", import.meta.url))
const build = path.join(repo, ".quartz-build")
const out = path.join(build, "public")
const require = createRequire(path.join(build, "package.json"))
const { parse } = require("parse5")
const base = new URL("https://f1uxionf1uent.github.io/Math-2.0-MOC/")
const read = f => fs.readFileSync(f, "utf8")
const digest = value => createHash("sha256").update(value).digest("hex")
const writeJSON = (f, data) => fs.writeFileSync(path.join(out, "static", f), JSON.stringify(data))
function files(dir, relative = "") {
  return fs.readdirSync(path.join(dir, relative), { withFileTypes: true }).flatMap(f => {
    const name = path.posix.join(relative, f.name)
    return f.isDirectory() ? files(dir, name) : [name]
  }).sort()
}
const searchIndex = JSON.parse(read(path.join(out, "static/contentIndex.json")))
const outputs = new Set(files(out))
outputs.add("static/source-mirror.json")
const sources = files(path.join(repo, "content")).filter(p => p.endsWith(".md"))
const sourceSet = new Set(sources)
const contents = Object.fromEntries(Object.entries(searchIndex).filter(([, p]) => sourceSet.has(p.filePath)))
const sourceNames = new Map(Object.entries(contents).map(([slug, p]) => [path.basename(p.filePath, ".md"), slug]))
const templates = files(path.join(repo, "quartz-overlay")).filter(f => /\.(ts|tsx|scss)$/.test(f))
const templateRevision = digest(templates.map(f => digest(fs.readFileSync(path.join(repo, "quartz-overlay", f)))).join(""))
const errors = []
function check(test, message) { if (!test) errors.push(message) }
const attr = (n, name) => n?.attrs?.find(a => a.name === name)?.value ?? ""
const has = (n, name) => attr(n, "class").split(/\s+/).includes(name)
function* walk(n) {
  if (!n) return
  yield n
  for (const c of n.childNodes ?? []) yield* walk(c)
}
const text = (n) => {
  if (!n || n.tagName === "svg" || attr(n, "aria-hidden") === "true") return ""
  if (n.nodeName === "#text") return n.value
  if (n.tagName === "img") return attr(n, "alt")
  if (has(n, "katex")) {
    const tex = [...walk(n)].find(c => c.tagName === "annotation")
    if (tex) return text(tex)
  }
  return (n.childNodes ?? []).map(text).join("")
}
const plain = n => text(n).replace(/\s+/g, " ").trim()
const pathFor = slug => slug === "index" ? "./" : slug.endsWith("/index") ? slug.slice(0, -5) : slug
for (const name of await exportDocuments({ build, repo, out, base, contents, pathFor })) outputs.add(name)
function localLink(href, from) {
  if (!href) return
  const url = new URL(href, new URL(pathFor(from), base))
  if (url.origin !== base.origin) return
  if (url.pathname === base.pathname.slice(0, -1)) url.pathname += "/"
  if (!url.pathname.startsWith(base.pathname)) return { target: "OUTSIDE:" + url.pathname }
  let name = decodeURIComponent(url.pathname.slice(base.pathname.length))
  if (!name || name.endsWith("/")) name += "index.html"
  const target = [name, name + ".html", name + "/index.html"].find(f => outputs.has(f)) ?? name
  return { target, anchor: decodeURIComponent(url.hash.slice(1)) }
}

const criteria = {
  documentation: ["پیوند منبع و محتوای سند را با نسخهٔ منتشرشده تطبیق بده."],
  home: ["از معرفی Math 2.0 یک مثال مشخص برای گذار از ادعا به برهان بیرون بکش.", "مسیر شروع از صفر، نقشه و پروژه را روی موبایل پیدا کن.", "ببین پیوند هر مسیر تو را به کاری که وعده داده می‌رساند."],
  map: ["شاخه‌ای را در همان صفحه باز کن و درس ورودی‌اش را پیدا کن.", "ترتیب ترم‌ها و خروجی هر ترم را با برنامهٔ پروژه‌ها مقایسه کن.", "پیوندهای مرجع و یکی از درس‌های انتهای نقشه را باز کن."],
  reference: ["یک پرسش واقعی از این مرجع بپرس و محل پاسخ را پیدا کن.", "سطرهای جدول، نمودار یا فهرست را با موضوع صفحه تطبیق بده.", "از پاسخ به درس یا منبع مرتبط برو و راه بازگشت را بیازما."],
  gate: ["با دانسته‌های مرحلهٔ قبل یک تمرین ورودی را پاسخ بده.", "برای مفهومی که هنوز بلد نیستی، راه مرورش را روی صفحه پیدا کن.", "مشخص کن چه زمانی آمادهٔ ورود هستی و نخستین درس را باز کن."],
  lesson: ["از عنوان و تعریف، یک ادعای روشن با دامنه و فرض‌هایش بیان کن.", "با استفاده از درس‌های قبلی، استدلال یا مثال را روی کاغذ بازسازی کن.", "اجزای صفحه را مرور کن. برای هر متن، فرمول، جدول، شکل و مثال بگو کدام گام فهم را پیش می‌برد.", "در موبایل جهت فرمول، برچسب شکل و ترتیب «قبلی / بعدی» را بررسی کن. از پیوند بعدی عبور کن."],
  folder: ["نام پوشه و مسیر بازگشت را با شاخهٔ بازشده مقایسه کن.", "یک زیرشاخه را درجا باز کن یا، در پوشهٔ پایانی، یک درس را انتخاب کن.", "ترتیب و خوانایی ردیف‌ها را در عرض موبایل بسنج."],
  tag: ["معنای برچسب را با درس‌های فهرست تطبیق بده.", "یک مدخل را باز کن و از آن به همان برچسب بازگرد.", "بلندترین عنوان در دید موبایل قابل انتخاب باشد."],
  review: ["یک صفحه را از انتخابگر باز کن و اجزای آن را با متن اصلی بسنج.", "ثبت ایراد، بازیابی یادداشت و رفتن به اولین گام باز را امتحان کن."],
  redirect: ["نشانی قدیمی را مستقیم باز کن و نام مقصد را بررسی کن.", "از مقصد به مسیر اصلی مطالعه ادامه بده."],
  error: ["نشانی ناموجود را در دامنهٔ ویکی امتحان کن.", "از پیام خطا به خانهٔ همین پروژه بازگرد."],
}
const groups = new Map()
function group(id, name, purpose) { groups.set(id, { id, name, purpose }) }
group("home", "خانه", "خواننده باید بفهمد Math 2.0 چه کاری را اضافه می‌کند و یک نقطهٔ شروع انتخاب کند.")
const outcomes = {
  "00": "برای یک نیاز مشخص، ابزار مناسب مطالعه، منبع یا معیار تسلط را پیدا کن.",
  "00B": "یک محاسبهٔ پایه را با دست انجام بده و فرض‌های لازم برای آن را توضیح بده.",
  "01": "یک روش شمارش، ثبت یا اثبات را با شاهد تاریخی یا شناختی آن پیوند بده.",
  "02": "یک ادعای نوشتاری را با تعیین دامنه، سور یا قاعدهٔ استنتاج دقیق کن.",
  "03": "ساختار موضوع را مشخص کن و روی یک نمونه نشان بده چه خاصیتی حفظ می‌شود.",
  "04": "نتیجهٔ اثبات‌شده، شواهد عددی و مسئلهٔ باز را از روی یک نمونه تشخیص بده.",
  "05": "مقدمهٔ ریاضی و فرض فلسفی یا تجربی یک استدلال را مشخص کن.",
  "06": "یک تعریف یا قضیه را در Lean بخوان و آن را با متن ریاضی و مستندات کتابخانه مقایسه کن.",
  "07": "در یک آزمایش ماشینی، ورودی، روش جست‌وجو، خروجی و معیار پذیرش را توضیح بده.",
  "08": "یک نتیجهٔ پیشنهادی را با ساختن مسئله، طرح برهان یا ممیزی صورت آن ارزیابی کن.",
  "09": "دو سوی یک پل را نام ببر و دقیق کن کدام مفهوم یا استدلال میان آن‌ها منتقل می‌شود.",
}
const course = []
const entries = []
const sourceMirror = []
const inventory = new Map()
const anchors = new Map()
const links = []
const illustrations = new Set()
const sectionCounts = new Map()
const prerequisitePairs = []
const counts = { math: 0, figures: 0, internal: 0, prerequisites: 0, blocks: 0 }
const lookup = (nodes, cls) => nodes.find(n => has(n, cls))
function inspectArticle(article) {
  const rows = []
  let section = "آغاز صفحه", anchor = ""
  const excerpt = n => plain(n).slice(0, 165)
  function visit(n) {
    const tag = n.tagName
    const here = attr(n, "id") || anchor
    if (/^h[1-6]$/.test(tag) || tag === "summary") {
      section = plain(n); anchor = attr(n, "id") || (tag === "summary" ? attr(n.parentNode, "id") : "")
      rows.push(["عنوان", section, anchor, section])
    } else if (tag === "figure" && [...walk(n)].some(e => e.tagName === "img")) {
      const elements = [...walk(n)]
      const img = elements.find(e => e.tagName === "img")
      const caption = plain(elements.find(e => e.tagName === "figcaption"))
      rows.push(["تصویر و کارکرد آن", section, here, attr(img, "alt") + " · " + caption])
      return
    } else if (tag === "pre" || has(n, "mermaid") || has(n, "katex-display")) {
      const kind = has(n, "katex-display") ? "رابطهٔ ریاضی" : [...walk(n)].some(x => has(x, "mermaid")) ? "نمودار" : "کد"
      rows.push([kind, section, here, excerpt(n)])
      return
    } else if (tag === "tr" || tag === "p" || tag === "li" || tag === "blockquote") {
      const nested = (n.childNodes ?? []).some(x => ["p", "ul", "ol", "figure", "pre"].includes(x.tagName))
      const direct = nested ? (n.childNodes ?? []).filter(c => !["ul", "ol", "p", "figure", "pre"].includes(c.tagName)).map(plain).join(" ").trim() : excerpt(n)
      if (direct) {
        const kind = tag === "tr" ? "ردیف جدول" : /تمرین|خودآزمایی/.test(section + direct.slice(0, 18)) ? "تمرین و سنجش" :
          /مثال|نمونه/.test(section) ? "گام مثال" : /مطالعه|پیوند|منابع/.test(section) ? "ارجاع و ادامه" : "متن و استدلال"
        rows.push([kind, section, here, direct.slice(0, 165)])
      }
      if (!nested) {
        for (const math of [...walk(n)].filter(c => has(c, "katex"))) {
          rows.push(["فرمول", section, attr(math, "id") || here, plain(math).slice(0, 165)])
        }
        return
      }
    }
    for (const child of n.childNodes ?? []) visit(child)
  }
  if (article) visit(article)
  return rows
}
for (const file of [...outputs].filter(f => f.endsWith(".html"))) {
  const slug = file.slice(0, -5)
  const source = contents[slug]
  const sourceText = source ? read(path.join(repo, "content", source.filePath)) : ""
  const nodes = [...walk(parse(read(path.join(out, file))))]
  if (source) {
    const controls = nodes.filter(n => n.attrs?.some(a => a.name === "data-doc-tools"))
    check(controls.length === 1, "Missing or duplicate page export: " + file)
    const noteKey = attr(controls[0], "data-notes-key")
    check(noteKey === digest(slug).slice(0, 16), "Wrong annotation storage key: " + file)
    check([...walk(controls[0])].some(n => n.tagName === "dialog"), "Missing annotation dialog: " + file)
    for (const option of [...walk(controls[0])].filter(n => n.tagName === "option")) {
      const target = localLink(attr(option, "value"), slug)?.target
      check(target && outputs.has(target), "Missing export file: " + target)
    }
    const sourcePath = "content/" + source.filePath
    const encodedPath = sourcePath.split("/").map(encodeURIComponent).join("/")
    const revision = process.env.GITHUB_SHA || "main"
    const sourceUrl = `https://github.com/F1uxionF1uent/Math-2.0-MOC/blob/${revision}/${encodedPath}`
    check(nodes.some(n => n.tagName === "a" && attr(n, "href") === sourceUrl.replace("/blob/", "/commits/")), "Missing source history: " + file)
    const link = nodes.find(n => has(n, "page-source"))
    check(link && attr(link, "href") === sourceUrl, "Invalid source link: " + file)
    sourceMirror.push({ sourcePath, sourceUrl, pageUrl: new URL(pathFor(slug), base).href,
      sha256: digest(sourceText) })
  }
  if (source && file === "index.html") {
    const gallery = lookup(nodes, "visual-cards")
    check(gallery && [...walk(gallery)].filter(n => n.tagName === "figure").length >= 6, "Missing visual lesson index")
    check(gallery && [...walk(gallery)].filter(n => n.tagName === "a").every(n => attr(n, "href").endsWith("#lesson-figure")), "Visual index must link to the illustrated paragraphs")
  }
  const canonical = nodes.find(n => n.tagName === "link" && attr(n, "rel") === "canonical")
  const redirect = nodes.some(n => n.tagName === "meta" && attr(n, "http-equiv").toLowerCase() === "refresh")
  const head = nodes.filter(n => n.tagName === "h1")
  const center = lookup(nodes, "center")
  const article = center?.childNodes?.find(n => n.tagName === "article")
  const title = head.length ? plain(head[0]) : path.basename(slug)
  const navs = nodes.filter(n => has(n, "article-neighbors"))
  let role, id
  if (redirect) { role = id = "redirect" }
  else if (slug === "404") { role = id = "error" }
  else if (slug === "review") { role = id = "review" }
  else if (slug.startsWith("tags/")) { role = id = "tag" }
  else if (slug.endsWith("/index")) { role = id = "folder" }
  else if (slug.startsWith("طراحی-و-توسعه/")) { role = id = "documentation" }
  else if (slug === "index") { role = id = "home" }
  else {
    id = slug.split("---", 1)[0].toUpperCase()
    role = id === "00" ? (sourceText.includes("layout: course-map") ? "map" : "reference") :
      sourceText.includes('type: "entry-gate"') ? "gate" : "lesson"
  }
  const numbered = ["home", "map", "reference", "gate", "lesson"].includes(role)
  let ordinal = 0
  let pageLinks = []
  const targets = new Map()
  for (const n of nodes) {
    if (n.tagName === "a" || n.tagName === "img" || n.tagName === "script" || n.tagName === "link") {
      const href = attr(n, "href") || attr(n, "src")
      if (!href || href === "#") continue
      const loc = localLink(href, slug)
      if (loc) { links.push({ from: file, ...loc }); counts.internal++ }
      if (loc && n.tagName === "img") {
        check(attr(n, "alt").trim(), "Missing image alternative: " + file)
        if (loc.target.startsWith("illustrations/")) {
          illustrations.add(loc.target)
          check(n.parentNode?.tagName === "figure" && n.parentNode.childNodes.some(x => x.tagName === "figcaption" && plain(x)), "Missing teaching caption: " + file)
          counts.figures++
        }
      }
      if (loc && n.tagName === "a" && n.parentNode && has(n.parentNode, "article-neighbors")) {
        const key = attr(n, "rel")
        if (!targets.has(key)) targets.set(key, [])
        targets.get(key).push(loc.target.slice(0, -5))
      }
      if (loc && n.tagName === "a" && !href.startsWith("#")) pageLinks.push(loc.target)
    }
  }
  anchors.set(file, new Set(nodes.map(n => attr(n, "id")).filter(Boolean)))
  const math = nodes.filter(n => has(n, "katex")).length
  counts.math += math
  check(!nodes.some(n => has(n, "katex-error")), "KaTeX failed: " + file)
  let blocks = []
  if (redirect) {
    const to = localLink(attr(canonical, "href"), slug)?.target
    check(to && searchIndex[to.slice(0, -5)], "Redirect without a canonical article: " + file)
    blocks = [["انتقال به درس", "", "", searchIndex[to?.slice(0, -5)]?.title ?? ""]]
  } else {
    check(head.length === 1 && title, "Expected one visible page title: " + file)
    const rtl = nodes.find(n => n.tagName === "html")
    check(attr(rtl, "dir") === "rtl" && attr(rtl, "lang").startsWith("fa"), "Unexpected interface language: " + file)
    if (role !== "error") for (const cls of ["search", "explorer", "darkmode", "readermode"]) {
      check(lookup(nodes, cls), "Missing toolbar " + cls + ": " + file)
    }
    check(navs.length === (numbered ? 2 : 0), "Incorrect navigation layout: " + file)
    if (numbered) {
      ordinal = Number(attr(navs[0], "data-course-step"))
      check(ordinal && ordinal === Number(attr(navs[1], "data-course-step")), "Different steps: " + file)
      course.push({ slug, ordinal, targets, role, total: Number(attr(navs[0], "data-course-total")) })
      check(source && article && plain(article), "Missing source/lesson body: " + file)
      if (role === "lesson") {
        const match = sourceText.match(/^prereq_theory:\r?\n((?:\s*-\s*"\[\[[^\n]+\n)+)/m)
        const refs = [...(match?.[1] ?? "").matchAll(/\[\[([^\]]+)\]\]/g)].map(m => m[1])
        const rendered = [...walk(lookup(nodes, "course-prerequisites"))].filter(n => n.tagName === "a")
          .map(n => localLink(attr(n, "href"), slug)?.target)
        check(refs.length > 0 && rendered.length === refs.length, "Incomplete prerequisite disclosure: " + file)
        for (const ref of refs) {
          const target = sourceNames.get(ref)
          check(target && rendered.includes(target + ".html"), "Hidden or missing prerequisite: " + file + " -> " + ref)
          prerequisitePairs.push([slug, target]); counts.prerequisites++
        }
      }
      if (role === "map") {
        const mapped = new Set([...walk(article)].filter(n => n.tagName === "a").map(n => localLink(attr(n, "href"), slug)?.target))
        for (const s of Object.keys(contents).filter(s => /^\d{2}B?---/i.test(s) && s !== slug)) {
          check(mapped.has(s + ".html"), "Missing curriculum entry in master map: " + s)
        }
      }
      blocks = inspectArticle(article)
    } else if (role === "folder") {
      const rows = [...walk(lookup(nodes, "folder-directory"))].filter(n => has(n, "directory-link"))
      blocks = rows.map(n => [n.tagName === "summary" ? "زیرپوشه" : "مدخل فهرست", "", "", plain(n)])
      if (slug.split("/").length === 2) sectionCounts.set(slug.split("---", 1)[0].toUpperCase(), title)
    } else if (role === "tag") {
      const rows = nodes.filter(n => n.tagName === "h2" || n.tagName === "h3")
      blocks = rows.map(n => ["مدخل برچسب", "", attr(n, "id"), plain(n)])
    } else if (role === "documentation") {
      check(source && article && plain(article), "Missing documentation body: " + file)
      blocks = inspectArticle(article)
    } else if (role === "review") {
      blocks = [...inspectArticle(article), ["دفتر بازبینی", "", "", "پیشرفت، انتخاب صفحه، اجزای صفحه و ثبت نتیجه"]]
    } else { blocks = [["بازیابی مسیر", "", "", "بازگشت از صفحهٔ پیدا‌نشده به خانه"]] }
  }
  check(blocks.length && blocks.every(row => row[3].replace(/[\s·]/g, "")), "Empty review inventory item: " + file)
  for (const row of blocks) {
    if (row[2]) check(anchors.get(file).has(row[2]), "Inventory link has no target: " + file + "#" + row[2])
  }
  const assets = nodes.filter(n => n.tagName === "img").map(n => localLink(attr(n, "src"), slug)?.target)
    .filter(f => f && outputs.has(f)).map(f => digest(fs.readFileSync(path.join(out, f))))
  const revision = digest(JSON.stringify([templateRevision, role, criteria[role], title, ordinal, sourceText, blocks, pageLinks, assets])).slice(0, 20)
  const entry = { id: digest(slug).slice(0, 16), path: role === "error" ? "404.html" : pathFor(slug),
    title: redirect ? "نشانی پیشین · " + path.basename(slug).replaceAll("-", " ") : title, group: id, role, revision, ordinal }
  // Carry forward locally saved review notes for source pages whose casing changed.
  if (source) {
    const oldSlug = source.filePath.replace(/\.md$/, "").replace(/\s/g, "-")
      .replaceAll("&", "-and-").replaceAll("%", "-percent").replace(/[?#]/g, "")
    if (oldSlug !== slug) entry.previousId = digest(oldSlug).slice(0, 16)
  }
  entries.push(entry)
  if (!inventory.has(id)) inventory.set(id, {})
  inventory.get(id)[entry.id] = blocks
  counts.blocks += blocks.length
}
for (const { from, target, anchor } of links) {
  check(outputs.has(target), "Broken local destination: " + from + " -> " + target)
  if (anchor && anchors.has(target)) check(anchors.get(target).has(anchor), "Missing anchor: " + from + " -> " + target + "#" + anchor)
}
for (const f of [...outputs].filter(f => f.startsWith("illustrations/"))) check(illustrations.has(f), "Unreferenced teaching asset: " + f)
const ranks = new Map(course.map(p => [p.slug, p.ordinal]))
course.sort((a, b) => a.ordinal - b.ordinal)
for (let i = 0; i < course.length; i++) {
  const p = course[i]
  check(p.ordinal === i + 1 && p.total === course.length, "Duplicate or missing course step: " + p.slug)
  for (const [rel, target] of [["prev", course[i - 1]], ["next", course[i + 1]]]) {
    const actual = p.targets.get(rel) ?? []
    check(target ? actual.length === 2 && actual.every(s => s === target.slug) : !actual.length, "Invalid " + rel + " transition: " + p.slug)
  }
}
for (const [p, req] of prerequisitePairs) check(ranks.get(req) < ranks.get(p), "Out-of-order prerequisite: " + p + " <- " + req)
const mirroredSources = new Set(sourceMirror.map(({ sourcePath }) => sourcePath))
check(sourceMirror.length === sources.length && mirroredSources.size === sources.length &&
  sources.every(source => mirroredSources.has("content/" + source)),
  "Expected one published page for every Markdown source")
const indexedSources = new Set(Object.values(contents).map(x => x.filePath))
for (const s of sources) check(indexedSources.has(s), "Source missing from search: " + s)
const courseSources = sources.filter(s => s !== "review.md" && !s.startsWith("طراحی-و-توسعه/"))
check(course.length === courseSources.length && !!contents.review, "Course must include every curriculum source")
check(!Object.keys(contents).some(s => s.startsWith("روایت/")), "Retired narrative returned to search")
check(new Set(entries.map(e => e.id)).size === entries.length, "Duplicate review ID")
if (errors.length) {
  for (const e of [...new Set(errors)].slice(0, 60)) console.error(e)
  throw Error(errors.length + " review checks failed")
}
for (const [id, purpose] of Object.entries(outcomes)) group(id, sectionCounts.get(id), purpose)
group("folder", "فهرست پوشه‌ها", "مسیر ورود و بازگشت در درخت را با ترتیب واقعی درس‌ها تطبیق بده.")
group("tag", "نمایهٔ برچسب‌ها", "ببین برچسب چگونه چند صفحهٔ مرتبط را از شاخه‌های گوناگون گرد هم می‌آورد.")
group("redirect", "نشانی‌های پیشین", "یک نشانک قدیمی باید خواننده را به درس جایگزین آن برساند.")
group("error", "بازیابی از نشانی اشتباه", "خواننده باید از یک نشانی ناموجود به خانهٔ اطلس برگردد.")
group("documentation", "طراحی و توسعه", "خوانایی سند، درستی پیوندها و ارتباط آن با ویکی را بررسی کن.")
group("review", "دفتر بازبینی", "ثبت نتیجه، نگهداری پیشرفت و دسترسی به شواهد همین نسخه را امتحان کن.")
const order = [...groups.keys()]
entries.sort((a,b) => order.indexOf(a.group) - order.indexOf(b.group) || a.ordinal - b.ordinal || a.path.localeCompare(b.path, "fa", {numeric:true}))
fs.mkdirSync(path.join(out, "static/review"), { recursive: true })
for (const [id, blocks] of inventory) writeJSON("review/" + id + ".json", blocks)
writeJSON("source-mirror.json", { revision: process.env.GITHUB_SHA || null,
  pages: sourceMirror.sort((a, b) => a.sourcePath.localeCompare(b.sourcePath, "fa")) })
writeJSON("review-index.json", { pages: entries, groups: [...groups.values()], criteria })
console.log(JSON.stringify({ html: entries.length, course: course.length, roles: Object.fromEntries(
  [...new Set(entries.map(e => e.role))].map(r => [r, entries.filter(e => e.role === r).length])), ...counts }, null, 2))

if (process.env.GITHUB_ACTIONS === "true") {
  const { checkLearning } = await import("./check-learning.mjs")
  await checkLearning(out, contents)
}
