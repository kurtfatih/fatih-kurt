/** SEO / Open Graph — English and Turkish; URLs use Next.js i18n paths (/… vs /tr/…). */

export const SITE_URL = 'https://fatih-kurt.com'

export const OG_IMAGE_URL = `${SITE_URL}/og.jpeg`
export const OG_LOGO_URL = `${SITE_URL}/favicon.ico`

export type SiteMetaLocale = 'en' | 'tr'

const en = {
  title: 'Fatih Kurt | Full Stack Developer for Web, Mobile & APIs',
  description:
    '6+ years shipping React, React Native, and Node.js apps for startups and teams. Upwork Top Rated Plus. Browse projects or book an intro at fatih-kurt.com.',
  ogImageAlt:
    'Fatih Kurt, full stack developer working with React, React Native, and Node.js. Portrait and portfolio at fatih-kurt.com.',
  ogLocale: 'en_US',
} as const

const tr = {
  title: 'Fatih Kurt | Web, Mobil ve API için Full Stack Geliştirici',
  description:
    'React, React Native ve Node.js ile startuplar ve ekipler için 6+ yıl üretim kalitesinde uygulamalar. Upwork Top Rated Plus. Projeler ve tanışma: fatih-kurt.com.',
  ogImageAlt:
    'React, React Native ve Node.js ile çalışan full stack geliştirici Fatih Kurt’un portresi ve portföy adresi fatih-kurt.com.',
  ogLocale: 'tr_TR',
} as const

export function getSiteMetaStrings(locale: SiteMetaLocale) {
  return locale === 'tr' ? tr : en
}

/**
 * Prefer the URL path: on `/tr` and `/tr/...`, `router.locale` is sometimes missing (e.g. index /
 * certain crawlers), which incorrectly produced English meta. Path prefix is the source of truth.
 */
export function resolveSiteMetaLocale(
  asPath: string,
  routerLocale: string | undefined
): SiteMetaLocale {
  const pathOnly = asPath.split('?')[0].split('#')[0] || '/'
  const p = pathOnly.replace(/\/$/, '') || '/'
  if (p === '/tr' || p.startsWith('/tr/')) return 'tr'
  if (routerLocale === 'tr') return 'tr'
  return 'en'
}

/**
 * Strip i18n prefix from `router.asPath` so we get a locale-agnostic path (e.g. `/jobs/foo`).
 * `router.pathname` stays `/jobs/[slug]` for dynamic routes, so asPath is required for correct canonical URLs.
 */
export function getPathWithoutLocale(
  asPath: string,
  locale: SiteMetaLocale
): string {
  const pathOnly = asPath.split('?')[0].split('#')[0] || '/'
  const p = pathOnly.replace(/\/$/, '') || '/'
  if (locale !== 'tr') return p
  if (p === '/tr') return '/'
  if (p.startsWith('/tr/')) return p.slice(3) || '/'
  return p
}

export function buildAbsoluteUrl(
  pathWithoutLocale: string,
  targetLocale: SiteMetaLocale
): string {
  const base = SITE_URL.replace(/\/$/, '')
  if (targetLocale === 'tr') {
    return pathWithoutLocale === '/'
      ? `${base}/tr`
      : `${base}/tr${pathWithoutLocale}`
  }
  return pathWithoutLocale === '/' ? `${base}/` : `${base}${pathWithoutLocale}`
}

export function getCanonicalPageUrl(
  asPath: string,
  locale: SiteMetaLocale
): string {
  const pathWithoutLocale = getPathWithoutLocale(asPath, locale)
  return buildAbsoluteUrl(pathWithoutLocale, locale)
}

export function getAlternatePageUrl(
  asPath: string,
  locale: SiteMetaLocale
): string {
  const pathWithoutLocale = getPathWithoutLocale(asPath, locale)
  const other: SiteMetaLocale = locale === 'tr' ? 'en' : 'tr'
  return buildAbsoluteUrl(pathWithoutLocale, other)
}
