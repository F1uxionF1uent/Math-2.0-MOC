import { AtlasContent } from "./quartz/plugins/transformers/atlasContent"
import { QuartzConfig } from "./quartz/cfg"
import { PersianTypography } from "./quartz/plugins/transformers/persianTypography"
import * as Plugin from "./quartz/plugins"

/**
 * Quartz 4 Configuration
 *
 * See https://quartz.jzhao.xyz/configuration for more information.
 */
const config: QuartzConfig = {
  configuration: {
    pageTitle: "اطلس Math 2.0",
    pageTitleSuffix: "",
    enableSPA: true,
    enablePopovers: true,
    analytics: null,
    locale: "fa-IR",
    baseUrl: "f1uxionf1uent.github.io/Math-2.0-MOC",
    ignorePatterns: ["private", "templates", ".obsidian"],
    defaultDateType: "modified",
    theme: {
      fontOrigin: "local",
      cdnCaching: true,
      typography: {
        header: "Estedad",
        body: "Estedad",
        code: "monospace",
      },
      colors: {
        lightMode: {
          light: "#ffffff",
          lightgray: "#dce5f2",
          gray: "#526580",
          darkgray: "#263853",
          dark: "#071225",
          secondary: "#102e5a",
          tertiary: "#174b86",
          highlight: "#224f8620",
          textHighlight: "#c8ddf5",
        },
        darkMode: {
          light: "#000000",
          lightgray: "#162a47",
          gray: "#9aadc7",
          darkgray: "#dce9fb",
          dark: "#ffffff",
          secondary: "#a4caff",
          tertiary: "#d7e8ff",
          highlight: "#17437460",
          textHighlight: "#234b7a",
        },
      },
    },
  },
  plugins: {
    transformers: [
      Plugin.FrontMatter(),
      Plugin.CreatedModifiedDate({
        priority: ["frontmatter", "filesystem"],
      }),
      Plugin.SyntaxHighlighting({
        theme: {
          light: "github-light",
          dark: "github-dark",
        },
        keepBackground: false,
      }),
      Plugin.ObsidianFlavoredMarkdown({ enableInHtmlEmbed: false, mermaid: true }),
      Plugin.GitHubFlavoredMarkdown(),
      Plugin.TableOfContents(),
      Plugin.CrawlLinks({ markdownLinkResolution: "shortest" }),
      Plugin.Latex({ renderEngine: "katex" }),
      AtlasContent(),
      PersianTypography(),
      Plugin.Description(),
    ],
    filters: [],
    emitters: [
      Plugin.AliasRedirects(),
      Plugin.ComponentResources(),
      Plugin.ContentPage(),
      Plugin.FolderPage({
        sort: (a, b) => (a.slug ?? "").localeCompare(b.slug ?? "", "fa", { numeric: true }),
      }),
      Plugin.TagPage({ sort: (a, b) => (a.slug ?? "").localeCompare(b.slug ?? "", "fa", { numeric: true }) }),
      Plugin.ContentIndex({
        enableSiteMap: true,
        enableRSS: true,
      }),
      Plugin.Assets(),
      Plugin.Static(),
      Plugin.Favicon(),
      Plugin.NotFoundPage(),

    ],
  },
}

export default config
