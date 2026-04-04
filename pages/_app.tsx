import { ChakraProvider, extendTheme } from '@chakra-ui/react'
import type { AppProps } from 'next/app'
import Head from 'next/head'
import { NavBar } from '../components/Navbar'
import { chakraConfig } from '../lib/chakra'
import { Fonts } from '../components/Fonts'
import { Layout } from '../components/Layout'
import { Header } from '../components/Header'
import { Section } from '../components/Section'
import { useEffect, useMemo } from 'react'
import { useRouter } from 'next/router'
import * as gtag from '../lib/google/gtag'
import {
  OG_IMAGE_URL,
  OG_LOGO_URL,
  buildAbsoluteUrl,
  getCanonicalPageUrl,
  getPathWithoutLocale,
  getSiteMetaStrings,
  resolveSiteMetaLocale,
} from '../constant/siteMeta'

const theme = extendTheme({
  ...chakraConfig,
})
function MyApp({ Component, pageProps }: AppProps) {
  const router = useRouter()
  const locale = useMemo(
    () => resolveSiteMetaLocale(router.asPath, router.locale),
    [router.asPath, router.locale]
  )
  const meta = useMemo(() => getSiteMetaStrings(locale), [locale])
  const pathWithoutLocale = useMemo(
    () => getPathWithoutLocale(router.asPath, locale),
    [router.asPath, locale]
  )
  const ogUrl = useMemo(
    () => getCanonicalPageUrl(router.asPath, locale),
    [router.asPath, locale]
  )
  const enPageUrl = useMemo(
    () => buildAbsoluteUrl(pathWithoutLocale, 'en'),
    [pathWithoutLocale]
  )
  const trPageUrl = useMemo(
    () => buildAbsoluteUrl(pathWithoutLocale, 'tr'),
    [pathWithoutLocale]
  )

  useEffect(() => {
    const handleRouteChange = (url: URL) => {
      /* invoke analytics function only for production */
      if (process.env.NODE_ENV === 'production') gtag.pageview(url)
    }
    router.events.on('routeChangeComplete', handleRouteChange)
    return () => {
      router.events.off('routeChangeComplete', handleRouteChange)
    }
  }, [router.events])

  return (
    <ChakraProvider theme={theme}>
      <Head>
        <title>{meta.title}</title>
        <meta name="description" content={meta.description} />

        <meta
          name="viewport"
          content="width=device-width, initial-scale=1, viewport-fit=cover"
        />
        <meta name="theme-color" content="#000000" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta
          name="apple-mobile-web-app-status-bar-style"
          content="black-translucent"
        />

        <link rel="canonical" href={ogUrl} />
        <link rel="alternate" hrefLang="en" href={enPageUrl} />
        <link rel="alternate" hrefLang="tr" href={trPageUrl} />

        <meta property="og:type" content="website" />
        <meta property="og:url" content={ogUrl} />
        <meta property="og:locale" content={meta.ogLocale} />
        <meta
          property="og:locale:alternate"
          content={locale === 'tr' ? 'en_US' : 'tr_TR'}
        />
        <meta property="og:site_name" content="fatih-kurt.com" />
        <meta property="og:title" content={meta.title} />
        <meta property="og:description" content={meta.description} />
        <meta property="og:image" content={OG_IMAGE_URL} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content={meta.ogImageAlt} />
        <meta property="og:logo" content={OG_LOGO_URL} />

        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={meta.title} />
        <meta name="twitter:description" content={meta.description} />
        <meta name="twitter:image" content={OG_IMAGE_URL} />
      </Head>
      <Fonts />
      <Layout>
        <Header>
          <NavBar />
        </Header>
        <Section>
          <Component {...pageProps} />
        </Section>
      </Layout>
    </ChakraProvider>
  )
}

// MyApp.getInitialProps = async (appContext: any) => {
//   // calls page's `getInitialProps` and fills `appProps.pageProps`
//   const pageProps = await App.getInitialProps(appContext)

//   return { ...pageProps }
// }

export default MyApp
