import { type Snippet } from "svelte";
import type { HTMLAttributes } from "svelte/elements";
declare function $$render<Item extends {
    id: string;
    label: string;
}>(): {
    props: Omit<HTMLAttributes<HTMLElement>, "title" | "children" | "onchange"> & {
        /** タブ全体の名前。読み上げに使う */
        label: string;
        /** 並べるタブ。id はこの中で重ならない値にする */
        tabs: Item[];
        /** 選んでいるタブの id。bind:selected で受け渡す。書かなければ最初のタブ */
        selected?: string;
        /** タブの位置 */
        position?: "top" | "bottom" | "left" | "right";
        /**
         * タブの間を移るキー。arrowは管理画面などのアプリ、tabは読みもののページに向く。
         * tabでは、切り替えたあとパネルの見出しにフォーカスが移る
         */
        keys?: "arrow" | "tab";
        /** keysがtabのとき、パネルに入る見出しの段階。見出しは読み上げだけに使う */
        headingLevel?: 2 | 3 | 4 | 5 | 6;
        /** keysがarrowのとき、manualでは、矢印キーで移ったあとEnterかスペースで切り替える */
        activation?: "auto" | "manual";
        /** 切り替えたあとに呼ぶ */
        onchange?: (id: string) => void;
        /** パネルの中身。タブごとに呼ばれる */
        panel: Snippet<[Item]>;
    };
    exports: {};
    bindings: "selected";
    slots: {};
    events: {};
};
declare class __sveltets_Render<Item extends {
    id: string;
    label: string;
}> {
    props(): ReturnType<typeof $$render<Item>>['props'];
    events(): ReturnType<typeof $$render<Item>>['events'];
    slots(): ReturnType<typeof $$render<Item>>['slots'];
    bindings(): "selected";
    exports(): {};
}
interface $$IsomorphicComponent {
    new <Item extends {
        id: string;
        label: string;
    }>(options: import('svelte').ComponentConstructorOptions<ReturnType<__sveltets_Render<Item>['props']>>): import('svelte').SvelteComponent<ReturnType<__sveltets_Render<Item>['props']>, ReturnType<__sveltets_Render<Item>['events']>, ReturnType<__sveltets_Render<Item>['slots']>> & {
        $$bindings?: ReturnType<__sveltets_Render<Item>['bindings']>;
    } & ReturnType<__sveltets_Render<Item>['exports']>;
    <Item extends {
        id: string;
        label: string;
    }>(internal: unknown, props: ReturnType<__sveltets_Render<Item>['props']> & {}): ReturnType<__sveltets_Render<Item>['exports']>;
    z_$$bindings?: ReturnType<__sveltets_Render<any>['bindings']>;
}
declare const Tab: $$IsomorphicComponent;
type Tab<Item extends {
    id: string;
    label: string;
}> = InstanceType<typeof Tab<Item>>;
export default Tab;
