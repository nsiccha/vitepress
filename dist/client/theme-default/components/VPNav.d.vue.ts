declare const __VLS_template: () => {
    __VLS_Slots: {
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
