<script setup lang="ts">
defineProps<{
  product: {
    id: number
    slug: string
    name: string
    category: string
    price: number
    stock: number
    rating: number
    reviewCount: number
    image: string
  }
}>()

const formatPrice = (price: number) =>
  new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(price)
</script>

<template>
  <NuxtLink
    :to="`/products/${product.slug}`"
    style="text-decoration: none; color: inherit;"
  >
    <div style="background: white; border-radius: 12px; border: 1px solid #eee; overflow: hidden; transition: box-shadow 0.2s; cursor: pointer;"
      @mouseenter="($event.currentTarget as HTMLElement).style.boxShadow = '0 8px 24px rgba(0,0,0,0.1)'"
      @mouseleave="($event.currentTarget as HTMLElement).style.boxShadow = 'none'"
    >
      <!-- Product Image -->
      <div style="position: relative; aspect-ratio: 1; overflow: hidden;">
        <img
          :src="product.image"
          :alt="product.name"
          style="width: 100%; height: 100%; object-fit: cover; transition: transform 0.3s;"
        />
        <span
          v-if="product.stock === 0"
          style="position: absolute; top: 12px; right: 12px; background: rgba(0,0,0,0.7); color: white; font-size: 11px; font-weight: 600; padding: 4px 10px; border-radius: 999px;"
        >
          HABIS
        </span>
      </div>

      <!-- Product Info -->
      <div style="padding: 16px;">
        <span style="font-size: 11px; color: #4F81BD; font-weight: 600; text-transform: uppercase; letter-spacing: 0.5px;">
          {{ product.category }}
        </span>
        <h3 style="margin: 6px 0 8px; font-size: 15px; color: #1F3864; line-height: 1.3;">
          {{ product.name }}
        </h3>
        <div style="display: flex; align-items: center; gap: 6px; margin-bottom: 10px;">
          <span style="color: #f59e0b; font-size: 14px;">★</span>
          <span style="font-size: 13px; color: #444;">{{ product.rating }}</span>
          <span style="font-size: 12px; color: #999;">({{ product.reviewCount }})</span>
        </div>
        <div style="font-size: 16px; font-weight: 700; color: #1F3864;">
          {{ formatPrice(product.price) }}
        </div>
      </div>
    </div>
  </NuxtLink>
</template>
