<script lang="ts">
	import { onMount } from 'svelte';

	type InquiryType = 'Job Opportunity' | 'Freelance Project' | 'Consulting' | 'Collaboration' | 'Other';

	let lightTheme = $state(false);
	let menuOpen = $state(false);
	let submitting = $state(false);
	let feedback = $state('');
	let feedbackKind = $state<'success' | 'error' | ''>('');
	let form = $state({
		name: '',
		email: '',
		company: '',
		inquiryType: 'Job Opportunity' as InquiryType,
		message: '',
		website: ''
	});

	onMount(() => {
		lightTheme = localStorage.getItem('theme') === 'light';
	});

	function toggleTheme() {
		lightTheme = !lightTheme;
		localStorage.setItem('theme', lightTheme ? 'light' : 'dark');
		document.documentElement.dataset.theme = lightTheme ? 'light' : 'dark';
	}

	async function submitContact(event: SubmitEvent) {
		event.preventDefault();
		feedback = '';
		feedbackKind = '';
		submitting = true;

		try {
			const response = await fetch('/api/contact', {
				method: 'POST',
				headers: { 'content-type': 'application/json' },
				body: JSON.stringify(form)
			});
			const result = await response.json();
			if (!response.ok) throw new Error(result.message ?? 'Your message could not be sent. Please try again.');

			feedback = 'Thanks for reaching out. Your message is on its way.';
			feedbackKind = 'success';
			form = { name: '', email: '', company: '', inquiryType: 'Job Opportunity', message: '', website: '' };
		} catch (error) {
			feedback = error instanceof Error ? error.message : 'Something went wrong. Please try again.';
			feedbackKind = 'error';
		} finally {
			submitting = false;
		}
	}

	const experiences = [
		{
			company: "Snapp! Pay",
			role: 'Senior Front End Engineer',
			period: 'Apr 2024 — Present',
			location: 'Tehran, Iran',
			intro: 'Building dependable commerce and payment experiences across high-traffic products.',
			points: [
				'Led frontend delivery across Shopping, Wallet, and Checkout for online and in-store experiences.',
				'Migrated Checkout from JavaScript and legacy Webpack to TypeScript and Vite.',
				'Maintain internal developer tools and shared libraries; built a URL shortener for cross-team documentation.'
			],
			tags: ['Fintech', 'TypeScript', 'Vite', 'Technical leadership']
		},
		{
			company: 'Rayvarz Software Engineering Company',
			role: 'Senior Front End Engineer',
			period: 'Mar 2021 — Mar 2024',
			location: 'Mashhad, Iran',
			intro: 'Led frontend work on enterprise workflow and B2B commerce products.',
			points: [
				'Worked as Team Lead and Technical Lead for the E-Office automation dashboard and administration panel.',
				'Designed frontend infrastructure for scheduling and resource management in E-Office Scheduler.',
				'Directed frontend delivery for Pars Center marketplace and supplier business panel; built Sale-Rator sales evaluation interfaces.'
			],
			tags: ['Enterprise', 'B2B', 'Team leadership', 'Architecture']
		},
		{
			company: 'Saiwa AI',
			role: 'Senior Front End Engineer · Part time',
			period: 'Sep 2022 — Dec 2022',
			location: 'Mashhad, Iran',
			intro: 'Made AI service costs and subscriptions easier to understand and complete.',
			points: [
				'Designed a dynamic pricing page and resource calculator for subscription cost estimates.',
				'Integrated PayPal into a multi-step service registration flow.',
				'Improved application performance, stability, and maintainability through refactoring.'
			],
			tags: ['AI', 'Pricing', 'PayPal', 'Performance']
		},
		{
			company: 'Khorasan Mahak Charity',
			role: 'Front End Engineer',
			period: 'Jan 2019 — Jan 2021',
			location: 'Mashhad, Iran',
			intro: 'Built software to support care coordination and fundraising for children with cancer.',
			points: [
				'Developed Social Working Support (SWS) for patient records, case management, and reporting.',
				'Created a fundraising campaign management application.'
			],
			tags: ['Healthcare', 'Social impact', 'Web applications']
		}
	];

	const projects = [
		{
			number: '01',
			name: 'Checkout modernization',
			context: "Snapp! Pay · Online & in-store",
			text: 'Moved a legacy checkout codebase from JavaScript and Webpack to TypeScript and Vite, improving type safety, build performance, and day-to-day development flow.',
			stack: ['TypeScript', 'Vite', 'Frontend architecture'],
			mark: '↗'
		},
		{
			number: '02',
			name: 'E-Office & Scheduler',
			context: 'Rayvarz · Enterprise workflows',
			text: 'Led frontend delivery for office automation and administration, then shaped the infrastructure for scheduling and resource management.',
			stack: ['Team leadership', 'Scheduling', 'Enterprise UI'],
			mark: '◷'
		},
		{
			number: '03',
			name: 'Pars Center marketplace',
			context: 'Rayvarz · B2B commerce',
			text: 'Directed frontend work for a marketplace connecting customers and suppliers, including the business panel for product listings, inventory, and catalogs.',
			stack: ['B2B', 'Marketplace', 'Business tools'],
			mark: '⌘'
		},
		{
			number: '04',
			name: 'Pricing & resource calculator',
			context: 'Saiwa AI · Subscription experience',
			text: 'Designed a dynamic pricing experience that helped users estimate costs from their expected resource consumption before subscribing.',
			stack: ['Dynamic pricing', 'PayPal', 'Product UX'],
			mark: '＋'
		}
	];

	const skillGroups = [
		{ title: 'Frontend', skills: ['JavaScript', 'TypeScript', 'React', 'Next.js', 'Vue.js'] },
		{ title: 'Engineering', skills: ['Frontend architecture', 'Code quality', 'Performance', 'Developer tooling'] },
		{ title: 'Leadership', skills: ['Technical leadership', 'Teamwork', 'Collaboration', 'Hiring'] }
	];
