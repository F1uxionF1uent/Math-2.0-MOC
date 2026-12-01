// Exercise the published HTML, including Markdown expansion and Quartz client hydration.
import assert from "node:assert/strict"
import { spawn } from "node:child_process"
import { createServer } from "node:http"
import { once } from "node:events"
import { mkdtemp, readFile, rm } from "node:fs/promises"
import { tmpdir } from "node:os"
import path from "node:path"
import { setTimeout as sleep } from "node:timers/promises"

export async function checkLearning(out, pages) {
  const prefix = "/Math-2.0-MOC/"
  const mime = { ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".svg": "image/svg+xml", ".woff2": "font/woff2", ".html": "text/html;charset=utf-8" }
  const server = createServer(async (req, res) => {
    try {
      const pathname = decodeURIComponent(new URL(req.url, "http://localhost").pathname)
      if (!pathname.startsWith(prefix)) throw Error("path")
      const file = path.resolve(out, "./" + pathname.slice(prefix.length) + (pathname.endsWith("/") ? "index.html" : ""))
      if (!file.startsWith(out + path.sep)) throw Error("path")
      let body, ext = path.extname(file)
      try { body = await readFile(file) } catch { body = await readFile(file + ".html"); ext = ".html" }
      res.writeHead(200, { "Content-Type": mime[ext] || "application/octet-stream" }).end(body)
    } catch { res.writeHead(404).end() }
  })
  server.listen(0, "127.0.0.1")
  await once(server, "listening")
  const host = "http://127.0.0.1:" + server.address().port
  const profile = await mkdtemp(path.join(tmpdir(), "math2-ui-"))
  const chrome = spawn("google-chrome", ["--headless=new", "--no-sandbox", "--disable-dev-shm-usage", "--disable-gpu", "--remote-debugging-port=0", "--user-data-dir=" + profile, "about:blank"], {stdio: "ignore"})
  let ws
  try {
    let port
    for (let i = 0; i < 100 && !port; i++) {
      try { port = (await readFile(path.join(profile, "DevToolsActivePort"), "utf8")).split("\n")[0] } catch { await sleep(100) }
    }
    assert(port, "Chrome debugger did not start")
    const targets = await (await fetch("http://127.0.0.1:" + port + "/json/list")).json()
    ws = new WebSocket(targets.find(t => t.type === "page").webSocketDebuggerUrl)
    await new Promise((resolve, reject) => { ws.onopen = resolve; ws.onerror = reject })
    let next = 0
    const pending = new Map()
    ws.onmessage = e => {
      const m = JSON.parse(e.data)
      if (!pending.has(m.id)) return
      const { resolve, reject } = pending.get(m.id)
      pending.delete(m.id)
      if (m.error) reject(Error(m.error.message))
      else resolve(m.result)
    }
    function call(method, params) {
      return new Promise((resolve, reject) => {
        pending.set(++next, { resolve, reject })
        ws.send(JSON.stringify({ id: next, method, params }))
      })
    }
    async function evaluate(expression) {
      const r = await call("Runtime.evaluate", {expression, awaitPromise:true, returnByValue:true})
      if (r.exceptionDetails) throw Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text)
      return r.result.value
    }
    async function waitFor(expression) {
      for (let i=0; i<120; i++) {
        if (await evaluate(expression)) return
        await sleep(150)
      }
      throw Error("Missing UI: " + expression)
    }
    const slug = title => Object.keys(pages).find(s => pages[s].filePath.split("/").at(-1).startsWith(title))
    const sigma = slug("06 - نمادگذاری سیگما"), induction = slug("02 - استقرای ریاضی")
    assert(sigma && induction)
    for (const width of [390, 1280]) {
      await call("Emulation.setDeviceMetricsOverride", {width,height:850,deviceScaleFactor:1,mobile:false})
      await call("Page.navigate", {url:host + prefix + sigma})
      await waitFor('document.querySelector("[data-square-practice]")?.hidden === false')
      const test = await evaluate(`(() => {
        const q = s => document.querySelector(s)
        const guess = q("[data-answer-form] input"), form = guess.form
        guess.value = "۸"; form.requestSubmit()
        const corner = !!q("[data-cell-board] .corner") && q("[data-feedback]").textContent.includes("گوشه")
        q('[data-view="algebra"]').click()
        const both = guess.value === "۸" && q("[data-cell-board]").hidden && !q('[data-size="3"] [data-algebra]').hidden
        guess.value="7"; form.requestSubmit(); q("[data-transfer]").click()
        const transferred = q("[data-size-picker]").value === "4" && q("[data-cell-board]").hidden
        guess.value="۹"; form.requestSubmit()
        return [corner, both, transferred, q("[data-feedback]").textContent.includes("درست")]
      })()`)
      assert.deepEqual(test,[true,true,true,true],"Square interaction at " + width)
      await waitFor('!!document.querySelector(".study-shortcuts a")')
      for (const term of ["Σ", "sigma", "سیگما"]) {
        const href = await evaluate(`(() => {const i=document.querySelector(".search-container input");i.value=${JSON.stringify(term)};i.dispatchEvent(new Event("input",{bubbles:true}));return document.querySelector(".study-shortcuts a")?.hash})()`)
        assert.equal(decodeURIComponent(href), "#sigma-example")
      }
      await call("Page.navigate",{url:host+prefix+induction})
      await waitFor('document.querySelector("[data-proof-draft]")?.hidden === false')
      await evaluate(`(() => { const f=document.querySelector('[data-proof-draft] [name=step]');f.value='فرض من';f.dispatchEvent(new Event('input')) })()`)
      await call("Page.reload",{})
      await waitFor('document.querySelector("[data-proof-draft] textarea[name=step]")?.value === "فرض من"')
      console.log("Verified learning practice, proof draft and symbol search at " + width + "px")
    }
  } finally {
    ws?.close()
    const exited = chrome.exitCode === null && chrome.signalCode === null ? once(chrome, "exit") : Promise.resolve()
    chrome.kill()
    await exited
    server.close()
    await rm(profile, {recursive:true, force:true, maxRetries:3})
  }
}
