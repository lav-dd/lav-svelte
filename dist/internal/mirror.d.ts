/**
 * lav-cssのスクリプトが書き換える属性や文字を見張り、変わったら知らせる。
 * 開閉の動きはlav-css側が持つので、Svelte側の値はそれに合わせる
 */
export declare function watch(node: Node, options: MutationObserverInit, onchange: () => void): () => void;
