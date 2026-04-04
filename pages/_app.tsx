import { ChakraProvider, extendTheme } from '@chakra-ui/react'
import type { AppProps } from 'next/app'
import Head from 'next/head'
import { NavBar } from '../components/Navbar'
import { chakraConfig } from '../lib/chakra'
import { Fonts } from '../components/Fonts'
import { Layout } from '../components/Layout'
import { Header } from '../components/Header'
import { Section } from '../components/Section'
import { useEffect } from 'react'
import { useRouter } from 'next/router'
import * as gtag from '../lib/google/gtag'
import {
  OG_IMAGE_ALT,
  OG_IMAGE_URL,
  OG_LOGO_URL,
  SITE_DESCRIPTION,
  SITE_TITLE,
  SITE_URL,
} from '../constant/siteMeta'

const theme = extendTheme({
  ...chakraConfig,
})
function MyApp({ Component, pageProps }: AppProps) {
  const router = useRouter()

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
        <title>{SITE_TITLE}</title>
        <meta name="description" content={SITE_DESCRIPTION} />

        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        <meta name="theme-color" content="#000000" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />

        <meta property="og:type" content="website" />
        <meta property="og:url" content={SITE_URL} />
        <meta property="og:site_name" content="fatih-kurt.com" />
        <meta property="og:title" content={SITE_TITLE} />
        <meta property="og:description" content={SITE_DESCRIPTION} />
        <meta property="og:image" content={OG_IMAGE_URL} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content={OG_IMAGE_ALT} />
        <meta property="og:logo" content={OG_LOGO_URL} />

        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={SITE_TITLE} />
        <meta name="twitter:description" content={SITE_DESCRIPTION} />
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
