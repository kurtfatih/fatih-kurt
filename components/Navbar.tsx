import { motion } from 'framer-motion'
import { useRouter } from 'next/router'
import Link from 'next/link'
import { useTranslate } from '../hooks/useTranslate'
import { Icon } from './Icon'

export function NavBar() {
  const router = useRouter()
  const copy = useTranslate(router.locale)('navbar')
  const links = {
    '/': copy.home,
    '/about': copy.aboutme,
    '/skills': copy.skills,
    '/jobs': copy.jobs,
  }
  return (
    <header className="siteHeader">
      <Link href="/">
        <a className="brand" aria-label="Fatih Kurt">
          <svg
            width="60"
            height="36"
            viewBox="0 0 60 36"
            aria-hidden="true"
            fill="currentColor"
          >
            <path d="M1 3h24v6H8v6h13v6H8v12H1zm26 0h7v12L45 3h9L40 17l14 16h-9L34 20v13h-7z" />
            <circle cx="57" cy="30" r="3" fill="var(--accent)" />
          </svg>
        </a>
      </Link>
      <nav>
        {Object.entries(links).map(([url, title]) => {
          const active =
            router.pathname === url || router.pathname.startsWith(url + '/')
          return (
            <Link key={url} href={url}>
              <a aria-current={active ? 'page' : undefined}>
                {title}
                {active && (
                  <motion.span
                    aria-hidden="true"
                    className="navIndicator"
                    layoutId="active-page"
                    transition={{ type: 'spring', stiffness: 460, damping: 36 }}
                  />
                )}
              </a>
            </Link>
          )
        })}
      </nav>
      <label className="locale">
        <Icon name="globe" size={17} />
        <select
          aria-label={router.locale === 'tr' ? 'Dil' : 'Language'}
          value={router.locale}
          onChange={(e) =>
            router.push(router.asPath, router.asPath, {
              locale: e.target.value,
            })
          }
        >
          <option value="en">EN</option>
          <option value="tr">TR</option>
        </select>
        <Icon name="chevron" size={14} />
      </label>
    </header>
  )
}
