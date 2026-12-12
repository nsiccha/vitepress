import { DefaultTheme } from "vitepress/theme";
import { ComputedRef, InjectionKey } from "vue";
export declare function useLayout(): DefaultTheme.Layout;
interface RegisterWatchersOptions {
  closeSidebar: () => void;
}
export declare function registerWatchers({ closeSidebar }: RegisterWatchersOptions): void;
export interface LayoutInfo {
  heroImageSlotExists: ComputedRef<boolean>;
}
export declare const layoutInfoInjectionKey: InjectionKey<LayoutInfo>;
export {};