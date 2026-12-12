declare const __VLS_template: () => {
    __VLS_Slots: {
        'not-found'?: (props: {}) => any;
    } & {
        'page-top'?: (props: {}) => any;
    } & {
        'page-bottom'?: (props: {}) => any;
    } & {
        'home-hero-before'?: (props: {}) => any;
    } & {
        'home-hero-info-before'?: (props: {}) => any;
    } & {
        'home-hero-info'?: (props: {}) => any;
    } & {
        'home-hero-info-after'?: (props: {}) => any;
    } & {
        'home-hero-actions-after'?: (props: {}) => any;
    } & {
        'home-hero-actions-before-actions'?: (props: {}) => any;
    } & {
        'home-hero-image'?: (props: {}) => any;
    } & {
        'home-hero-after'?: (props: {}) => any;
    } & {
        'home-features-before'?: (props: {}) => any;
    } & {
        'home-features-after'?: (props: {}) => any;
    } & {
        'doc-top'?: (props: {}) => any;
    } & {
        'doc-bottom'?: (props: {}) => any;
    } & {
        'doc-footer-before'?: (props: {}) => any;
    } & {
        'doc-before'?: (props: {}) => any;
    } & {
        'doc-after'?: (props: {}) => any;
    } & {
        'aside-top'?: (props: {}) => any;
    } & {
        'aside-outline-before'?: (props: {}) => any;
    } & {
        'aside-outline-after'?: (props: {}) => any;
    } & {
        'aside-ads-before'?: (props: {}) => any;
    } & {
        'aside-ads-after'?: (props: {}) => any;
    } & {
        'aside-bottom'?: (props: {}) => any;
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
