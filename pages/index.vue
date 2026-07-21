<script setup lang="ts">
// ── useSeoMeta() on the homepage ────────────────────────────
// Homepage meta is mostly static so we use useServerSeoMeta() —
// it only runs on the server and never ships to the client JS bundle.
// The title still uses useSeoMeta() so it stays reactive for client navigation.
useSeoMeta({
  title: 'Beranda',
  description: 'Tokobaju — toko fashion online terpercaya. Temukan kaos, kemeja, jaket, dan dress berkualitas dengan harga terjangkau.'
})

useServerSeoMeta({
  ogTitle: 'Tokobaju — Belanja Fashion Online',
  ogDescription: 'Temukan koleksi fashion terlengkap di Tokobaju. Kualitas premium, harga terjangkau, pengiriman cepat.',
  ogImage: 'https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=1200',
  ogUrl: 'https://tokobaju.id'
})

const { data: products } = await useFetch('/api/products')

const categories = computed(() =>
  [...new Set(products.value?.map(p => p.category) ?? [])]
)
</script>

<template>
  <div>

    <!-- ── Hero ──────────────────────────────────────────────────────── -->
    <section style="background: linear-gradient(135deg, #1F3864, #4F81BD); color: white; padding: 64px 48px; border-radius: 16px; text-align: center; margin-bottom: 48px;">
      <h1 style="font-size: 40px; margin: 0 0 16px;">
        Selamat Datang di Tokobaju 🛍
      </h1>
      <p style="font-size: 18px; opacity: 0.9; margin: 0 0 32px; max-width: 560px; margin-inline: auto;">
        Temukan koleksi fashion terlengkap dengan kualitas premium dan harga terjangkau.
      </p>
      <NuxtLink
        to="/products"
        style="background: white; color: #1F3864; padding: 14px 32px; border-radius: 8px; text-decoration: none; font-weight: bold; font-size: 16px;"
      >
        Lihat Semua Produk →
      </NuxtLink>
    </section>

    <!-- ── Categories ────────────────────────────────────────────────── -->
    <section style="margin-bottom: 48px;">
      <h2 style="color: #1F3864; margin-bottom: 20px;">Kategori</h2>
      <div style="display: flex; gap: 12px; flex-wrap: wrap;">
        <NuxtLink
          v-for="cat in categories"
          :key="cat"
          :to="`/products?category=${cat}`"
          style="background: #e8f0fe; color: #1F3864; padding: 10px 20px; border-radius: 999px; text-decoration: none; font-weight: 500;"
        >
          {{ cat }}
        </NuxtLink>
      </div>
    </section>

    <!-- ── Featured Products ──────────────────────────────────────────── -->
    <section>
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px;">
        <h2 style="color: #1F3864; margin: 0;">Produk Unggulan</h2>
        <NuxtLink to="/products" style="color: #4F81BD; text-decoration: none; font-size: 14px;">
          Lihat semua →
        </NuxtLink>
      </div>
      <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 24px;">
        <ProductCard
          v-for="product in products?.slice(0, 3)"
          :key="product.id"
          :product="product"
        />
      </div>
    </section>

  </div>
</template>
