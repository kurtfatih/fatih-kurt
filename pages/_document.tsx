import Document, { Html, Head, Main, NextScript, DocumentContext } from 'next/document'
import { resolveSiteMetaLocale } from '../constant/siteMeta'
import { GA_TRACKING_ID } from '../lib/google/gtag'

type Props = { siteMetaLocale: ReturnType<typeof resolveSiteMetaLocale> }

export default class MyDocument extends Document<Props> {
  static async getInitialProps(ctx: DocumentContext) {
    const initialProps = await Document.getInitialProps(ctx)
    const pathForLocale = ctx.asPath ?? ctx.pathname ?? '/'
    const siteMetaLocale = resolveSiteMetaLocale(pathForLocale, ctx.locale)
    return { ...initialProps, siteMetaLocale }
  }

  render() {
    const lang = this.props.siteMetaLocale === 'tr' ? 'tr' : 'en'
    return (
      <Html lang={lang}>
        <Head />
        {/* enable analytics script only for production */}
        {process.env.NODE_ENV === 'production' && (
          <>
            <script
              async
              src={`https://www.googletagmanager.com/gtag/js?id=${GA_TRACKING_ID}`}
            />
            <script
              // eslint-disable-next-line react/no-danger
              dangerouslySetInnerHTML={{
                __html: `
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${GA_TRACKING_ID}', {
              page_path: window.location.pathname,
            });
          `,
              }}
            />
          </>
        )}
        <body>
          <Main />
          <NextScript />
        </body>
      </Html>
    )
  }
}
