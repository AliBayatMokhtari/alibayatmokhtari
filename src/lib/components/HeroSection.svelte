<script lang="ts">
  import { asset } from "$app/paths";
</script>

<section class="hero section-wrap">
  <div class="hero-copy">
    <p class="eyebrow">
      <span class="status-dot"></span> SENIOR FRONTEND ENGINEER
      <span class="eyebrow-divider">/</span> TEHRAN, IRAN
    </p>
    <h1>
      Building <em>scalable</em><br />products through<br />thoughtful
      engineering<span class="period">.</span>
    </h1>
    <p class="hero-intro">
      Hi, I’m Ali. I turn complex requirements into reliable web experiences —
      working across fintech, B2B, enterprise, and AI.
    </p>
    <div class="hero-actions">
      <a class="button button-primary" href="#contact">
        Let’s talk <span aria-hidden="true">↗</span>
      </a>
      <a class="text-link" href="#experience">
        Explore my experience <span aria-hidden="true">↓</span>
      </a>
    </div>
  </div>
  <div class="hero-art">
    <div class="art-orbit orbit-one"></div>
    <div class="art-orbit orbit-two"></div>
    <div class="art-orbit orbit-three"></div>
    <div class="portrait-frame">
      <img
        src={asset("ali-bayat-mokhtari.jpeg")}
        alt="Ali Bayat Mokhtari"
        fetchpriority="high"
      />
    </div>
    <div class="art-label label-top">THOUGHTFUL<br />BY DESIGN</div>
    <div class="art-label label-bottom">BUILT TO<br />SCALE <b>↗</b></div>
    <span class="art-cross cross-one">+</span><span class="art-cross cross-two">
      +
    </span>
  </div>
  <div class="hero-foot">
    <span>01 — 05</span><span>
      SCROLL TO EXPLORE <span class="scroll-line"></span>
    </span><span>AVAILABLE FOR THE RIGHT CONVERSATION</span>
  </div>
</section>
