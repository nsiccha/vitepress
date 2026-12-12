declare const __VLS_template: () => {
    __VLS_Slots: {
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
