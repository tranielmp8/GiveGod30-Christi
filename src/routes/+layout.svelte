<script lang="ts">
  import './layout.css';
  import NavHeader from '$lib/components/NavHeader.svelte';
  import Footer from '$lib/components/Footer.svelte';

  let { children } = $props();
</script>

<svelte:head>
  <link rel="icon" href="/favicon.png" />
</svelte:head>

<div class="min-h-screen flex flex-col">
  <NavHeader />
  <main class="flex-1">
    {@render children()}
  </main>
  <Footer />
</div>
