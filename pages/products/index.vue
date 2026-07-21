<script setup lang="ts">
// ── useServerSeoMeta() for static listing pages ─────────────
// The listing page title and description don't change based on data —
// they're fixed. useServerSeoMeta() means this meta is set once during SSR
// and never included in the client-side JavaScript bundle.
useServerSeoMeta({
  title: 'Semua Produk',
  description: 'Temukan koleksi pakaian terlengkap di Tokobaju — kaos, kemeja, jaket, dress, dan celana dengan kualitas terbaik.',
  ogTitle: 'Semua Produk | Tokobaju',
  ogDescription: 'Temukan koleksi pakaian terlengkap di Tokobaju.',
  ogImage: 'https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=1200',
  ogUrl: 'https://tokobaju.id/products'
})

// ── useFetch() for SSR-safe data fetching ──────────────────
const { data: products, status } = await useFetch('/api/products')

// ── useRoute() for reactive query params ───────────────────
const route = useRoute()
const selectedCategory = computed(() =>
  typeof route.query.category === 'string' ? route.query.category : null
)

const filteredProducts = computed(() => {
  if (!products.value) return []
  if (!selectedCategory.value) return products.value
  return products.value.filter(p => p.category === selectedCategory.value)
})

const categories = computed(() =>
  [...new Set(products.value?.map(p => p.category) ?? [])]
)

const router = useRouter()
function selectCategory(cat: string | null) {
  router.push({ query: cat ? { category: cat } : {} })
}

// Price formatter
const formatPrice = (price: number) =>
  new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(price)
</script>

<template>
  <div>
    <h1 style="color: #1F3864; margin-bottom: 8px;">Semua Produk</h1>
    <p style="color: #666; margin-bottom: 32px;">
      {{ filteredProducts.length }} produk ditemukan
      <span v-if="selectedCategory"> dalam kategori <strong>{{ selectedCategory }}</strong></span>
    </p>

    <!-- Category Filter -->
    <div style="display: flex; gap: 10px; flex-wrap: wrap; margin-bottom: 32px;">
      <button
        @click="selectCategory(null)"
        :style="`padding: 8px 18px; border-radius: 999px; border: 2px solid #1F3864; cursor: pointer; font-size: 14px; background: ${!selectedCategory ? '#1F3864' : 'white'}; color: ${!selectedCategory ? 'white' : '#1F3864'};`"
      >
        Semua
      </button>
      <button
        v-for="cat in categories"
        :key="cat"
        @click="selectCategory(cat)"
        :style="`padding: 8px 18px; border-radius: 999px; border: 2px solid #1F3864; cursor: pointer; font-size: 14px; background: ${selectedCategory === cat ? '#1F3864' : 'white'}; color: ${selectedCategory === cat ? 'white' : '#1F3864'};`"
      >
        {{ cat }}
      </button>
    </div>

    <!-- Product Grid -->
    <div v-if="status === 'pending'" style="text-align: center; padding: 64px; color: #999;">
      Memuat produk...
    </div>
    <div
      v-else
      style="display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 24px;"
    >
      <ProductCard
        v-for="product in filteredProducts"
        :key="product.id"
        :product="product"
      />
    </div>

    <div v-if="filteredProducts.length === 0 && status !== 'pending'" style="text-align: center; padding: 64px; color: #999;">
      Tidak ada produk dalam kategori ini.
    </div>
  </div>
</template>
