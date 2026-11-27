<script lang="ts">
  import { skillGroups } from "../content";
  import SectionLabel from "./SectionLabel.svelte";
</script>

<section class="expertise-section section-wrap">
  <div class="section-heading">
    <SectionLabel number="04" title="EXPERTISE" />
  </div>
  <div class="expertise-content">
    <div class="skill-groups">
      {#each skillGroups as group}
        <div class="skill-group">
          <h3>{group.title}</h3>
          <div class="skill-list">
            {#each group.skills as skill}<span>{skill}</span>{/each}
          </div>
        </div>
      {/each}
    </div>
    <div class="education">
      <p class="eyebrow">EDUCATION</p>
      <div>
        <span>2021 — 2024</span><strong>M.Sc. Computer Science</strong><small>
          Imam Reza International University
        </small>
      </div>
      <div>
        <span>2015 — 2019</span><strong>B.Sc. Computer Science</strong><small>
          Sadjad University of Technology
        </small>
      </div>
    </div>
  </div>
</section>
