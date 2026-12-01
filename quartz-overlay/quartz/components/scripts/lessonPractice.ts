type View = "shape" | "algebra" | "none"
export function setupLessonPractice(signal: AbortSignal) {
  const square = document.querySelector<HTMLElement>("article [data-square-practice]")
  if (square) bindSquare(square, signal)
  const proof = document.querySelector<HTMLFormElement>("article [data-proof-draft]")
  if (proof) bindProof(proof, signal)
}

function bindSquare(box: HTMLElement, signal: AbortSignal) {
  const get = <T extends HTMLElement>(selector: string) => box.querySelector<T>(selector)!
  const picker = get<HTMLSelectElement>("[data-size-picker]")
  const board = get("[data-cell-board]")
  const form = get<HTMLFormElement>("[data-answer-form]")
  const guess = get<HTMLInputElement>("input")
  const feedback = get("[data-feedback]")
  const solution = get<HTMLButtonElement>("[data-solution]")
  const hint = get<HTMLButtonElement>("[data-hint]")
  const transfer = get<HTMLButtonElement>("[data-transfer]")
  const views = [...box.querySelectorAll<HTMLButtonElement>("[data-view]")]
  let size = 3
  let level = 0
  let view: View = "shape"
  let solved = false
  const on = { signal }

  function draw() {
    for (const section of box.querySelectorAll<HTMLElement>("[data-size]")) {
      section.hidden = Number(section.dataset.size) !== size
      section.querySelector<HTMLElement>("[data-algebra]")!.hidden = view !== "algebra"
      section.querySelector<HTMLElement>("[data-reason]")!.hidden = !solved
    }
    for (const button of views) button.setAttribute("aria-pressed", String(button.dataset.view === view))
    board.hidden = view !== "shape"
    board.style.setProperty("--side", String(size + 1))
    board.replaceChildren()
    for (let y = 0; y <= size; y++) {
      for (let x = 0; x <= size; x++) {
        const cell = document.createElement("i")
        cell.className = x < size && y < size ? "old" : "new"
        if (y === size && level >= 1) cell.classList.add("row")
        if (x === size && level >= 2) cell.classList.add("column")
        if (y === size && x === size && level >= 3) cell.classList.add("corner")
        board.append(cell)
      }
    }
    board.setAttribute("aria-label", "مربع با ضلع " + size + " و یک ردیف و یک ستون تازه با گوشهٔ مشترک")
  }
  function reset() {
    size = Number(picker.value)
    level = 0
    solved = false
    view = size === 3 ? "shape" : "none"
    feedback.textContent = size === 4 ? "این بار ابتدا بدون شکل دلیل بیاور." : ""
    guess.value = ""
    hint.disabled = false
    solution.hidden = transfer.hidden = true
    draw()
  }
  for (const button of views) button.addEventListener("click", () => { view = button.dataset.view as View; draw() }, on)
  picker.addEventListener("change", reset, on)
  hint.addEventListener("click", () => {
    level = Math.min(3, level + 1)
    view = "shape"
    feedback.textContent = ["", "ردیف پایین را از ابتدا تا انتها بشمار.", "اکنون ستون راست را هم بشمار. کدام خانه در هر دو ضلع است؟", "گوشهٔ مشترک فقط یک خانه است. از مجموع دو ضلع یک واحد کم کن."][level]
    hint.disabled = level === 3
    draw()
  }, on)
  form.addEventListener("submit", e => {
    e.preventDefault()
    const value = guess.value.trim().replace(/[۰-۹]/g, c => String(c.charCodeAt(0)-1776)).replace(/[٠-٩]/g, c => String(c.charCodeAt(0)-1632))
    if (!/^\d+$/.test(value)) { feedback.textContent = "تعداد خانه‌ها را با یک عدد صحیح بنویس."; return }
    const answer = Number(value)
    const right = answer === 2 * size + 1
    solution.hidden = false
    transfer.hidden = size !== 3 || !right
    if (right) feedback.textContent = "درست است. توضیح بده چرا گوشه فقط یک‌بار شمرده می‌شود."
    else if (answer === 2 * (size + 1)) {
      level = 3
      view = "shape"
      feedback.textContent = "گوشهٔ مشخص‌شده هم در ردیف است و هم در ستون. چند بار آن را شمردی؟"
    } else feedback.textContent = "فقط خانه‌های حاشیهٔ تازه را بشمار. می‌توانی یک سرنخ بگیری."
    draw()
  }, on)
  solution.addEventListener("click", () => { solved = true; level = 3; transfer.hidden = size !== 3; draw() }, on)
  transfer.addEventListener("click", () => { picker.value = "4"; reset(); guess.focus() }, on)
  reset()
  box.hidden = false
}

function bindProof(form: HTMLFormElement, signal: AbortSignal) {
  const fields = [...form.querySelectorAll("textarea")]
  const status = form.querySelector<HTMLElement>("[role=status]")!
  const key = "math2:induction:triangular:v1:"
  for (const field of fields) {
    try { field.value = localStorage.getItem(key + field.name) ?? "" } catch { /* Clipboard remains available. */ }
    field.addEventListener("input", () => {
      try { localStorage.setItem(key + field.name, field.value); status.textContent = "پیش‌نویس در این مرورگر ذخیره شد." }
      catch { status.textContent = "برای نگه‌داشتن نوشته، آن را کپی کن." }
    }, { signal })
  }
  form.addEventListener("submit", e => e.preventDefault(), { signal })
  form.querySelector("button")!.addEventListener("click", async () => {
    const parts = fields.map(field => "**" + field.labels?.[0]?.textContent?.trim() + "**\n" + (field.value || "…"))
    try { await navigator.clipboard.writeText(["# برهان جمع اعداد طبیعی", ...parts].join("\n\n")); status.textContent = "قالب برهان کپی شد." }
    catch { status.textContent = "دسترسی به کلیپ‌بورد ممکن نشد. نوشته‌ها را دستی کپی کن." }
  }, { signal })
  form.hidden = false
}
