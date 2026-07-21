<script setup lang="ts">
// ── <Head> Component ───────────────────────────────────────
// This page uses the <Head> component in the template instead of useHead()
// in the script — both are valid and call the same Unhead system under the hood.
// The <Head> component is useful when your metadata feels more natural to
// co-locate with your template markup.
</script>

<template>
  <div>
    <!-- ── <Head> component syntax ────────────────────── -->
    <!-- Capitalised tags: <Title>, <Meta>, <Link> — auto-imported by Nuxt -->
    <!-- They do the same thing as useHead() but written in the template -->
    <Head>
      <Title>Tentang Kami</Title>
      <Meta name="description" content="Tokobaju didirikan tahun 2020 dengan misi menghadirkan fashion berkualitas untuk semua kalangan Indonesia." />
      <Meta property="og:title" content="Tentang Kami | Tokobaju" />
      <Meta property="og:description" content="Kenali lebih dekat tim dan misi di balik Tokobaju." />
      <Link rel="canonical" href="https://tokobaju.id/about" />
    </Head>

    <h1 style="color: #1F3864; margin-bottom: 8px;">Tentang Tokobaju</h1>
    <p style="color: #666; margin-bottom: 40px; font-size: 18px;">
      Fashion berkualitas untuk semua kalangan Indonesia.
    </p>

    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 40px; margin-bottom: 48px;">
      <div>
        <h2 style="color: #1F3864;">Misi Kami</h2>
        <p style="color: #444; line-height: 1.8;">
          Tokobaju didirikan tahun 2020 dengan misi sederhana: menghadirkan pakaian berkualitas
          premium dengan harga yang terjangkau untuk semua kalangan di Indonesia. Kami percaya
          setiap orang berhak tampil percaya diri tanpa harus merogoh kocek dalam-dalam.
        </p>
      </div>
      <div>
        <h2 style="color: #1F3864;">Kenapa Tokobaju?</h2>
        <ul style="color: #444; line-height: 2;">
          <li>🚚 Pengiriman ke seluruh Indonesia</li>
          <li>✅ Jaminan kualitas produk</li>
          <li>🔄 Garansi 30 hari retur</li>
          <li>💬 Customer service 24/7</li>
          <li>🔒 Pembayaran aman dan terpercaya</li>
        </ul>
      </div>
    </div>

    <div style="background: #e8f0fe; border-radius: 16px; padding: 40px; text-align: center;">
      <h2 style="color: #1F3864; margin-bottom: 8px;">Siap Berbelanja?</h2>
      <p style="color: #444; margin-bottom: 24px;">Temukan koleksi fashion terlengkap kami sekarang.</p>
      <NuxtLink
        to="/products"
        style="background: #1F3864; color: white; padding: 14px 32px; border-radius: 8px; text-decoration: none; font-weight: bold;"
      >
        Lihat Produk →
      </NuxtLink>
    </div>
  </div>
</template>
