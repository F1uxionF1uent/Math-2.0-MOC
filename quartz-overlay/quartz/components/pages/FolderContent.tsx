import { Root } from "hast"
import { htmlToJsx } from "../../util/jsx"
import { trieFromAllFiles } from "../../util/ctx"
import { resolveRelative } from "../../util/path"
import { persianNumbers } from "../../util/persianNumbers"
import { navigationLabel } from "../../util/navigationLabel"
import type { QuartzComponent, QuartzComponentConstructor } from "../types"
import type { SortFn } from "../PageList"

export default ((opts?: { sort?: SortFn; showSubfolders?: boolean; showFolderCount?: boolean }) => {
  const FolderContent: QuartzComponent = (props) => {
    const { ctx, fileData, allFiles, tree } = props
    const slug = fileData.slug!
    const trie = ctx.trie ??= trieFromAllFiles(allFiles)
    const folder = trie.findNode(slug.split("/"))
    if (!folder) return null
    const heading = navigationLabel(folder.displayName)
    const pages = folder.children.filter(n => !n.isFolder || opts?.showSubfolders !== false)
    const compare = opts?.sort
    pages.sort((a, b) => compare ? compare(a.data ?? {slug:a.slug}, b.data ?? {slug:b.slug}) :
      a.slugSegment.localeCompare(b.slugSegment, "fa", { numeric: true }))
    return <section class="folder-directory popover-hint">
      <a class="directory-up internal" href="../">↑ یک سطح بالاتر</a>
      <h1 dir="auto">{heading.primary}</h1>
      {heading.english && <p class="directory-english" lang="en" dir="ltr">{heading.english}</p>}
      {(tree as Root).children.length > 0 && <article>{htmlToJsx(fileData.filePath!, tree)}</article>}
      {opts?.showFolderCount !== false && <p class="directory-count">{pages.length.toLocaleString("fa-IR")} مدخل</p>}
      <ul class="directory-entries">{pages.map(node => {
        const label = navigationLabel(node.displayName)
        const gate = /^دروازه[ٔ‌ ]+ورود/.test(label.primary)
        const sequence = node.slugSegment.match(/^([0-9۰-۹]+)---/)?.[1]
        return <li key={node.slug}><a href={resolveRelative(slug, node.slug)} class="internal directory-link">
          <span class="directory-sequence" aria-hidden="true">{label.number || (sequence ? persianNumbers(sequence) : "·")}</span>
          <span class="directory-name" dir="auto">{gate ? "راهنمای ورود به این بخش" : label.primary}</span>
          <span class="directory-arrow" aria-hidden="true">‹</span>
        </a></li>
      })}</ul>
    </section>
  }
  return FolderContent
}) satisfies QuartzComponentConstructor
