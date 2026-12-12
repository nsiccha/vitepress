import { Router, useRoute, useRouter } from "./app/router.js";
import { Route, VitePressData, escapeHtml, inBrowser } from "./shared.js";
import { EnhanceAppContext, Theme } from "./app/theme.js";
import { HeadConfig, Header, PageData, PageData as PageData$1, SiteData } from "../../types/shared.js";
import { ClientOnly } from "./app/components/ClientOnly.js";
import { Content } from "./app/components/Content.js";
import { useIcon } from "./app/composables/icon.js";
import { dataSymbol, useData } from "./app/data.js";
import { defineClientComponent, onContentUpdated, withBase } from "./app/utils.js";
declare module 'vue' {
  interface GlobalComponents {
    ClientOnly: typeof ClientOnly;
    Content: typeof Content;
  }
  interface ComponentCustomProperties {
    $frontmatter: PageData$1['frontmatter'];
    $params: PageData$1['params'];
  }
}
export { ClientOnly, Content, type EnhanceAppContext, type HeadConfig, type Header, type PageData, type Route, type Router, type SiteData, type Theme, type VitePressData, escapeHtml as _escapeHtml, dataSymbol, defineClientComponent, inBrowser, onContentUpdated, useData, useIcon, useRoute, useRouter, withBase };