import { PageLayout, SharedLayout } from "./quartz/cfg"
import ArticleNavigation from "./quartz/components/ArticleNavigation"
import * as Component from "./quartz/components"

const curriculumExplorer = Component.Explorer({
  folderClickBehavior: "collapse",
  sortFn: (a, b) => a.slugSegment.localeCompare(b.slugSegment, "fa", { numeric: true }),
})

// components shared across all pages
export const sharedPageComponents: SharedLayout = {
  head: Component.Head(),
  header: [],
  afterBody: [ArticleNavigation("bottom")],
  footer: Component.Footer({
    links: {
      GitHub: "https://github.com/F1uxionF1uent/Math-2.0-MOC",
    },
  }),
}

// components for pages that display a single page (e.g. a single note)
export const defaultContentPageLayout: PageLayout = {
  beforeBody: [
    Component.ConditionalRender({
      component: Component.Breadcrumbs({ showCurrentPage: false }),
      condition: (page) => page.fileData.slug !== "index",
    }),
    Component.ArticleTitle(),
    ArticleNavigation("top"),
    Component.TagList(),
  ],
  left: [
    Component.PageTitle(),
    Component.MobileOnly(Component.Spacer()),
    Component.Flex({
      components: [
        {
          Component: Component.Search(),
          grow: true,
        },
        { Component: Component.Darkmode() },
        { Component: Component.ReaderMode() },
      ],
    }),
    curriculumExplorer,
  ],
  right: [
    Component.Graph(),
    Component.DesktopOnly(Component.TableOfContents()),
    Component.Backlinks(),
  ],
}

// components for pages that display lists of pages  (e.g. tags or folders)
export const defaultListPageLayout: PageLayout = {
  beforeBody: [Component.Breadcrumbs({ showCurrentPage: false }), Component.ArticleTitle()],
  left: [
    Component.PageTitle(),
    Component.MobileOnly(Component.Spacer()),
    Component.Flex({
      components: [
        {
          Component: Component.Search(),
          grow: true,
        },
        { Component: Component.Darkmode() },
      ],
    }),
    curriculumExplorer,
  ],
  right: [],
}
