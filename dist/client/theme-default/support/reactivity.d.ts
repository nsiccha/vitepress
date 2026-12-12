import { ComputedRef } from "vue";
export declare function smartComputed<T>(getter: () => T, comparator?: (newValue: T, oldValue: T) => boolean): ComputedRef<T>;