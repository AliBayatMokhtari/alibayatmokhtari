<script lang="ts">
  import type { Project } from "../content";
  let { project }: { project: Project } = $props();
</script>

<article class="project-card">
  <div class="project-top">
    <span>{project.number} / CASE STUDY</span><span
      class="project-mark"
      aria-hidden="true"
    >
      {project.mark}
    </span>
  </div>
  <div class="project-body">
    <p class="project-context">{project.context}</p>
    <h3>{project.name}</h3>
    <p class="project-description">{project.text}</p>
    <div class="tag-row">
      {#each project.stack as tag}<span>{tag}</span>{/each}
    </div>
  </div>
</article>
