<script lang="ts">
  let {
    lightTheme,
    onToggleTheme,
  }: { lightTheme: boolean; onToggleTheme: () => void } = $props();
  let menuOpen = $state(false);
</script>

<header class="topbar">
  <a class="wordmark" href="#top" aria-label="Ali Bayat Mokhtari, home">
    <span class="wordmark-mark">A</span><span>ALI BAYAT MOKHTARI</span>
  </a>
  <button
    class="menu-toggle"
    aria-label={menuOpen ? "Close navigation" : "Open navigation"}
    aria-expanded={menuOpen}
    onclick={() => (menuOpen = !menuOpen)}
  >
    <span></span><span></span>
  </button>
  <nav class:open={menuOpen} aria-label="Main navigation">
    <a href="#about" onclick={() => (menuOpen = false)}>About</a>
    <a href="#work" onclick={() => (menuOpen = false)}>Work</a>
    <a href="#experience" onclick={() => (menuOpen = false)}>Experience</a>
    <a href="#contact" onclick={() => (menuOpen = false)}>Contact</a>
    <button
      class="theme-toggle"
      onclick={onToggleTheme}
      aria-label={lightTheme ? "Switch to dark theme" : "Switch to light theme"}
    >
      {#if lightTheme}
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="4" /><path
            d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"
          />
        </svg>
      {:else}
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M20.8 14.2A8.6 8.6 0 0 1 9.8 3.2 8.7 8.7 0 1 0 20.8 14.2Z" />
        </svg>
      {/if}
      <span>{lightTheme ? "Light" : "Dark"}</span>
    </button>
  </nav>
</header>
