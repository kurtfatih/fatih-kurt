import { useRouter } from 'next/router'
import { useTranslate } from '../../hooks/useTranslate'
import { Icon } from '../../components/Icon'

export default function About() {
  const { locale } = useRouter()
  const { header, greetings, social, languages, quote } =
    useTranslate(locale)('aboutme')
  return (
    <article className="subpage">
      <h1>{header}</h1>
      <section>
        <h2>{greetings.headline}</h2>
        <div>
          <p>{greetings.subtext1}</p>
          <p className="setupTitle">{greetings.subtext2}</p>
          <p>{greetings.subtext3}</p>
          <p>{greetings.subtext4}</p>
        </div>
      </section>
      <section>
        <h2>{quote.headline}</h2>
        <p>{quote.subText1}</p>
      </section>
      <section>
        <h2>{languages.headline}</h2>
        <div>
          <p>{languages.subText1}</p>
          <p>{languages.subText2}</p>
        </div>
      </section>
      <section>
        <h2>{social.headline}</h2>
        <div className="socialLinks">
          <a href="mailto:fatihkurt387@gmail.com">
            {social.subLinkText2}
            <Icon name="arrow" size={17} />
          </a>
          <a href="https://www.linkedin.com/in/fatih-kurt387/">
            {social.subLinkText23}
            <Icon name="arrow" size={17} />
          </a>
          <a href="https://www.youtube.com/channel/UCDyFIpOt_mOYvT_scc1MzcQ">
            {social.subLinkText1}
            <Icon name="arrow" size={17} />
          </a>
        </div>
      </section>
    </article>
  )
}
