import { PageLayout, SharedLayout } from "./quartz/cfg"
import * as Component from "./quartz/components"
import ArticleNavigation from "./quartz/components/ArticleNavigation"
import CourseContext from "./quartz/components/CourseContext"
import ReviewPanel from "./quartz/components/ReviewPanel"

const sidebar = [
  Component.PageTitle(),
  Component.MobileOnly(Component.Spacer()),
  Component.Flex({ components: [
    { Component: Component.Search(), grow: true },
    { Component: Component.Darkmode() },
    { Component: Component.ReaderMode() },
  ] }),
  Component.Explorer({
    folderClickBehavior: "collapse",
    filterFn: node => !["tags", "review"].includes(node.slugSegment),
    sortFn: (a, b) => a.slugSegment.localeCompare(b.slugSegment, "fa", { numeric: true }),
  }),
]
const heading = [
  Component.ConditionalRender({
    component: Component.Breadcrumbs({ showCurrentPage: false }),
    condition: page => page.fileData.slug !== "index",
  }),
  Component.ArticleTitle(),
]
export const sharedPageComponents: SharedLayout = {
  head: Component.Head(),
  header: [],
  afterBody: [ArticleNavigation("bottom"), Component.TagList(), ReviewPanel],
  footer: Component.Footer({ links: {
    GitHub: "https://github.com/F1uxionF1uent/Math-2.0-MOC",
  } }),
}
export const defaultContentPageLayout: PageLayout = {
  beforeBody: [...heading, ArticleNavigation("top"), CourseContext],
  left: sidebar,
  right: [Component.DesktopOnly(Component.TableOfContents()), Component.Graph(), Component.Backlinks()],
}
export const defaultListPageLayout: PageLayout = {
  beforeBody: heading,
  left: sidebar,
  right: [],
}
