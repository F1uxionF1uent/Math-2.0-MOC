import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"

const output = fileURLToPath(new URL("../../.quartz-build/public/", import.meta.url))
const addresses = JSON.parse(readFileSync(new URL("./v4-addresses.json", import.meta.url), "utf8"))
for (const old of addresses) {
  const destination = old.toLowerCase()
  if (!existsSync(path.join(output, destination + ".html"))) {
    throw new Error("Missing destination for " + old)
  }
  const filename = path.join(output, old + ".html")
  if (existsSync(filename)) continue
  const prefix = "/Math-2.0-MOC/"
  const url = prefix + destination.replace(/(^|\/)index$/, "$1").split("/").map(encodeURIComponent).join("/")
  mkdirSync(path.dirname(filename), { recursive: true })
  writeFileSync(filename, `<!doctype html><html lang="fa" dir="rtl"><meta charset="utf-8"><title>انتقال به نشانی جدید</title><link rel="canonical" href="${url}"><script>location.replace(${JSON.stringify(url)}+location.search+location.hash)</script><meta http-equiv="refresh" content="0;url=${url}"><a href="${url}">ادامهٔ مطالعه</a></html>`)
}
