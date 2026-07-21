// ── Head Composable Functions ──────────────────────────────
// A reusable composable that wraps useSeoMeta() so we don't repeat the same
// 10 keys in every single page. Any page can call useSeo({ title, description,
// image, url }) instead of managing every field manually.
//
// It accepts a MaybeRefOrGetter so you can pass either:
//   - A plain object: useSeo({ title: 'Hello' })
//   - A ref:         useSeo(computed(() => ({ title: product.value.name })))
//   - A getter fn:   useSeo(() => ({ title: product.value.name }))

export interface SeoOptions {
  title: string
  description: string
  image?: string
  url?: string
  type?: 'website' | 'article'
}

const BASE_URL = 'https://tokobaju.id'
const DEFAULT_IMAGE = `${BASE_URL}/og-default.png`

export function useSeo(options: MaybeRefOrGetter<SeoOptions>) {
  const get = () => toValue(options)

  // ── useSeoMeta() ──────────────────────────────────────
  // Recommended over useHead() for meta tags because:
  // - og: tags must use property=, not name= — useSeoMeta() handles this
  // - Full TypeScript autocompletion for every tag name
  // - Deduplication is handled automatically
  useSeoMeta({
    title:              () => get().title,
    description:        () => get().description,

    // Open Graph — used by Facebook, LinkedIn, WhatsApp link previews
    ogTitle:            () => get().title,
    ogDescription:      () => get().description,
    ogImage:            () => get().image ?? DEFAULT_IMAGE,
    ogUrl:              () => get().url,
    ogType:             () => get().type ?? 'website',

    // Twitter / X card
    twitterTitle:       () => get().title,
    twitterDescription: () => get().description,
    twitterImage:       () => get().image ?? DEFAULT_IMAGE,
  })
}
