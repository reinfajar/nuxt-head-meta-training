<script setup lang="ts">
// ── Route Parameters ───────────────────────────────────────
// [slug].vue — this file handles /products/kaos-polos-putih,
// /products/kemeja-batik-solo, etc.
// route.params.slug changes on every navigation to a different product.
const route = useRoute()

// ── useFetch() with reactive URL ───────────────────────────
// Arrow function () => `...${route.params.slug}` makes the URL reactive.
// When the user navigates from one product to another, useFetch
// automatically re-fetches for the new slug.
const { data: product, error } = await useFetch(
  () => `/api/products/${route.params.slug}`
)

// ── Error Handling with createError() ──────────────────────
if (error.value) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Produk Tidak Ditemukan',
    message: `Produk yang kamu cari tidak tersedia.`
  })
}

// ── useSeoMeta() for client-reactive meta ──────────────────
// Title and description MUST update when the user navigates between products
// on the client (e.g. /products/kaos → /products/kemeja) without a page reload.
// So we use useSeoMeta() here — not useServerSeoMeta() — because it needs to
// run on both server AND client.
useSeoMeta({
  title:       () => product.value?.name,
  description: () => product.value?.description?.slice(0, 155)
})

// ── useServerSeoMeta() for crawler-only meta ───────────────
// Open Graph and Twitter tags are ONLY read by crawlers and link preview bots.
// They never need to update in the browser after SSR.
// useServerSeoMeta() keeps this code out of the client JS bundle entirely.
useServerSeoMeta({
  ogTitle:        () => product.value?.name,
  ogDescription:  () => product.value?.description?.slice(0, 155),
  ogImage:        () => product.value?.images?.[0],
  ogUrl:          () => `https://tokobaju.id/products/${product.value?.slug}`,
  ogType:         'product',
  twitterTitle:   () => product.value?.name,
  twitterImage:   () => product.value?.images?.[0]
})

// ── useHead() for canonical + JSON-LD ──────────────────────
// useHead() handles things useSeoMeta() doesn't cover:
//   1. canonical <link> — tells search engines the preferred URL for this page
//      (prevents /products/kaos and /products/kaos?ref=instagram from being
//       treated as two separate pages, splitting their SEO ranking)
//   2. JSON-LD structured data — lets Google show rich results with price,
//      availability, and rating directly in search results
useHead({
  link: [
    {
      rel: 'canonical',
      href: () => `https://tokobaju.id/products/${product.value?.slug}`
    }
  ],
  script: [
    {
      type: 'application/ld+json',
      // Function syntax — re-evaluates reactively when product.value changes
      innerHTML: () => JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Product',
        name: product.value?.name,
        description: product.value?.description,
        image: product.value?.images,
        sku: product.value?.sku,
        aggregateRating: {
          '@type': 'AggregateRating',
          ratingValue: product.value?.rating,
          reviewCount: product.value?.reviewCount
        },
        offers: {
          '@type': 'Offer',
          price: product.value?.price,
          priceCurrency: 'IDR',
          availability: (product.value?.stock ?? 0) > 0
            ? 'https://schema.org/InStock'
            : 'https://schema.org/OutOfStock',
          url: `https://tokobaju.id/products/${product.value?.slug}`
        }
      })
    }
  ]
})

// Helpers
const formatPrice = (price: number) =>
  new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(price)

const selectedImage = ref(0)
const quantity = ref(1)
const addedToCart = ref(false)

async function handleAddToCart() {
  // ── $fetch in event handlers ────────────────────────────
  // This is a client-side action, not SSR data. $fetch is correct here —
  // NOT useFetch(). Event handlers only run on the client, so there's no
  // double-fetch risk and we don't need reactivity wrappers.
  //
  // In a real app: await $fetch('/api/cart', { method: 'POST', body: { ... } })
  // For this demo we just simulate the delay:
  await new Promise(r => setTimeout(r, 600))
  addedToCart.value = true
  setTimeout(() => { addedToCart.value = false }, 2000)
}
</script>

