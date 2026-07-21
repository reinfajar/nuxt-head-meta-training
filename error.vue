<script setup lang="ts">
// ── Custom Error Pages ─────────────────────────────────────
// error.vue sits at the project root (same level as app.vue), NOT in pages/.
// It receives the error object as a prop and replaces the page when an
// unhandled error occurs.

const props = defineProps<{
  error: {
    statusCode: number
    statusMessage: string
    message: string
  }
}>()

const is404 = computed(() => props.error.statusCode === 404)

useHead({ title: () => `Error ${props.error.statusCode}` })
</script>

<template>
  <div style="font-family: Arial, sans-serif; min-height: 100vh; display: flex; align-items: center; justify-content: center; background: #fafafa;">
    <div style="text-align: center; max-width: 480px; padding: 40px;">

      <!-- 404 — navigational problem -->
      <template v-if="is404">
        <div style="font-size: 80px; margin-bottom: 16px;">🔍</div>
        <h1 style="font-size: 28px; color: #1F3864; margin-bottom: 12px;">Halaman Tidak Ditemukan</h1>
        <p style="color: #666; margin-bottom: 32px;">
          {{ error.message || 'Halaman yang kamu cari tidak tersedia atau sudah dipindahkan.' }}
        </p>
      </template>

      <!-- 5xx — server problem -->
      <template v-else>
        <div style="font-size: 80px; margin-bottom: 16px;">⚠️</div>
        <h1 style="font-size: 28px; color: #1F3864; margin-bottom: 12px;">Terjadi Kesalahan</h1>
        <p style="color: #666; margin-bottom: 32px;">
          {{ error.message || 'Ada masalah di server kami. Silakan coba lagi sebentar.' }}
        </p>
      </template>

      <div style="display: flex; gap: 12px; justify-content: center; flex-wrap: wrap;">
        <button
          @click="clearError({ redirect: '/' })"
          style="background: #1F3864; color: white; border: none; padding: 12px 28px; border-radius: 8px; font-size: 16px; cursor: pointer;"
        >
          Ke Beranda
        </button>
        <button
          @click="clearError({ redirect: '/products' })"
          style="background: white; color: #1F3864; border: 2px solid #1F3864; padding: 12px 28px; border-radius: 8px; font-size: 16px; cursor: pointer;"
        >
          Lihat Produk
        </button>
      </div>

      <p style="margin-top: 24px; font-size: 13px; color: #bbb;">
        Error {{ error.statusCode }} — {{ error.statusMessage }}
      </p>
    </div>
  </div>
</template>
