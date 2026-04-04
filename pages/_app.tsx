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
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        <meta name="theme-color" content="#000000" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />

        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://fatih-kurt.com" />
        <meta
          property="og:title"
          content="Fatih Kurt | Full Stack Developer for Web, Mobile &amp; APIs"
        />
        <meta
          property="og:description"
          content="6+ years shipping React, React Native, and Node.js apps for startups and teams. Upwork Top Rated Plus. Browse projects or book an intro at fatih-kurt.com."
        />
        <meta property="og:image" content="https://fatih-kurt.com/og.jpeg" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta
          property="og:image:alt"
          content="Fatih Kurt — Full Stack App Developer. Visit fatih-kurt.com to book a free intro call."
        />
        <meta property="og:logo" content="https://fatih-kurt.com/favicon.ico" />

        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content="Fatih Kurt | Full Stack Developer for Web, Mobile &amp; APIs"
        />
        <meta
          name="twitter:description"
          content="6+ years shipping React, React Native, and Node.js apps for startups and teams. Upwork Top Rated Plus. Browse projects or book an intro at fatih-kurt.com."
        />
        <meta name="twitter:image" content="https://fatih-kurt.com/og.jpeg" />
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
