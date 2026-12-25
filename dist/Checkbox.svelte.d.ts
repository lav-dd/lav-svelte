import type { Snippet } from "svelte";
import type { HTMLInputAttributes } from "svelte/elements";
declare function $$render<T>(): {
    props: Omit<HTMLInputAttributes, "type" | "children" | "value" | "size"> & {
        checked?: boolean;
        /** 選んだ項目のvalueの配列。同じ配列を渡したチェックボックスが、1つのグループになる */
        group?: T[];
        value?: T;
        indeterminate?: boolean;
        size?: "lg" | "md" | "sm";
        ref?: HTMLInputElement | null;
        /** ラベル。書かないときは aria-label を付ける */
        children?: Snippet;
    };
    exports: {};
    bindings: "checked" | "group" | "indeterminate" | "ref";
    slots: {};
    events: {};
};
declare class __sveltets_Render<T> {
    props(): ReturnType<typeof $$render<T>>['props'];
    events(): ReturnType<typeof $$render<T>>['events'];
    slots(): ReturnType<typeof $$render<T>>['slots'];
    bindings(): "checked" | "group" | "indeterminate" | "ref";
    exports(): {};
}
interface $$IsomorphicComponent {
    new <T>(options: import('svelte').ComponentConstructorOptions<ReturnType<__sveltets_Render<T>['props']>>): import('svelte').SvelteComponent<ReturnType<__sveltets_Render<T>['props']>, ReturnType<__sveltets_Render<T>['events']>, ReturnType<__sveltets_Render<T>['slots']>> & {
        $$bindings?: ReturnType<__sveltets_Render<T>['bindings']>;
    } & ReturnType<__sveltets_Render<T>['exports']>;
    <T>(internal: unknown, props: ReturnType<__sveltets_Render<T>['props']> & {}): ReturnType<__sveltets_Render<T>['exports']>;
    z_$$bindings?: ReturnType<__sveltets_Render<any>['bindings']>;
}
declare const Checkbox: $$IsomorphicComponent;
type Checkbox<T> = InstanceType<typeof Checkbox<T>>;
export default Checkbox;
