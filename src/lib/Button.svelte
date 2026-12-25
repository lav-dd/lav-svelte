<script lang="ts">
  import type { HTMLAnchorAttributes, HTMLButtonAttributes } from "svelte/elements";

  type Props = {
    variant?: "solid-fill" | "outline" | "text";
    size?: "lg" | "md" | "sm" | "xs";
    disabled?: boolean;
  } & (
    | ({ href: string } & Omit<HTMLAnchorAttributes, "href">)
    | ({ href?: undefined } & Omit<HTMLButtonAttributes, "disabled">)
  );

  let {
    variant = "solid-fill",
    size = "md",
    disabled = false,
    href,
    class: className,
    children,
    ...rest
  }: Props = $props();
</script>

{#if href !== undefined}
  <!-- リンクにはdisabledがないので、無効のときはhrefを外す -->
  <a
    {...rest as HTMLAnchorAttributes}
    class={["dads-button", className]}
    href={disabled ? undefined : href}
    role={disabled ? "link" : rest.role}
    aria-disabled={disabled ? "true" : undefined}
    data-type={variant}
    data-size={size}
  >
    {@render children?.()}
  </a>
{:else}
  <button
    type="button"
    {...rest as HTMLButtonAttributes}
    class={["dads-button", className]}
    {disabled}
    data-type={variant}
    data-size={size}
  >
    {@render children?.()}
  </button>
{/if}
