<script lang="ts">
  import { enhance } from '$app/forms';

  let {
    form
  }: {
    form?: {
      success?: boolean;
      alreadySignedUp?: boolean;
      error?: string;
      email?: string;
      firstName?: string;
    } | null;
  } = $props();

  let loading = $state(false);
</script>

{#if form?.success}
  <!-- ── Success ──────────────────────────────────────────────── -->
  <div class="rounded-xl bg-teal/10 border border-teal/20 p-6 text-center">
    <div class="w-12 h-12 rounded-full bg-teal/15 flex items-center justify-center mx-auto mb-4">
      <svg class="w-6 h-6 text-teal" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
      </svg>
    </div>
    <h3 class="font-display text-2xl font-semibold text-teal mb-2">You're in!</h3>
    <p class="font-sans text-sm text-dark/70 leading-relaxed">
      Thank you for signing up for the Give God 30 Challenge.
      Check your inbox for a confirmation and your first devotional.
    </p>
  </div>

{:else if form?.alreadySignedUp}
  <!-- ── Already registered ───────────────────────────────────── -->
  <div class="rounded-xl bg-blush/20 border border-blush p-6 text-center">
    <div class="w-12 h-12 rounded-full bg-rose/20 flex items-center justify-center mx-auto mb-4">
      <svg class="w-6 h-6 text-rose" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
          d="M13 16h-1v-4h-1m1-4h.01M12 2a10 10 0 100 20A10 10 0 0012 2z"/>
      </svg>
    </div>
    <h3 class="font-display text-2xl font-semibold text-dark mb-2">Already signed up!</h3>
    <p class="font-sans text-sm text-dark/70 leading-relaxed">
      <strong class="text-teal">{form.email}</strong> is already registered for the
      Give God 30 Challenge. Check your inbox for your confirmation email.
    </p>
  </div>

{:else}
  <!-- ── Form ─────────────────────────────────────────────────── -->
  <form
    method="POST"
    action="?/signup"
    use:enhance={() => {
      loading = true;
      return async ({ update }) => {
        loading = false;
        await update();
      };
    }}
    class="flex flex-col gap-4"
  >
    <!-- First Name -->
    <div class="flex flex-col gap-1">
      <label for="firstName" class="font-sans text-xs font-medium text-dark/50 uppercase tracking-wide">
        First Name
      </label>
      <input
        id="firstName"
        name="firstName"
        type="text"
        placeholder="Your first name"
        value={form?.firstName ?? ''}
        class="w-full rounded-lg border border-blush bg-surface px-4 py-3
               font-sans text-sm text-dark placeholder:text-dark/30
               focus:border-teal focus:ring-2 focus:ring-teal/15 focus:outline-none
               transition-colors"
      />
    </div>

    <!-- Email -->
    <div class="flex flex-col gap-1">
      <label for="email" class="font-sans text-xs font-medium text-dark/50 uppercase tracking-wide">
        Email Address <span class="text-gold">*</span>
      </label>
      <input
        id="email"
        name="email"
        type="email"
        required
        placeholder="you@example.com"
        value={form?.email ?? ''}
        class="w-full rounded-lg border border-blush bg-surface px-4 py-3
               font-sans text-sm text-dark placeholder:text-dark/30
               focus:border-teal focus:ring-2 focus:ring-teal/15 focus:outline-none
               transition-colors
               {form?.error ? 'border-rose focus:border-rose focus:ring-rose/20' : ''}"
      />
      {#if form?.error}
        <p class="text-xs text-rose mt-1">{form.error}</p>
      {/if}
    </div>

    <!-- Submit -->
    <button
      type="submit"
      disabled={loading}
      class="w-full rounded-lg bg-teal px-6 py-3.5
             font-sans text-sm font-semibold text-white tracking-wide
             hover:bg-teal-dk transition-colors
             disabled:opacity-60 disabled:cursor-not-allowed
             focus:outline-none focus:ring-2 focus:ring-teal/40"
    >
      {#if loading}
        <span class="flex items-center justify-center gap-2">
          <svg class="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/>
            <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
          </svg>
          Signing you up…
        </span>
      {:else}
        Join the Challenge — It's Free
      {/if}
    </button>
  </form>
{/if}
