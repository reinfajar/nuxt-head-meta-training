<template>
  <div style="font-family: Arial, sans-serif; min-height: 100vh; display: flex; flex-direction: column;">

    <!-- ── Navbar ──────────────────────────────────────────────────────── -->
    <header style="background: #1F3864; color: white; padding: 16px 32px; display: flex; align-items: center; justify-content: space-between;">
      <NuxtLink to="/" style="color: white; text-decoration: none; font-size: 22px; font-weight: bold;">
        🛍 Tokobaju
      </NuxtLink>
      <nav style="display: flex; gap: 24px;">
        <NuxtLink
          to="/"
          style="color: white; text-decoration: none;"
          active-class="nav-active"
        >Home</NuxtLink>
        <NuxtLink
          to="/products"
          style="color: white; text-decoration: none;"
          active-class="nav-active"
        >Produk</NuxtLink>
        <NuxtLink
          to="/about"
          style="color: white; text-decoration: none;"
          active-class="nav-active"
        >Tentang Kami</NuxtLink>
      </nav>
    </header>

    <!-- ── Page Content ────────────────────────────────────────────────── -->
    <main style="flex: 1; padding: 32px; max-width: 1100px; width: 100%; margin: 0 auto; box-sizing: border-box;">
      <slot />
    </main>

    <!-- ── Footer ──────────────────────────────────────────────────────── -->
    <footer style="background: #f0f4f8; border-top: 1px solid #ddd; padding: 24px 32px; text-align: center; color: #666; font-size: 14px;">
      <p>© {{ new Date().getFullYear() }} Tokobaju. All rights reserved.</p>
      <p style="margin-top: 8px; font-size: 12px; color: #999;">
        Demo project — Nuxt HTML Head Management Training Manual
      </p>
    </footer>

  </div>
</template>

<style>
* { box-sizing: border-box; }
body { margin: 0; background: #fafafa; }
a.nav-active { text-decoration: underline !important; }
</style>
