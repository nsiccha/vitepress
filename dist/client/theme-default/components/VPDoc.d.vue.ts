declare const __VLS_template: () => {
    __VLS_Slots: {
        'doc-top'?: (props: {}) => any;
    } & {
        'aside-top'?: (props: {}) => any;
    } & {
        'aside-bottom'?: (props: {}) => any;
    } & {
        'aside-outline-before'?: (props: {}) => any;
    } & {
        'aside-outline-after'?: (props: {}) => any;
    } & {
        'aside-ads-before'?: (props: {}) => any;
    } & {
        'aside-ads-after'?: (props: {}) => any;
    } & {
        'doc-before'?: (props: {}) => any;
    } & {
        'doc-footer-before'?: (props: {}) => any;
    } & {
        'doc-after'?: (props: {}) => any;
    } & {
        'doc-bottom'?: (props: {}) => any;
    };
};
type __VLS_Slots = ReturnType<typeof __VLS_template>['__VLS_Slots'];
declare const __VLS_base: import("vue").DefineComponent<{}, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {}, string, import("vue").PublicProps, Readonly<{}> & Readonly<{}>, {}, {}, {}, {}, string, import("vue").ComponentProvideOptions, true, {}, any>;
declare const __VLS_export: __VLS_WithSlots<typeof __VLS_base, __VLS_Slots>;
declare const _default: typeof __VLS_export;
export default _default;
type __VLS_WithSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};
