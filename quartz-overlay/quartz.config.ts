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
    pageTitle: "Math 2.0 — نقشهٔ دانش",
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
          light: "#fff8ed",
          lightgray: "#ebdce6",
          gray: "#8a6f86",
          darkgray: "#4d3a4e",
          dark: "#32263a",
          secondary: "#653b82",
          tertiary: "#a24076",
          highlight: "#efb6d333",
          textHighlight: "#f5bad9",
        },
        darkMode: {
          light: "#211827",
          lightgray: "#48354e",
          gray: "#a58ba7",
          darkgray: "#e6d6e9",
          dark: "#fcf0ff",
          secondary: "#dfb3fa",
          tertiary: "#f5a9d3",
          highlight: "#efb6d333",
          textHighlight: "#854769",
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
      PersianTypography(),
      Plugin.Description(),
    ],
    filters: [],
    emitters: [
      Plugin.AliasRedirects(),
      Plugin.ComponentResources(),
      Plugin.ContentPage(),
      Plugin.FolderPage({
        beforeBody: [],
        sort: (a, b) => (a.slug ?? "").localeCompare(b.slug ?? "", "fa", { numeric: true }),
      }),
      Plugin.TagPage(),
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
