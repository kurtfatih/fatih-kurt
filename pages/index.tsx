import { PortraitLight } from '../components/PortraitLight'
import Head from 'next/head'
import { useRouter } from 'next/router'
import { useTranslate } from '../hooks/useTranslate'
import { Icon } from '../components/Icon'

export default function Home() {
  const { locale } = useRouter()
  const copy = useTranslate(locale)('home')
  return (
    <div className="home">
      <Head>
        <meta name="author" content="Fatih Kurt" />
        <link rel="preload" as="image" href="/bg.jpeg" />
      </Head>
      <PortraitLight />
      <div className="hero">
        <div className="intro">
          <p className="eyebrow">{copy.heroSubTitle}</p>
          <h1>
            Fatih Kurt<span>.</span>
          </h1>
          <p className="summary">{copy.heroSubText}</p>
          <div className="actions">
            <a
              href="https://cal.com/fatih-kurt-czxjxy/30min"
              target="_blank"
              rel="noopener noreferrer"
            >
              {copy.heroBadge3}
              <Icon name="arrow" />
            </a>
            <a
              href={
                locale === 'tr'
                  ? '/fatih-kurt-cv.pdf'
                  : '/eng/fatih-kurt-cv.pdf'
              }
              download
            >
              <Icon name="download" size={18} />
              {copy.heroButtonText}
            </a>
          </div>
        </div>
      </div>
      <footer className="credentials">
        <div className="facts">
          <span>
            <Icon name="work" size={23} />
            {copy.heroBadge1}
          </span>
          <a
            href="https://www.upwork.com/freelancers/~019073071890961c3b?mp_source=share"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Icon name="medal" size={24} />
            {copy.heroBadge2}
          </a>
          <span>
            <Icon name="star" size={23} />
            {copy.heroBadge2Sub}
          </span>
        </div>
        <div className="profiles">
          <a
            href="https://github.com/kurtfatih"
            aria-label="GitHub"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="github" />
          </a>
          <a
            href="https://www.linkedin.com/in/fatih-kurt387/"
            aria-label="LinkedIn"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="linkedin" />
          </a>
          <a
            href="mailto:fatihkurt387@gmail.com"
            aria-label={locale === 'tr' ? 'E-posta' : 'Email'}
          >
            <Icon name="mail" size={24} />
          </a>
        </div>
      </footer>
    </div>
  )
}
