import { PRODUCTS } from './index.get'

export default defineEventHandler((event) => {
  const slug = getRouterParam(event, 'slug')
  const product = PRODUCTS.find(p => p.slug === slug)

  if (!product) {
    throw createError({
      statusCode: 404,
      statusMessage: 'Not Found',
      message: `Produk dengan slug "${slug}" tidak ditemukan.`
    })
  }

  return product
})
