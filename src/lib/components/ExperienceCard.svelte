<script lang="ts">
  import type { Experience } from "../content";
  let { experience, number }: { experience: Experience; number: number } =
    $props();
</script>

<article class="job-row">
  <div class="job-marker">
    <span>{String(number).padStart(2, "0")}</span><i></i>
  </div>
  <div class="job-main">
    <div class="job-heading">
      <div>
        <h3>{experience.company}</h3>
        <p>{experience.role}</p>
      </div>
      <div class="job-date">
        <span>{experience.period}</span><small>{experience.location}</small>
      </div>
    </div>
    <p class="job-intro">{experience.intro}</p>
    <ul>
      {#each experience.points as point}<li>{point}</li>{/each}
    </ul>
    <div class="tag-row">
      {#each experience.tags as tag}<span>{tag}</span>{/each}
    </div>
  </div>
</article>
