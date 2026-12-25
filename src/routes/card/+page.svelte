<script lang="ts">
  import {
    Button,
    CardExample1,
    CardExample2,
    CardExample3,
    CardExample4,
    CardExample5,
    CardExample6,
  } from "#lib";

  const image = { src: "/images/slide-1.svg", alt: "山と太陽の絵", width: 480, height: 270 };
  let checked = $state(false);
</script>

{#snippet menu()}
  <button type="button" aria-label="メニュー">
    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentcolor" aria-hidden="true">
      <circle cx="12" cy="4.5" r="1.5" />
      <circle cx="12" cy="12" r="1.5" />
      <circle cx="12" cy="19.5" r="1.5" />
    </svg>
  </button>
{/snippet}

{#snippet actions()}
  <li><Button size="sm" variant="outline">共有する</Button></li>
  <li><Button size="sm">申し込む</Button></li>
{/snippet}

<ul class="dads-card-example-1-list">
  <li>
    <CardExample1 href="/" heading="富良野のラベンダー畑">
      {#snippet icon()}
        <svg width="64" height="64" viewBox="0 0 24 24" fill="#fff" aria-hidden="true">
          <path d="M11 5h2v6h6v2h-6v6h-2v-6H5v-2h6z" />
        </svg>
      {/snippet}
      北海道。7月が見頃です。
    </CardExample1>
  </li>
</ul>

<CardExample2 heading="河口湖のラベンダー" {image} {menu} link={{ href: "/", label: "詳しく見る" }}>
  山梨県。6月下旬から咲きます。
</CardExample2>

<CardExample3
  href="/"
  heading="ラベンダーの育て方"
  label="園芸"
  avatar={{ src: "/images/avatar.svg", alt: "著者のアイコン" }}
  {image}
  {actions}
>
  水やりの回数と、剪定の時期をまとめました。
</CardExample3>

<CardExample4 heading="たんばらラベンダーパーク" {menu} {actions}>
  <img {...image} alt={image.alt} />
</CardExample4>

<CardExample5 href="/" heading="ラベンダーの摘み取り体験" {image} month={7} day={12} label="イベント" {actions}>
  所要時間は40分です。道具は貸し出します。
</CardExample5>

<CardExample6 heading="摘み取り体験コース" {image} bind:checked>所要時間は40分です。</CardExample6>
<output>{checked ? "選んだ" : "選んでいない"}</output>
