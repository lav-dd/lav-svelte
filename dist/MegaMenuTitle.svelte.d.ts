type Props = {
    heading: string;
    description?: string;
    /** まとめのページへのリンク */
    link?: {
        label: string;
        href: string;
    };
};
declare const MegaMenuTitle: import("svelte").Component<Props, {}, "">;
type MegaMenuTitle = ReturnType<typeof MegaMenuTitle>;
export default MegaMenuTitle;
