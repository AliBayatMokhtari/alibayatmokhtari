<script lang="ts">
  import { onMount } from "svelte";
  import ContactSection from "#lib/components/ContactSection.svelte";
  import ExperienceCard from "#lib/components/ExperienceCard.svelte";
  import ExpertiseSection from "#lib/components/ExpertiseSection.svelte";
  import HeroSection from "#lib/components/HeroSection.svelte";
  import IntroSection from "#lib/components/IntroSection.svelte";
  import ProjectCard from "#lib/components/ProjectCard.svelte";
  import SectionLabel from "#lib/components/SectionLabel.svelte";
  import SiteFooter from "#lib/components/SiteFooter.svelte";
  import SiteHeader from "#lib/components/SiteHeader.svelte";
  import { experiences, projects } from "#lib/content.js";

  let lightTheme = $state(false);

  onMount(() => {
    lightTheme = localStorage.getItem("theme") === "light";
  });

  function toggleTheme() {
    lightTheme = !lightTheme;
    localStorage.setItem("theme", lightTheme ? "light" : "dark");
    document.documentElement.dataset.theme = lightTheme ? "light" : "dark";
  }
</script>

<svelte:head>
  <title>Ali Bayat Mokhtari — Senior Frontend Engineer</title>
  <meta
    name="description"
    content="Ali Bayat Mokhtari is a senior frontend engineer building scalable products through thoughtful engineering across fintech, B2B, enterprise, and AI."
  />
  <meta name="theme-color" content={lightTheme ? "#f7f3ec" : "#0d1728"} />
  <meta
    property="og:title"
    content="Ali Bayat Mokhtari — Senior Frontend Engineer"
  />
  <meta
    property="og:description"
    content="Building scalable products through thoughtful engineering."
  />
  <meta property="og:type" content="website" />
  <meta name="twitter:card" content="summary" />
</svelte:head>

<div class:light={lightTheme} class="site-shell">
  <SiteHeader {lightTheme} onToggleTheme={toggleTheme} />
  <main id="top">
    <HeroSection />
    <IntroSection />

    <section class="work-section section-wrap" id="work">
      <div class="section-heading">
        <SectionLabel number="02" title="SELECTED WORK" />
        <p class="section-note">
          A few challenges I’ve had the chance<br />to think through and build.
        </p>
      </div>
      <div class="project-grid">
        {#each projects as project (project.number)}
          <ProjectCard {project} />
        {/each}
      </div>
    </section>

    <section class="experience-section section-wrap" id="experience">
      <div class="section-heading experience-heading">
        <SectionLabel number="03" title="EXPERIENCE" />
        <div>
          <h2>Work that moves<br /><em>things forward.</em></h2>
          <p class="section-note">
            A path through products, teams,<br />and problems worth solving.
          </p>
        </div>
      </div>
      <div class="timeline">
        {#each experiences as experience, index (experience.company)}
          <ExperienceCard {experience} number={index + 1} />
        {/each}
      </div>
    </section>

    <ExpertiseSection />
    <ContactSection />
  </main>
  <SiteFooter />
</div>
