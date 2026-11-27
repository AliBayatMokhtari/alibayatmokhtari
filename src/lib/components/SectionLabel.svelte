<script lang="ts">
  let { number, title }: { number: string; title: string } = $props();
</script>

<p class="section-index">{number} <span>—</span> {title}</p>
