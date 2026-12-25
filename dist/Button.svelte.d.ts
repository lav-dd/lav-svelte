import type { HTMLAnchorAttributes, HTMLButtonAttributes } from "svelte/elements";
type Props = {
    variant?: "solid-fill" | "outline" | "text";
    size?: "lg" | "md" | "sm" | "xs";
    disabled?: boolean;
} & (({
    href: string;
} & Omit<HTMLAnchorAttributes, "href">) | ({
    href?: undefined;
} & Omit<HTMLButtonAttributes, "disabled">));
declare const Button: import("svelte").Component<Props, {}, "">;
type Button = ReturnType<typeof Button>;
export default Button;
