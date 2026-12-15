import Link from 'next/link'
import sanityClient from '../../client'
import { useRouter } from 'next/router'
import { GetStaticProps, NextPage } from 'next/types'
import { useTranslate } from '../../hooks/useTranslate'
type SkillsType = {
  skills: { _key: string; skill_name: string; skill_value: number }[]
  skills_title: string
}
interface SkillsPropsI {
  backend: SkillsType
  frontend: SkillsType
  languages: SkillsType
}

export const getStaticProps: GetStaticProps<SkillsPropsI> = async () => {
  const query = `
  *[_type == "skills" ]{skills_title,skills}
  `
  try {
    const skills = await sanityClient.fetch(query)
    if (skills.length === 0) {
      return {
        notFound: true,
      }
    }

    const languagesSkills = skills.filter(
      (skillObj: SkillsType) => skillObj.skills_title === 'Languages'
    )[0]

    const frontendSkills = skills.filter(
      (skillObj: SkillsType) => skillObj.skills_title === 'Frontend'
    )[0]

    const backendSkills = skills.filter(
      (skillObj: SkillsType) => skillObj.skills_title === 'Backend'
    )[0]

    return {
      props: {
        backend: backendSkills,
        frontend: frontendSkills,
        languages: languagesSkills,
      },
      revalidate: 60,
    }
  } catch (e) {
    return {
      notFound: true,
    }
  }
}

const Skills: NextPage<SkillsPropsI> = ({ backend, frontend, languages }) => {
  const { locale } = useRouter()
  const copy = useTranslate(locale)('skills')
  return (
    <article className="subpage">
      <h1>{copy.header}</h1>
      {[frontend, backend, languages].map((group) => (
        <section key={group.skills_title}>
          <h2>
            {group === languages ? copy.subHeadline1 : group.skills_title}
          </h2>
          <div className="skillLinks">
            {group.skills.map(({ _key, skill_name }) => (
              <Link
                key={_key}
                href={{ pathname: '/jobs', query: { skill: skill_name } }}
              >
                <a>{skill_name}</a>
              </Link>
            ))}
          </div>
        </section>
      ))}
    </article>
  )
}
export default Skills
