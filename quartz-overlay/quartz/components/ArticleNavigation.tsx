import type { FullSlug } from "../util/path"
import { resolveRelative } from "../util/path"
import { navigationLabel } from "../util/navigationLabel"
import type { QuartzComponent } from "./types"

export default function ArticleNavigation(position: "top" | "bottom"): QuartzComponent {
  return ({ fileData, allFiles }) => {
    const slug = fileData.slug
    if (!slug || slug.endsWith("/index")) return null

    const cluster = slug.split("/")[0]
    const ordered = allFiles
      .filter(page => page.slug?.startsWith(cluster + "/") && !page.slug.endsWith("/index"))
      .sort((a, b) => a.slug!.localeCompare(b.slug!, "fa", { numeric: true }))
    const index = ordered.findIndex(page => page.slug === slug)
    if (index < 0) return null
    const previous = ordered[index - 1]
    const next = ordered[index + 1]
    if (!previous && !next) return null

    return <nav class={`article-neighbors article-neighbors-${position}`}
      aria-label={position === "top" ? "مقاله‌های مجاور، بالای متن" : "مقاله‌های مجاور، پایین متن"}>
      {previous && <a class="internal" rel="prev" href={resolveRelative(slug, previous.slug as FullSlug)}>
        <span>مقالهٔ قبلی</span><bdi>{navigationLabel(previous.frontmatter?.title ?? previous.slug!).primary}</bdi>
      </a>}
      {next && <a class="internal" rel="next" href={resolveRelative(slug, next.slug as FullSlug)}>
        <span>مقالهٔ بعدی</span><bdi>{navigationLabel(next.frontmatter?.title ?? next.slug!).primary}</bdi>
      </a>}
    </nav>
  }
}
