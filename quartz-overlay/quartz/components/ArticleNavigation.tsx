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

    const neighbors = [
      { page: previous, relation: "prev", label: "صفحهٔ قبل", arrow: "→" },
      { page: next, relation: "next", label: "صفحهٔ بعد", arrow: "←" },
    ]

    return (
      <nav
        class={`article-neighbors article-neighbors-${position}`}
        dir="rtl"
        aria-label={position === "top" ? "مقاله‌های مجاور، بالای متن" : "مقاله‌های مجاور، پایین متن"}
      >
        {neighbors.map(({ page, relation, label, arrow }) => {
          if (!page?.slug) return null
          const title = navigationLabel(page.frontmatter?.title ?? page.slug).primary

          return (
            <a
              key={relation}
              class="internal"
              rel={relation}
              href={resolveRelative(slug, page.slug as FullSlug)}
              aria-label={`${label}، ${title}`}
              title={title}
            >
              <span aria-hidden="true">{arrow}</span>
              <bdi>{title}</bdi>
            </a>
          )
        })}
      </nav>
    )
  }
}
