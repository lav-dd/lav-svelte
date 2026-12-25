/** 同じタブで移動するリンクのクリックか。ページを読み直さずに移動するアプリで、開いた面を閉じるのに使う */
export function isLeaving(event: MouseEvent) {
  if (event.defaultPrevented || event.button !== 0) return false;
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return false;
  const link = (event.target as Element).closest<HTMLAnchorElement>("a[href]");
  return (
    !!link && !link.hasAttribute("download") && (link.target === "" || link.target === "_self")
  );
}
