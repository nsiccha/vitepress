import MiniSearch from "minisearch";
import { DefaultTheme } from "vitepress/theme";
/**
 * Loads a serialized local search index with the same options that were used
 * to build it (functions are not serialized) plus the default search options.
 */
export declare function loadLocalSearchIndex<T = Record<string, any>>(json: string, miniSearch?: DefaultTheme.MiniSearchOptions): MiniSearch<T>;