<script lang="ts">
	import ServiceSignupForm from '$lib/components/ServiceSignupForm.svelte';
	import type { PageData, ActionData } from './$types';

	let { form }: { data: PageData; form: ActionData } = $props();
</script>

<svelte:head>
	<title>Give God 30 | Empowered To Overcome</title>
</svelte:head>

<!-- ═══════════════════════════════════════════════════════════
     GIVE GOD 30 CHALLENGE
     Left: image  |  Right: content + form
════════════════════════════════════════════════════════════ -->
<section id="challenge" class="min-h-screen bg-eto-bg px-6 py-16">
	<div class="mx-auto max-w-6xl">
		<div class="grid grid-cols-1 items-start gap-14 lg:grid-cols-2">
			<!-- ── LEFT: Image ──────────────────────────────────── -->
			<div class="lg:sticky lg:top-24">
				<div class="relative">
					<!-- Decorative blush ring behind image -->
					<div class="absolute -inset-3 -z-10 rounded-3xl bg-blush/30"></div>
					<img
						src="https://usercontent.flodesk.com/0475bdf1-ca25-458e-b918-5dbd30f24b8f/upload/kaom1rj57f/YouTube_Cover_Give_God_30.png"
						alt="Give God 30 Challenge"
						class="w-full rounded-2xl object-cover shadow-xl ring-1 ring-blush/40"
					/>
				</div>
			</div>

			<!-- ── RIGHT: Content + Form ────────────────────────── -->
			<div class="flex flex-col gap-7">
				<!-- Label -->
				<span class="font-script text-2xl text-gold"> 30 Day Challenge </span>

				<!-- Title -->
				<div class="-mt-4">
					<h1 class="font-display text-5xl leading-tight font-semibold text-teal md:text-6xl">
						Give God 30:
					</h1>
					<h2 class="font-display text-4xl leading-tight font-normal text-rose italic md:text-5xl">
						A Complete Surrender
					</h2>
				</div>

				<!-- Decorative rule -->
				<div class="flex items-center gap-3">
					<div class="h-px flex-1 bg-blush"></div>
					<div class="h-1.5 w-1.5 rounded-full bg-gold"></div>
					<div class="h-px flex-1 bg-blush"></div>
				</div>

				<!-- Description -->
				<p class="font-sans text-base leading-relaxed text-dark/70">
					Give God 30 Challenge is a 30-day journey designed to transform your heart, mind, and life
					through intentional surrender to God. With daily prayer, worship, fasting, repentance, and
					time in God's Word, you'll create space for Him to move powerfully in every area of your
					life.
				</p>

				<!-- Benefits list -->
				<ul class="flex flex-col gap-3">
					{#each [{ title: 'Grow Closer to God', body: 'Dedicate time each day to deepen your relationship with Him through prayer, worship, and the Word.' }, { title: 'Experience Spiritual Renewal', body: "Let go of burdens, repent of sins, and embrace God's peace and purpose for your life." }, { title: 'Build Life-Changing Habits', body: 'Establish rhythms of surrender, gratitude, and obedience that will sustain you throughout the year.' }, { title: 'Step into Transformation', body: 'Watch as God moves in your heart, mind, and circumstances when you give Him your first 30 days.' }] as item}
						<li class="flex items-start gap-3">
							<span
								class="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-teal/15"
							>
								<svg class="h-3 w-3 text-teal" fill="currentColor" viewBox="0 0 20 20">
									<path
										fill-rule="evenodd"
										d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
										clip-rule="evenodd"
									/>
								</svg>
							</span>
							<p class="font-sans text-sm leading-relaxed text-dark/80">
								<strong class="font-semibold text-teal">{item.title}:</strong>
								{item.body}
							</p>
						</li>
					{/each}
					<li class="flex items-start gap-3">
						<span
							class="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gold/15"
						>
							<svg class="h-3 w-3 text-gold" fill="currentColor" viewBox="0 0 20 20">
								<path
									d="M9 4.804A7.968 7.968 0 005.5 4c-1.255 0-2.443.29-3.5.804v10A7.969 7.969 0 015.5 14c1.669 0 3.218.51 4.5 1.385A7.962 7.962 0 0114.5 14c1.255 0 2.443.29 3.5.804v-10A7.968 7.968 0 0014.5 4c-1.255 0-2.443.29-3.5.804V12a1 1 0 11-2 0V4.804z"
								/>
							</svg>
						</span>
						<p class="font-sans text-sm leading-relaxed text-dark/80">
							Inside your Welcome email you will receive the <em
								class="font-medium text-gold not-italic">"Give God 30 Workbook"</em
							> to guide you through this life-changing experience.
						</p>
					</li>
				</ul>

				<!-- Form card -->
				<div id="signup" class="rounded-2xl bg-surface p-6 shadow-sm ring-1 ring-blush">
					<h3 class="mb-1 font-display text-xl font-semibold text-teal">Start Your Journey</h3>
					<p class="mb-5 font-sans text-xs leading-relaxed text-dark/40">
						By submitting this form, you agree to receive emails for the Give God 30 Challenge and
						the Empowered To Overcome brand. You can opt out at any time.
					</p>
					<ServiceSignupForm {form} />
				</div>
			</div>
		</div>
	</div>
</section>
