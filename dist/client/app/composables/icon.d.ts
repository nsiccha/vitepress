import { ComputedRef, MaybeRefOrGetter } from "vue";
/**
 * Resolves an icon name (`collection:name`, e.g. `simple-icons:github`) to
 * its `vpi-<collection>-<name>` class. During SSR the name is registered so
 * the build emits its CSS rule; in dev the SVG is served on demand and
 * applied to `el` inline.
 */
export declare function useIcon(icon: MaybeRefOrGetter<string | {
  svg: string;
} | undefined>, el?: MaybeRefOrGetter<HTMLElement | null>): ComputedRef<string | undefined>;