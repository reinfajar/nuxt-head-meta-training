# Tokobaju — Nuxt Head Management Demo

A demo e-commerce project built to illustrate the concepts from the
**Nuxt HTML Head Management** training manual.

## What This Project Demonstrates

| Training Topic | Where to See It |
|---|---|
| Global `app.head` config | `nuxt.config.ts` |
| `titleTemplate` | `nuxt.config.ts` + `app.vue` |
| `useSeoMeta()` for reactive meta | `pages/products/[slug].vue` |
| `useServerSeoMeta()` for crawler-only meta | `pages/products/[slug].vue` |
| `useHead()` for canonical URL + JSON-LD | `pages/products/[slug].vue` |
| Reusable SEO composable | `composables/useSeo.ts` |
| `<Head>` component syntax | `pages/about.vue` |
| Custom error page (`error.vue`) | `error.vue` |
| `useFetch()` with reactive URL | `pages/products/[slug].vue` |
| `$fetch` in event handlers | `pages/products/[slug].vue` (handleAddToCart) |

## Setup

```bash
# 1. Install dependencies
npm install

# 2. Build the app
npm run build

# 3. Start the production server
npm start
```

The app will be available at **http://localhost:3000**

## Development Mode

```bash
npm run dev
```

## Pages

- `/` — Homepage with hero and featured products
- `/products` — Product listing with category filter
- `/products/[slug]` — Product detail with full SEO (try inspecting the `<head>`)
- `/about` — About page using the `<Head>` component syntax
- Any invalid `/products/xyz` — Custom 404 error page

## Checking the SEO Output

Open any product page and **View Page Source** (not DevTools Elements —
that shows the live DOM). You will see all the meta tags, Open Graph
tags, canonical URL, and JSON-LD structured data rendered in the `<head>`
by the server before JavaScript runs.

This confirms that search engine crawlers see the correct metadata.
