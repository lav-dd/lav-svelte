<script lang="ts">
  /* Textareaの中でだけ使う。待ち時間と文は、lav-cssの textarea-counter.js に合わせている */
  interface Props {
    value: string | null | undefined;
    max: number;
    textarea: HTMLTextAreaElement | null | undefined;
  }

  let { value, max, textarea }: Props = $props();

  const count = $derived(value?.length ?? 0);
  const remaining = $derived(max - count);
  const exceeded = $derived(remaining < 0);

  let polite = $state("");
  let assertive = $state("");
  let announced: number | undefined;

  $effect(() => {
    textarea?.setCustomValidity(exceeded ? `${-remaining}文字超過しています` : "");
    return () => textarea?.setCustomValidity("");
  });

  $effect(() => {
    const current = remaining;
    // 最初の表示では読み上げない
    const isFirst = announced === undefined;
    announced = current;
    if (isFirst) return;

    polite = "";
    assertive = "";
    const wait = current < 0 ? 100 : Math.max(1, Math.log10(Math.max(1, current))) * 1000 + 100;
    const timer = setTimeout(() => {
      if (current < 0) assertive = `${-current}文字超過`;
      else polite = `残り${current}文字`;
    }, wait);
    return () => clearTimeout(timer);
  });
</script>

<span class="dads-textarea__counter" data-exceeded={exceeded ? "" : undefined}>
  <span class="dads-u-visually-hidden" aria-live="assertive">{assertive}</span>
  <span class="dads-u-visually-hidden" aria-live="polite">{polite}</span>
  <span>{count} / {max}</span>
</span>
