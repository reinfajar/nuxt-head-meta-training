<script setup lang="ts">
// ── useHead() at the app level ──────────────────────────────
// This runs once for the whole app. It sets a fallback description and
// a dynamic titleTemplate function. If a page does NOT call useSeoMeta(),
// these values are used.
useHead({
  titleTemplate: (pageTitle) => {
    if (!pageTitle || pageTitle === 'Tokobaju') return 'Tokobaju — Belanja Fashion Online'
    return `${pageTitle} | Tokobaju`
  }
})
</script>

<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>
