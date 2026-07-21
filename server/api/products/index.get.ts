// Mock product data — in a real app this would query a database
const PRODUCTS = [
  {
    id: 1,
    slug: 'kaos-polos-putih',
    name: 'Kaos Polos Putih',
    category: 'Kaos',
    price: 85000,
    stock: 42,
    sku: 'KPP-001',
    description: 'Kaos polos putih berbahan katun combed 30s yang lembut dan nyaman dipakai sehari-hari. Cocok untuk semua kalangan.',
    images: [
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800',
      'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=800'
    ],
    rating: 4.8,
    reviewCount: 234
  },
  {
    id: 2,
    slug: 'kemeja-batik-solo',
    name: 'Kemeja Batik Solo',
    category: 'Kemeja',
    price: 245000,
    stock: 15,
    sku: 'KBS-002',
    description: 'Kemeja batik motif Parang khas Solo dengan bahan katun halus. Cocok untuk acara formal maupun semi-formal.',
    images: [
      'https://images.unsplash.com/photo-1610652492500-ded49ceeb378?w=800',
      'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=800'
    ],
    rating: 4.6,
    reviewCount: 89
  },
  {
    id: 3,
    slug: 'jaket-hoodie-abu',
    name: 'Jaket Hoodie Abu-abu',
    category: 'Jaket',
    price: 320000,
    stock: 0,
    sku: 'JHA-003',
    description: 'Hoodie premium berbahan fleece tebal. Nyaman untuk cuaca dingin. Tersedia dalam berbagai ukuran S hingga XXL.',
    images: [
      'https://images.unsplash.com/photo-1556821840-3a63f15732ce?w=800',
      'https://images.unsplash.com/photo-1578587018452-892bacefd3f2?w=800'
    ],
    rating: 4.9,
    reviewCount: 412
  },
  {
    id: 4,
    slug: 'celana-chino-navy',
    name: 'Celana Chino Navy',
    category: 'Celana',
    price: 195000,
    stock: 28,
    sku: 'CCN-004',
    description: 'Celana chino warna navy dengan bahan stretch yang nyaman. Desain slim fit cocok untuk tampilan kasual maupun semi-formal.',
    images: [
      'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=800',
      'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=800'
    ],
    rating: 4.5,
    reviewCount: 156
  },
  {
    id: 5,
    slug: 'dress-floral-summer',
    name: 'Dress Floral Summer',
    category: 'Dress',
    price: 175000,
    stock: 8,
    sku: 'DFS-005',
    description: 'Dress cantik dengan motif bunga yang cerah. Cocok untuk acara santai, jalan-jalan, maupun gathering.',
    images: [
      'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=800',
      'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=800'
    ],
    rating: 4.7,
    reviewCount: 203
  },
  {
    id: 6,
    slug: 'polo-shirt-hitam',
    name: 'Polo Shirt Hitam',
    category: 'Kaos',
    price: 135000,
    stock: 35,
    sku: 'PSH-006',
    description: 'Polo shirt klasik warna hitam dengan kerah rapi. Bahan pique cotton yang breathable dan anti-kusut.',
    images: [
      'https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?w=800',
      'https://images.unsplash.com/photo-1618932260643-eee4a2f652a6?w=800'
    ],
    rating: 4.4,
    reviewCount: 78
  }
]

export default defineEventHandler(() => {
  // Return the list without full description to keep payload small
  return PRODUCTS.map(({ description: _d, images, ...rest }) => ({
    ...rest,
    image: images[0]  // only first image for the listing card
  }))
})

// Export for use in other server files
export { PRODUCTS }
