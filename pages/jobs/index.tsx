import * as React from 'react'
import sanityClient from '../../client'
import { ShowCaseCard } from '../../components/ShowCaseCard'
import { Box, Flex } from '@chakra-ui/react'
import { GetStaticProps, NextPage } from 'next'
import { useRouter } from 'next/router'
import { useTranslate } from '../../hooks/useTranslate'
interface PostsProps {
  posts: {
    _createdAt: string
    _id: string
    description: string
    title: string
    slug: string
    imageUrl: string
    screenshots: string[] | null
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
    *[_type == "jobs"] | order(order asc) {_createdAt,_id,order,"title":${title},"description":${description},"slug":slug.current,"imageUrl": image.asset->url,"screenshots":image_collection[].asset->url,"tags":content.tags,"sourceUrl":source_url,"projectUrl":project_url}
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

const Jobs: NextPage<PostsProps> = ({ posts }) => {
  const router = useRouter()
  const translate = useTranslate(router.locale)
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
    if (!skillFilter) return posts
    const f = skillFilter.toLowerCase()
    const matched = posts.filter((j) =>
      j.tags.some((t) => t.trim().toLowerCase() === f)
    )
    return matched.length > 0 ? matched : posts
  }, [posts, skillFilter])

  const jobsCopy = translate('jobs')

  const clearSkillFilter = () => {
    router.push({ pathname: router.pathname }, undefined, { shallow: true })
  }

  return (
    <div className="subpage">
      <h1>{translate('navbar').jobs}</h1>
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
      <Flex id="jobs-wrapper" direction="column" gap="24px">
        {filteredItems.map((post) => (
          <ShowCaseCard
            key={post._id}
            createdAt={post._createdAt}
            slug={post.slug}
            tags={post.tags}
            description={post.description}
            title={post.title}
            screenshots={post.screenshots ?? []}
            img={{ _alt: post.title, src: post.imageUrl }}
            sourceUrl={post.sourceUrl}
            projectUrl={post.projectUrl}
          />
        ))}
      </Flex>
    </div>
  )
}
export default Jobs
