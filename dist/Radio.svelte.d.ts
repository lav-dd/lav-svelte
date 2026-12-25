import type { Snippet } from "svelte";
import type { HTMLInputAttributes } from "svelte/elements";
declare function $$render<T>(): {
    props: Omit<HTMLInputAttributes, "type" | "children" | "value" | "checked" | "size"> & {
        /** 選んだ項目のvalue。同じ変数を渡したラジオボタンが、1つのグループになる */
        group?: T;
        value: T;
        size?: "lg" | "md" | "sm";
        ref?: HTMLInputElement | null;
        /** ラベル。書かないときは aria-label を付ける */
        children?: Snippet;
    };
    exports: {};
    bindings: "group" | "ref";
    slots: {};
    events: {};
};
declare class __sveltets_Render<T> {
    props(): ReturnType<typeof $$render<T>>['props'];
    events(): ReturnType<typeof $$render<T>>['events'];
    slots(): ReturnType<typeof $$render<T>>['slots'];
    bindings(): "group" | "ref";
    exports(): {};
}
interface $$IsomorphicComponent {
    new <T>(options: import('svelte').ComponentConstructorOptions<ReturnType<__sveltets_Render<T>['props']>>): import('svelte').SvelteComponent<ReturnType<__sveltets_Render<T>['props']>, ReturnType<__sveltets_Render<T>['events']>, ReturnType<__sveltets_Render<T>['slots']>> & {
        $$bindings?: ReturnType<__sveltets_Render<T>['bindings']>;
    } & ReturnType<__sveltets_Render<T>['exports']>;
    <T>(internal: unknown, props: ReturnType<__sveltets_Render<T>['props']> & {}): ReturnType<__sveltets_Render<T>['exports']>;
    z_$$bindings?: ReturnType<__sveltets_Render<any>['bindings']>;
}
declare const Radio: $$IsomorphicComponent;
type Radio<T> = InstanceType<typeof Radio<T>>;
export default Radio;
