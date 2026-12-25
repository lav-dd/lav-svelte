<script lang="ts">
  type Props = {
    heading: string;
    description?: string;
    /** まとめのページへのリンク */
    link?: { label: string; href: string };
  };

  let { heading, description, link }: Props = $props();
</script>

<div class="dads-mega-menu__title">
  <h2 class="dads-mega-menu__heading">{heading}</h2>
  {#if description}
    <p class="dads-mega-menu__description">{description}</p>
  {/if}
  {#if link}
    <p class="dads-mega-menu__parent-link">
      <a class="dads-link" href={link.href}>{link.label}</a>
    </p>
  {/if}
</div>
