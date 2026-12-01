import { createHash } from "node:crypto"
import type { QuartzComponent } from "./types"
// @ts-ignore Quartz bundles inline browser scripts.
import script from "./scripts/pageExport.inline"

const PageExport: QuartzComponent = ({ fileData, cfg }) => {
  if (!fileData.filePath || !fileData.relativePath || !fileData.slug) return null
  const root = new URL("https://" + cfg.baseUrl).pathname.replace(/\/$/, "")
  const id = createHash("sha256").update(fileData.slug).digest("hex").slice(0, 16)
  const prefix = root + "/static/exports/" + id
  const html = root + "/" + fileData.slug.split("/").map(encodeURIComponent).join("/") + ".html"
  const contextUrl = new URL(prefix + ".llm.txt", "https://" + cfg.baseUrl).href
  const prompt = encodeURIComponent("این صفحهٔ ویکی را بخوان و بر اساس آن به پرسش‌های من پاسخ بده. " + contextUrl)
  return <div class="page-export" data-doc-tools data-name={fileData.relativePath.split("/").pop()?.replace(/\.md$/, "")}>
    <button type="button" data-doc-copy aria-label="کپی قالب انتخاب‌شده">کپی</button>
    <details><summary>استخراج</summary><div class="export-options">
      <label>قالب خروجی<select data-doc-format>
        <option value={prefix + ".md"} data-ext="md">Markdown خواندنی</option>
        <option value={prefix + ".llm.txt"} data-ext="llm.txt">متن برای مدل زبانی (LLM)</option>
        <option value={prefix + ".raw.md"} data-ext="raw.md">منبع خام (Raw)</option>
        <option value={html} data-ext="html">HTML صفحه</option>
        <option value={prefix + ".code.json"} data-ext="code.json">بلوک‌های کد (JSON)</option>
        <option value={prefix + ".txt"} data-ext="txt">متن ساده</option>
      </select></label>
      <a data-router-ignore data-doc-download href={prefix + ".md"} download>دانلود فایل</a>
      <a data-router-ignore data-doc-view href={prefix + ".md"} target="_blank" rel="noopener">باز کردن خروجی</a>
      <a data-router-ignore href={root + "/llms.txt"} target="_blank" rel="noopener">نمایهٔ ویکی برای مدل‌ها</a>
      <a data-router-ignore href={root + "/llms-full.txt"} target="_blank" rel="noopener">متن کامل ویکی برای مدل‌ها</a>
      <div class="export-clients">
        <a data-router-ignore href={"https://claude.ai/new?q=" + prompt} target="_blank" rel="noopener noreferrer">باز کردن در Claude</a>
        <a data-router-ignore href={"https://chatgpt.com/?q=" + prompt} target="_blank" rel="noopener noreferrer">باز کردن در ChatGPT</a>
      </div>
    </div></details>
    <span role="status" aria-live="polite"></span>
  </div>
}
PageExport.afterDOMLoaded = script
export default PageExport
