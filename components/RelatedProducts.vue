<script setup lang="ts">
const props = defineProps<{
  currentSlug: string
  category: string
}>()

const { data: products } = await useFetch('/api/products')

const related = computed(() =>
  (products.value ?? [])
    .filter(p => p.category === props.category && p.slug !== props.currentSlug)
    .slice(0, 3)
)
</script>

<template>
  <div v-if="related.length > 0" style="display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 20px;">
    <ProductCard
      v-for="product in related"
      :key="product.id"
      :product="product"
    />
  </div>
  <p v-else style="color: #999; font-size: 14px;">
    Tidak ada produk lain dalam kategori {{ category }}.
  </p>
</template>