<template>
  <div v-if="product">

    <!-- Breadcrumb -->
    <nav style="font-size: 14px; color: #888; margin-bottom: 24px;">
      <NuxtLink to="/" style="color: #4F81BD; text-decoration: none;">Home</NuxtLink>
      <span style="margin: 0 8px;">›</span>
      <NuxtLink to="/products" style="color: #4F81BD; text-decoration: none;">Produk</NuxtLink>
      <span style="margin: 0 8px;">›</span>
      <span>{{ product.name }}</span>
    </nav>

    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 48px; align-items: start;">

      <!-- ── Image Gallery ────────────────────────────────────────────── -->
      <div>
        <img
          :src="product.images[selectedImage]"
          :alt="product.name"
          style="width: 100%; border-radius: 12px; aspect-ratio: 1; object-fit: cover; border: 1px solid #eee;"
        />
        <div style="display: flex; gap: 8px; margin-top: 12px;">
          <img
            v-for="(img, i) in product.images"
            :key="i"
            :src="img"
            :alt="`${product.name} ${i + 1}`"
            @click="selectedImage = i"
            :style="`width: 72px; height: 72px; object-fit: cover; border-radius: 8px; cursor: pointer; border: 2px solid ${selectedImage === i ? '#1F3864' : '#eee'};`"
          />
        </div>
      </div>

      <!-- ── Product Info ─────────────────────────────────────────────── -->
      <div>
        <span style="background: #e8f0fe; color: #1F3864; font-size: 12px; font-weight: 600; padding: 4px 10px; border-radius: 999px;">
          {{ product.category }}
        </span>

        <h1 style="font-size: 28px; color: #1F3864; margin: 12px 0 8px;">
          {{ product.name }}
        </h1>

        <!-- Rating -->
        <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 16px;">
          <span style="color: #f59e0b; font-size: 18px;">★</span>
          <span style="font-weight: 600;">{{ product.rating }}</span>
          <span style="color: #999; font-size: 14px;">({{ product.reviewCount }} ulasan)</span>
        </div>

        <!-- Price -->
        <div style="font-size: 32px; font-weight: bold; color: #1F3864; margin-bottom: 16px;">
          {{ formatPrice(product.price) }}
        </div>

        <!-- Stock -->
        <div style="margin-bottom: 20px;">
          <span
            v-if="product.stock > 0"
            style="color: #16a34a; font-size: 14px; font-weight: 500;"
          >
            ✓ Stok tersedia ({{ product.stock }} unit)
          </span>
          <span v-else style="color: #dc2626; font-size: 14px; font-weight: 500;">
            ✗ Stok habis
          </span>
        </div>

        <!-- SKU -->
        <div style="color: #999; font-size: 13px; margin-bottom: 20px;">
          SKU: {{ product.sku }}
        </div>

        <!-- Description -->
        <p style="color: #444; line-height: 1.7; margin-bottom: 28px;">
          {{ product.description }}
        </p>

        <!-- Quantity + Add to Cart -->
        <div v-if="product.stock > 0" style="display: flex; gap: 12px; align-items: center; margin-bottom: 16px;">
          <div style="display: flex; align-items: center; border: 1px solid #ddd; border-radius: 8px; overflow: hidden;">
            <button
              @click="quantity = Math.max(1, quantity - 1)"
              style="padding: 10px 16px; border: none; background: #f5f5f5; cursor: pointer; font-size: 18px;"
            >−</button>
            <span style="padding: 10px 20px; font-weight: 600;">{{ quantity }}</span>
            <button
              @click="quantity = Math.min(product.stock, quantity + 1)"
              style="padding: 10px 16px; border: none; background: #f5f5f5; cursor: pointer; font-size: 18px;"
            >+</button>
          </div>
          <button
            @click="handleAddToCart"
            :disabled="addedToCart"
            :style="`flex: 1; padding: 14px; background: ${addedToCart ? '#16a34a' : '#1F3864'}; color: white; border: none; border-radius: 8px; font-size: 16px; font-weight: 600; cursor: pointer; transition: background 0.2s;`"
          >
            {{ addedToCart ? '✓ Ditambahkan!' : 'Tambah ke Keranjang' }}
          </button>
        </div>

        <button
          v-else
          disabled
          style="width: 100%; padding: 14px; background: #ddd; color: #999; border: none; border-radius: 8px; font-size: 16px; font-weight: 600; cursor: not-allowed;"
        >
          Stok Habis
        </button>

      </div>
    </div>

    <!-- ── Related Products ──────────────────────────────────────────── -->
    <section style="margin-top: 64px; padding-top: 32px; border-top: 1px solid #eee;">
      <h2 style="color: #1F3864; margin-bottom: 24px;">Produk Lainnya</h2>
      <RelatedProducts :current-slug="product.slug" :category="product.category" />
    </section>

  </div>
</template>
