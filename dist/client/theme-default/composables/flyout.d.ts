import { TemplateRef } from "vue";
interface UseFlyoutOptions {
  el: TemplateRef<HTMLElement>;
  onFocus?(): void;
  onBlur?(): void;
}
export declare const focusedElement: import("vue").Ref<HTMLElement | undefined, HTMLElement | undefined>;
export declare function useFlyout(options: UseFlyoutOptions): Readonly<import("vue").Ref<boolean, boolean>>;
export {};