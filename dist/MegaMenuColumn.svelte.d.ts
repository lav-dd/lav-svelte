declare const MegaMenuColumn: import("svelte").Component<Pick<Omit<import("svelte/elements").HTMLAttributes<HTMLElement>, "title" | "children" | "onchange"> & {
    heading?: string;
    headingLevel?: 2 | 3 | 4 | 5 | 6;
    variant?: import("./MenuList.svelte").MenuListVariant;
    size?: import("./MenuList.svelte").MenuListSize;
    children: import("svelte").Snippet;
}, "children" | "heading">, {}, "">;
type MegaMenuColumn = ReturnType<typeof MegaMenuColumn>;
export default MegaMenuColumn;
