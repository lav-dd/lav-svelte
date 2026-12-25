<script lang="ts">
  import { Calendar } from "#lib";

  let value = $state("2027-01-15");
  let max = $state("2027-03-20");
</script>

<Calendar min="2027-01-10" {max} bind:value />
<output>{value}</output>
<button type="button" onclick={() => (value = "2027-02-03")}>2月3日にする</button>
<button type="button" onclick={() => (max = "2027-04-30")}>4月まで広げる</button>
