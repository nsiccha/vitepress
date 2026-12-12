import { InjectionKey, Ref } from "vue";
import { Route, SiteData, VitePressData } from "../shared.js";
export declare const dataSymbol: InjectionKey<VitePressData>;
export declare const siteDataRef: Ref<SiteData>;
export declare function initData(route: Route): VitePressData;
export declare function useData<T = any>(): VitePressData<T>;
export type { VitePressData };