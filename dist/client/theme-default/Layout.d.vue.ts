declare const __VLS_template: () => {
    __VLS_Slots: {
        'layout-top'?: (props: {}) => any;
    } & {
        'nav-bar-title-before'?: (props: {}) => any;
    } & {
        'nav-bar-title-after'?: (props: {}) => any;
    } & {
        'nav-bar-content-before'?: (props: {}) => any;
    } & {
        'nav-bar-content-after'?: (props: {}) => any;
    } & {
        'nav-screen-content-before'?: (props: {}) => any;
    } & {
        'nav-screen-content-after'?: (props: {}) => any;
    } & {
        'sidebar-nav-before'?: (props: {}) => any;
    } & {
        'sidebar-nav-after'?: (props: {}) => any;
    } & {
        'page-top'?: (props: {}) => any;
    } & {
        'page-bottom'?: (props: {}) => any;
    } & {
        'not-found'?: (props: {}) => any;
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
        'doc-footer-before'?: (props: {}) => any;
    } & {
        'doc-before'?: (props: {}) => any;
    } & {
        'doc-after'?: (props: {}) => any;
    } & {
        'doc-top'?: (props: {}) => any;
    } & {
        'doc-bottom'?: (props: {}) => any;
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
        'layout-bottom'?: (props: {}) => any;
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
