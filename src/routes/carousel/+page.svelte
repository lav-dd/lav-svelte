<script lang="ts">
  import { Button, Carousel } from "#lib";

  const picture = (color: string) =>
    `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 9"><path fill="${color}" d="M0 0h16v9H0z"/><circle cx="8" cy="4.5" r="3" fill="#fff" opacity=".6"/></svg>`)}`;
  const slide = (alt: string, color: string) => ({
    src: picture(color),
    alt,
    width: 960,
    height: 540,
    href: "/carousel",
  });
  const flowers = [
    slide("紫の花", "#6d3fd9"),
    slide("青い花", "#3f7bd9"),
    slide("赤い花", "#d93f6d"),
  ];
  const trees = [slide("緑の木", "#3f9d5a"), slide("茶色の木", "#8a5a34")];

  let slides = $state.raw(flowers);
  let index = $state(0);
</script>

<div class="row">
  <Button onclick={() => (index = 2)}>3枚目を出す</Button>
  <Button variant="outline" onclick={() => (slides = trees)}>木の絵に替える</Button>
  <output>{index}</output>
</div>

<Carousel heading="おすすめ" {slides} bind:index style="width: 100%" />
<Carousel label="1枚だけ" slides={trees.slice(0, 1)} style="width: 20rem" />

<style>
  .row {
    display: flex;
    align-items: center;
    gap: 0.75rem;
  }
</style>
