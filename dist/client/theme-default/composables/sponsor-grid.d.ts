import { TemplateRef } from "vue";
export type GridSetting = { [size in GridSize]: [number, number][]; };
export type GridSize = 'xmini' | 'mini' | 'small' | 'medium' | 'big';
export interface UseSponsorsGridOptions {
  el: TemplateRef<HTMLElement>;
  size?: GridSize;
}
export declare function useSponsorsGrid({ el, size }: UseSponsorsGridOptions): void;