import type { HTMLAttributes } from "svelte/elements";
interface Props extends HTMLAttributes<HTMLDListElement> {
    /** customのときは、DescriptionListItemのmarkerに番号などを渡す */
    marker?: "bullet" | "custom";
}
declare const DescriptionList: import("svelte").Component<Props, {}, "">;
type DescriptionList = ReturnType<typeof DescriptionList>;
export default DescriptionList;
