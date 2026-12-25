/**
 * カスタム要素を使う部品で、要素を作る前に呼ぶ。
 * Safari（WebKit）では、ページの中で一度も customElements に触れないうちに作った要素は、
 * あとからスクリプトを読み込んでも動き始めない
 */
export function prepareCustomElements() {
    globalThis.customElements?.get("dads-");
}