</script>

<svelte:head>
	<title>Ali Bayat Mokhtari — Senior Frontend Engineer</title>
	<meta name="description" content="Ali Bayat Mokhtari is a senior frontend engineer building scalable products through thoughtful engineering across fintech, B2B, enterprise, and AI." />
	<meta name="theme-color" content={lightTheme ? '#f7f3ec' : '#0d1728'} />
	<meta property="og:title" content="Ali Bayat Mokhtari — Senior Frontend Engineer" />
	<meta property="og:description" content="Building scalable products through thoughtful engineering." />
	<meta property="og:type" content="website" />
	<meta name="twitter:card" content="summary" />
</svelte:head>

<div class:light={lightTheme} class="site-shell">
	<header class="topbar">
		<a class="wordmark" href="#top" aria-label="Ali Bayat Mokhtari, home"><span class="wordmark-mark">A</span><span>ALI BAYAT MOKHTARI</span></a>
		<button class="menu-toggle" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen} onclick={() => (menuOpen = !menuOpen)}>
			<span></span><span></span>
		</button>
		<nav class:open={menuOpen} aria-label="Main navigation">
			<a href="#about" onclick={() => (menuOpen = false)}>About</a>
			<a href="#work" onclick={() => (menuOpen = false)}>Work</a>
			<a href="#experience" onclick={() => (menuOpen = false)}>Experience</a>
			<a href="#contact" onclick={() => (menuOpen = false)}>Contact</a>
			<button class="theme-toggle" onclick={toggleTheme} aria-label={lightTheme ? 'Switch to dark theme' : 'Switch to light theme'}>
				{#if lightTheme}
					<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/></svg>
				{:else}
					<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.8 14.2A8.6 8.6 0 0 1 9.8 3.2 8.7 8.7 0 1 0 20.8 14.2Z"/></svg>
				{/if}
				<span>{lightTheme ? 'Light' : 'Dark'}</span>
			</button>
		</nav>
	</header>

	<main id="top">
		<section class="hero section-wrap">
			<div class="hero-copy">
				<p class="eyebrow"><span class="status-dot"></span> SENIOR FRONTEND ENGINEER <span class="eyebrow-divider">/</span> TEHRAN, IRAN</p>
				<h1>Building <em>scalable</em><br />products through<br />thoughtful engineering<span class="period">.</span></h1>
				<p class="hero-intro">Hi, I’m Ali. I turn complex requirements into reliable web experiences — working across fintech, B2B, enterprise, and AI.</p>
				<div class="hero-actions">
					<a class="button button-primary" href="#contact">Let’s talk <span aria-hidden="true">↗</span></a>
					<a class="text-link" href="#experience">Explore my experience <span aria-hidden="true">↓</span></a>
				</div>
			</div>
			<div class="hero-art">
				<div class="art-orbit orbit-one"></div><div class="art-orbit orbit-two"></div><div class="art-orbit orbit-three"></div>
				<div class="portrait-frame"><img src="/ali-bayat-mokhtari.jpeg" alt="Ali Bayat Mokhtari" fetchpriority="high" /></div>
				<div class="art-label label-top">THOUGHTFUL<br />BY DESIGN</div>
				<div class="art-label label-bottom">BUILT TO<br />SCALE <b>↗</b></div>
				<span class="art-cross cross-one">+</span><span class="art-cross cross-two">+</span>
			</div>
			<div class="hero-foot"><span>01 — 05</span><span>SCROLL TO EXPLORE <span class="scroll-line"></span></span><span>AVAILABLE FOR THE RIGHT CONVERSATION</span></div>
		</section>

		<section class="intro-band section-wrap" id="about">
			<p class="section-index">01 <span>—</span> ABOUT</p>
			<div class="intro-body">
				<h2>Good engineering is equal parts <span>clarity, craft, and care.</span></h2>
				<div class="intro-detail">
					<p>I’m a frontend engineer with 8+ years of experience making complex products feel clear and dependable. My work spans high-traffic payments, enterprise workflows, B2B marketplaces, and AI services.</p>
					<p>I care about the details behind a good experience: a codebase a team can trust, a system that can grow, and decisions made in close collaboration with product, design, and QA.</p>
					<a class="inline-link" href="mailto:ali.bayatmokhtari96@gmail.com">Say hello <span>↗</span></a>
				</div>
			</div>
		</section>

		<section class="work-section section-wrap" id="work">
			<div class="section-heading">
				<p class="section-index">02 <span>—</span> SELECTED WORK</p>
				<p class="section-note">A few challenges I’ve had the chance<br />to think through and build.</p>
			</div>
			<div class="project-grid">
				{#each projects as project}
					<article class="project-card">
						<div class="project-top"><span>{project.number} / CASE STUDY</span><span class="project-mark" aria-hidden="true">{project.mark}</span></div>
						<div class="project-body">
							<p class="project-context">{project.context}</p>
							<h3>{project.name}</h3>
							<p class="project-description">{project.text}</p>
							<div class="tag-row">{#each project.stack as tag}<span>{tag}</span>{/each}</div>
						</div>
					</article>
				{/each}
			</div>
		</section>

		<section class="experience-section section-wrap" id="experience">
			<div class="section-heading experience-heading">
				<p class="section-index">03 <span>—</span> EXPERIENCE</p>
				<div><h2>Work that moves<br /><em>things forward.</em></h2><p class="section-note">A path through products, teams,<br />and problems worth solving.</p></div>
			</div>
			<div class="timeline">
				{#each experiences as job, index}
					<article class="job-row">
						<div class="job-marker"><span>{String(index + 1).padStart(2, '0')}</span><i></i></div>
						<div class="job-main">
							<div class="job-heading"><div><h3>{job.company}</h3><p>{job.role}</p></div><div class="job-date"><span>{job.period}</span><small>{job.location}</small></div></div>
							<p class="job-intro">{job.intro}</p>
							<ul>{#each job.points as point}<li>{point}</li>{/each}</ul>
							<div class="tag-row">{#each job.tags as tag}<span>{tag}</span>{/each}</div>
						</div>
					</article>
				{/each}
			</div>
		</section>

		<section class="expertise-section section-wrap">
			<div class="section-heading"><p class="section-index">04 <span>—</span> EXPERTISE</p></div>
			<div class="expertise-content">
				<div class="skill-groups">
					{#each skillGroups as group}
						<div class="skill-group"><h3>{group.title}</h3><div class="skill-list">{#each group.skills as skill}<span>{skill}</span>{/each}</div></div>
					{/each}
				</div>
				<div class="education"><p class="eyebrow">EDUCATION</p><div><span>2021 — 2024</span><strong>M.Sc. Computer Science</strong><small>Imam Reza International University</small></div><div><span>2015 — 2019</span><strong>B.Sc. Computer Science</strong><small>Sadjad University of Technology</small></div></div>
			</div>
		</section>

		<section class="contact-section section-wrap" id="contact">
			<div class="contact-copy">
				<p class="section-index">05 <span>—</span> GET IN TOUCH</p>
				<h2>Have an interesting<br />project or <em>opportunity?</em></h2>
				<p class="contact-description">Whether you’re exploring a hiring opportunity, looking for an engineering partner, or want to compare notes — I’d be glad to hear from you.</p>
				<a class="contact-email" href="mailto:ali.bayatmokhtari96@gmail.com">ali.bayatmokhtari96@gmail.com <span>↗</span></a>
				<div class="social-links"><a href="https://www.linkedin.com/in/ali-bayat-mokhtari-4b38b9139/" target="_blank" rel="noreferrer">LinkedIn <span>↗</span></a><a href="https://github.com/alibayatmokhtari" target="_blank" rel="noreferrer">GitHub <span>↗</span></a></div>
			</div>
			<form class="contact-form" onsubmit={submitContact}>
				<div class="form-title"><span>START A CONVERSATION</span><span>INQUIRIES GO DIRECTLY TO ALI</span></div>
				<div class="form-row"><label>Your name<input bind:value={form.name} name="name" autocomplete="name" placeholder="Jane Smith" required minlength="2" maxlength="100" /></label><label>Email address<input bind:value={form.email} name="email" type="email" autocomplete="email" placeholder="jane@company.com" required maxlength="254" /></label></div>
				<div class="form-row"><label><span class="field-label">Company <span class="optional">OPTIONAL</span></span><input bind:value={form.company} name="company" autocomplete="organization" placeholder="Company name" maxlength="120" /></label><label>What’s this about?<select bind:value={form.inquiryType} name="inquiryType"><option>Job Opportunity</option><option>Freelance Project</option><option>Consulting</option><option>Collaboration</option><option>Other</option></select></label></div>
				<label>Your message<textarea bind:value={form.message} name="message" placeholder="Tell me a little about what you have in mind…" required minlength="10" maxlength="5000" rows="4"></textarea></label>
				<label class="honeypot" aria-hidden="true">Leave this field empty<input bind:value={form.website} name="website" tabindex="-1" autocomplete="off" /></label>
				<div class="form-submit"><p class="form-feedback" class:success={feedbackKind === 'success'} class:error={feedbackKind === 'error'} aria-live="polite">{feedback}</p><button class="button button-primary" type="submit" disabled={submitting}>{submitting ? 'Sending…' : 'Send message'} <span aria-hidden="true">↗</span></button></div>
				<p class="privacy-note">Your details are only used to respond to this message.</p>
			</form>
		</section>
	</main>

	<footer class="footer section-wrap"><a class="wordmark" href="#top"><span class="wordmark-mark">A</span><span>ALI BAYAT MOKHTARI</span></a><p>Thoughtfully built. <span>© {new Date().getFullYear()} Ali Bayat Mokhtari</span></p><a href="#top" class="back-top">BACK TO TOP ↑</a></footer>
</div>
