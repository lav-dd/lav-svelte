<script lang="ts">
  import { FileUpload, FormControlLabel, type ExistingFile } from "#lib";

  let files = $state<File[]>([]);
  let existing = $state<ExistingFile[]>([
    { name: "領収書_12月.pdf", size: 862_208 },
    { name: "商品の写真.jpg", size: 1_887_436 },
  ]);
  let invalid = $state(false);
</script>

<FormControlLabel label="添付ファイル" requirement="optional" support="JPEG、PNG、PDF。3ファイルまで">
  <FileUpload
    name="attachment"
    multiple
    accept=".jpg,.png,.pdf"
    maxFiles={3}
    maxFileSize="5MB"
    bind:files
    bind:existing
    bind:invalid
  />
</FormControlLabel>
<output>{JSON.stringify({ files: files.map((f) => f.name), existing: existing.map((f) => f.name), invalid })}</output>
<button type="button" onclick={() => (files = [])}>選び直す</button>

<FormControlLabel label="本人確認書類">
  <FileUpload dropAreaSize="none" />
</FormControlLabel>
