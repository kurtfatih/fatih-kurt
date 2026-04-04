import * as React from 'react'
import sanityClient from '../../client'
import { ShowCaseCard } from '../../components/ShowCaseCard'
import { Box, SimpleGrid } from '@chakra-ui/react'
import { GetStaticProps, NextPage } from 'next'
import { useRouter } from 'next/router'
import Head from 'next/head'
import { useTranslate } from '../../hooks/useTranslate'
import { motion } from 'framer-motion'

const MotionBox = motion(Box)

const variants = {
  hidden: { opacity: 0 },
  enter: { opacity: 1 },
  exit: { opacity: 0 },
}

interface PostsProps {
  posts: {
    _createdAt: string
    _id: string
    description: string
    title: string
    slug: string
    imageUrl: string
    tags: string[]
    sourceUrl: string
    projectUrl: string
  }[]
}

export const getStaticProps: GetStaticProps<PostsProps> = async ({
  locale,
}) => {
  const isTurkish = locale?.toLowerCase() === 'tr'
  const title = isTurkish ? 'content.title.tr' : 'content.title.en'
  const description = isTurkish
    ? 'content.description.tr'
    : 'content.description.en'

  const query = `
    *[_type == "jobs"] | order(order asc) {_createdAt,_id,order,"title":${title},"description":${description},"slug":slug.current,"imageUrl": image.asset->url,"tags":content.tags,"sourceUrl":source_url,"projectUrl":project_url}
  `
  try {
    const posts = await sanityClient.fetch(query)
    if (posts.length === 0) {
      return {
        notFound: true,
      }
    }

    return { props: { posts }, revalidate: 30 }
  } catch (e) {
    return {
      notFound: true,
    }
  }
}

type JobItems = {
  id: string
  tags: string[]
  description: string
  title: string
  img: { _alt: string; src: string }
  slug: string
  sourceUrl: string
  projectUrl: string
}[]

const Jobs: NextPage<PostsProps> = ({ posts }) => {
  // posts.map(({ body }) => console.log(body.map({children})))
  // post.map(({ title, description }) => console.log(title, desription))
  const router = useRouter()
  const translate = useTranslate(router.locale)
  const jobsItems: JobItems = posts.map(
    ({ _id, description, tags, title, imageUrl, slug, sourceUrl, projectUrl }) => {
      const newJobItem = {
        id: _id,
        title,
        description,
        img: { _alt: 'ipsum', src: imageUrl },
        slug,
        tags,
        sourceUrl,
        projectUrl,
      }
      return newJobItem
    }
  )

  const handleShowCaseCardClick = (slug: string) => {
    router.push(router.pathname + `/${slug}`)
  }

  const skillParam = router.query.skill
  const skillFilter = React.useMemo(() => {
    if (!router.isReady) return null
    const raw = skillParam
    if (raw === undefined) return null
    const s = Array.isArray(raw) ? raw[0] : raw
    try {
      const decoded = decodeURIComponent(s).trim()
      return decoded || null
    } catch {
      return s.trim() || null
    }
  }, [router.isReady, skillParam])

  const filteredItems = React.useMemo(() => {
    if (!skillFilter) return jobsItems
    const f = skillFilter.toLowerCase()
    const matched = jobsItems.filter((j) =>
      j.tags.some((t) => t.trim().toLowerCase() === f)
    )
    return matched.length > 0 ? matched : jobsItems
  }, [jobsItems, skillFilter])

  const jobsCopy = translate('jobs')

  const clearSkillFilter = () => {
    router.push({ pathname: router.pathname }, undefined, { shallow: true })
  }

  return (
    <>
      {/* Full-screen glassmorphism overlay over background image */}
      <Box
        position="fixed"
        top="-50px"
        left="-50px"
        right="-50px"
        bottom="-50px"
        sx={{
          backdropFilter: 'blur(18px)',
          WebkitBackdropFilter: 'blur(18px)',
        }}
        background="rgba(0, 0, 0, 0.25)"
        zIndex={-1}
        pointerEvents="none"
      />
      <Head>
        <title>{jobsCopy.head.headTitle}</title>
        <meta name="description" content={jobsCopy.head.headDescription} />
      </Head>
      <MotionBox
        variants={variants}
        initial="hidden"
        animate="enter"
        exit="exit"
        transition={{ duration: 0.3 }}
        minH="100%"
        padding={{ base: '2em 1.5em', md: '3em' }}
        background="transparent"
        position="relative"
        zIndex={1}
        id="jobs-container"
      >
        {skillFilter && (
          <Box mb="1.5em" w="full" display="flex" justifyContent="flex-start">
            <Box
              as="button"
              type="button"
              onClick={clearSkillFilter}
              border="1px solid"
              borderColor="whiteAlpha.400"
              px="5"
              py="2.5"
              fontSize="sm"
              letterSpacing="widest"
              color="whiteAlpha.900"
              bg="rgba(255,255,255,0.08)"
              textTransform="uppercase"
              fontWeight="medium"
              whiteSpace="nowrap"
              transition="all 0.2s"
              cursor="pointer"
              _hover={{
                borderColor: 'whiteAlpha.600',
                bg: 'whiteAlpha.100',
                color: 'white',
              }}
            >
              {jobsCopy.showAll}
            </Box>
          </Box>
        )}
        <SimpleGrid
          id="jobs-wrapper"
          columns={{ base: 1, md: 2, lg: 3 }}
          gap="1.5em"
          margin="auto"
        >
          {filteredItems.map(
            ({ id, slug, tags, description, img, title, sourceUrl, projectUrl }) => {
              return (
                <ShowCaseCard
                  onClick={handleShowCaseCardClick}
                  slug={slug}
                  key={id}
                  tags={tags}
                  description={description}
                  title={title}
                  img={img}
                  createdAt="new"
                  sourceUrl={sourceUrl}
                  projectUrl={projectUrl}
                />
              )
            }
          )}
        </SimpleGrid>
      </MotionBox>
    </>
  )
}
export default Jobs
// export async function getStaticProps() {

//   // It's important to default the slug so that it doesn't return "undefined"
//   const post = await client.fetch(
//     `
//     *[_type == "post" && slug.current == $slug][0]
//   `,
//     { slug }
//   )
//   return {
//     props: {
//       post
//     }
//   }
// }
