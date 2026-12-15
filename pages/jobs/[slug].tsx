import { ProjectViewer } from '../../components/ProjectViewer'
import { Icon } from '../../components/Icon'
import { ProjectDate } from '../../components/ProjectDate'
import * as React from 'react'
import { useState } from 'react'
import Image from 'next/image'
import { GetStaticPaths, GetStaticProps, NextPage } from 'next'
import sanityClient from '../../client'
import { Box, Flex, useDisclosure } from '@chakra-ui/react'
import { useRouter } from 'next/router'
import { useTranslate } from '../../hooks/useTranslate'
import { motion, AnimatePresence } from 'framer-motion'

const MotionBox = motion(Box)

const pageVariants = {
  hidden: { opacity: 0, y: 12 },
  enter: { opacity: 1, y: 0 },
  exit: { opacity: 0 },
}

// ── Icons ────────────────────────────────────────────────────────────────────

const ArrowLeftIcon = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M19 12H5M12 5l-7 7 7 7" />
  </svg>
)

const StarIcon = () => (
  <svg
    width="13"
    height="13"
    viewBox="0 0 24 24"
    fill="currentColor"
    stroke="none"
  >
    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
  </svg>
)

const LayersIcon = () => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <polygon points="12 2 2 7 12 12 22 7 12 2" />
    <polyline points="2 17 12 22 22 17" />
    <polyline points="2 12 12 17 22 12" />
  </svg>
)

const CheckIcon = () => (
  <svg
    width="13"
    height="13"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <polyline points="20 6 9 17 4 12" />
  </svg>
)

const CodeIcon = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
  </svg>
)

const ExternalLinkIcon = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
    <polyline points="15 3 21 3 21 9" />
    <line x1="10" y1="14" x2="21" y2="3" />
  </svg>
)

// ── Shared glass card style ───────────────────────────────────────────────────

const glassCard = {
  borderRadius: '20px',
  background: 'rgba(255,255,255,0.07)',
  border: '1px solid rgba(255,255,255,0.13)',
  boxShadow: '0 8px 32px rgba(0,0,0,0.2)',
  backdropFilter: 'blur(14px)',
  WebkitBackdropFilter: 'blur(14px)',
}

// ── Data fetching ─────────────────────────────────────────────────────────────

interface KeyHighlightsData {
  en?: string[] | null
  tr?: string[] | null
}

interface JobDetailProps {
  _createdAt: string
  _id: string
  description: string
  mainImage: string
  imageCollection: { asset: { url: string } }[]
  slug: string
  tags: string[]
  title: string
  projectUrl: string
  sourceUrl: string
  keyHighlights?: KeyHighlightsData | null
}

export const getStaticProps: GetStaticProps = async ({ locale, params }) => {
  try {
    const isTurkish = locale?.toLowerCase() === 'tr'
    const title = isTurkish ? 'content.title.tr' : 'content.title.en'
    const description = isTurkish
      ? 'content.description.tr_long'
      : 'content.description.en_long'
    const query = `
    *[_type == "jobs" && slug.current == "${params?.slug}"][0] {_createdAt,_id,"title":${title},"description":${description},"slug":slug.current,"mainImage":image.asset->url,"imageCollection":image_collection[]{asset->{url}},"tags":content.tags,"projectUrl":project_url,"sourceUrl":source_url,"keyHighlights":keyHighlights}
  `
    const job = await sanityClient.fetch(query)
    if (!job) return { notFound: true }

    return { props: { ...job }, revalidate: 30 }
  } catch (e) {
    return { notFound: true }
  }
}

export const getStaticPaths: GetStaticPaths = async () => {
  const jobs = await sanityClient.fetch(
    `*[_type == "jobs"] | order(_createdAt desc) {"slug":slug.current}`
  )
  const pathsEn = jobs.map(({ slug }: { slug: string }) => ({
    params: { slug },
    locale: 'en',
  }))
  const pathsTr = jobs.map(({ slug }: { slug: string }) => ({
    params: { slug },
    locale: 'tr',
  }))
  return { paths: [...pathsEn, ...pathsTr], fallback: 'blocking' }
}

// ── Tag colour palette ────────────────────────────────────────────────────────

const TAG_PALETTE = [
  {
    bg: 'rgba(167,139,250,0.15)',
    color: '#c4b5fd',
    border: 'rgba(167,139,250,0.3)',
  },
  {
    bg: 'rgba(96,165,250,0.15)',
    color: '#93c5fd',
    border: 'rgba(96,165,250,0.3)',
  },
  {
    bg: 'rgba(52,211,153,0.15)',
    color: '#6ee7b7',
    border: 'rgba(52,211,153,0.3)',
  },
  {
    bg: 'rgba(251,191,36,0.15)',
    color: '#fcd34d',
    border: 'rgba(251,191,36,0.3)',
  },
  {
    bg: 'rgba(251,113,133,0.15)',
    color: '#fda4af',
    border: 'rgba(251,113,133,0.3)',
  },
  {
    bg: 'rgba(56,189,248,0.15)',
    color: '#7dd3fc',
    border: 'rgba(56,189,248,0.3)',
  },
  {
    bg: 'rgba(244,114,182,0.15)',
    color: '#f9a8d4',
    border: 'rgba(244,114,182,0.3)',
  },
  {
    bg: 'rgba(192,132,252,0.15)',
    color: '#d8b4fe',
    border: 'rgba(192,132,252,0.3)',
  },
]

// ── Component ─────────────────────────────────────────────────────────────────

const JobDetail: NextPage<JobDetailProps> = ({
  _createdAt,
  description,
  imageCollection,
  keyHighlights,
  mainImage,
  projectUrl,
  tags,
  title,
  sourceUrl,
}) => {
  const router = useRouter()
  const translate = useTranslate(router.locale)

  const allImages = [
    mainImage,
    ...(imageCollection?.map(({ asset }) => asset?.url) ?? []),
  ].filter(Boolean)
  const [selectedIndex, setActiveIndex] = useState(0)
  const activeIndex = selectedIndex < allImages.length ? selectedIndex : 0
  const viewer = useDisclosure()
  const { openImage, selectImage } = translate('jobs_detail')

  const highlightsRaw =
    router.locale?.toLowerCase() === 'tr'
      ? keyHighlights?.tr
      : keyHighlights?.en
  const highlights = (highlightsRaw ?? []).map((s) => s.trim()).filter(Boolean)

  return (
    <>
      {/* Full-screen glassmorphism backdrop */}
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
        background="rgba(0,0,0,0.25)"
        zIndex={-1}
        pointerEvents="none"
      />

      <Box
        h="inherit"
        overflowY="auto"
        position="relative"
        zIndex={1}
        padding={{ base: '1.25em 0', md: '2em' }}
      >
        {/* Max-width centred container */}
        <Box maxW="1400px" mx="auto">
          {/* ── Back button ── */}
          <Box
            as="button"
            onClick={() => router.back()}
            display="inline-flex"
            alignItems="center"
            gap="8px"
            mb="1.5em"
            px="16px"
            py="8px"
            borderRadius="full"
            fontSize="14px"
            fontWeight="500"
            color="whiteAlpha.800"
            sx={{
              ...glassCard,
              backdropFilter: 'blur(10px)',
              WebkitBackdropFilter: 'blur(10px)',
              cursor: 'pointer',
            }}
            transition="all 0.2s"
            _hover={{ color: 'white', background: 'rgba(255,255,255,0.12)' }}
          >
            <ArrowLeftIcon />
            {translate('jobs_detail').backButton}
          </Box>

          {/* ── Two-column grid ── */}
          <Flex
            gap="1.5em"
            flexDir={{ base: 'column', lg: 'row' }}
            alignItems={{ base: 'stretch', lg: 'flex-start' }}
          >
            {/* ── LEFT: Image gallery ── */}
            <Box w={{ base: '100%', lg: '55%' }} flexShrink={0}>
              <ProjectViewer
                title={title}
                images={allImages}
                index={activeIndex}
                isOpen={viewer.isOpen}
                onClose={viewer.onClose}
                onSelect={setActiveIndex}
              />
              {/* Hero image */}
              <Box
                as="button"
                type="button"
                display="block"
                w="full"
                className="galleryPreview"
                cursor="zoom-in"
                aria-label={`${openImage} — ${title} (${activeIndex + 1})`}
                onClick={viewer.onOpen}
                position="relative"
                h={{ base: '280px', md: '400px', lg: '480px' }}
                borderRadius="2xl"
                overflow="hidden"
                border="1px solid rgba(255,255,255,0.13)"
                boxShadow="0 8px 32px rgba(0,0,0,0.3)"
                background="rgba(0,0,0,0.5)"
              >
                <AnimatePresence initial={false}>
                  <motion.div
                    key={activeIndex}
                    initial={{ opacity: 0, scale: 0.975 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    style={{ position: 'absolute', inset: 0 }}
                  >
                    <Image
                      priority
                      src={allImages[activeIndex]}
                      alt={title}
                      layout="fill"
                      objectFit="contain"
                      objectPosition="center"
                    />
                  </motion.div>
                </AnimatePresence>

                <Flex
                  position="absolute"
                  bottom="12px"
                  right="12px"
                  p="10px"
                  borderRadius="full"
                  bg="blackAlpha.700"
                  color="white"
                >
                  <Icon name="expand" />
                </Flex>
                {/* Counter badge */}
                <Box
                  position="absolute"
                  top="12px"
                  right="12px"
                  px="10px"
                  py="4px"
                  borderRadius="full"
                  fontSize="12px"
                  fontWeight="600"
                  color="white"
                  sx={{
                    ...glassCard,
                    backdropFilter: 'blur(8px)',
                    WebkitBackdropFilter: 'blur(8px)',
                  }}
                >
                  {activeIndex + 1} / {allImages.length}
                </Box>
              </Box>

              {/* Thumbnails */}
              <Flex mt="0.75em" gap="0.6em" alignItems="stretch">
                {allImages.map((src, i) => (
                  <Box
                    key={i}
                    as="button"
                    type="button"
                    aria-label={`${selectImage} — ${title} (${i + 1})`}
                    aria-current={i === activeIndex ? 'true' : undefined}
                    flex="1"
                    minW="0"
                    h={{ base: '92px', sm: '100px', md: '118px' }}
                    position="relative"
                    borderRadius="xl"
                    overflow="hidden"
                    cursor="pointer"
                    background="rgba(0,0,0,0.45)"
                    border={
                      i === activeIndex
                        ? '2px solid rgba(255,255,255,0.7)'
                        : '1px solid rgba(255,255,255,0.13)'
                    }
                    transform={i === activeIndex ? 'scale(1.04)' : 'scale(1)'}
                    transition="all 0.2s"
                    onClick={() => setActiveIndex(i)}
                    _hover={{
                      transform: 'scale(1.06)',
                      border: '1px solid rgba(255,255,255,0.4)',
                    }}
                    sx={{
                      backdropFilter: 'blur(8px)',
                      WebkitBackdropFilter: 'blur(8px)',
                    }}
                  >
                    <Image
                      src={src}
                      alt={`thumb-${i}`}
                      layout="fill"
                      objectFit="contain"
                      objectPosition="center top"
                    />
                  </Box>
                ))}
              </Flex>
            </Box>

            {/* ── RIGHT: Info cards ── */}
            <MotionBox
              variants={pageVariants}
              initial="hidden"
              animate="enter"
              transition={{ duration: 0.3 }}
              display="flex"
              flex="1"
              flexDir="column"
              gap="1em"
              minW="0"
            >
              {/* Title card */}
              <Box sx={glassCard} padding="1.5em">
                {/* Featured badge */}
                <Flex
                  display="inline-flex"
                  alignItems="center"
                  gap="5px"
                  px="10px"
                  py="4px"
                  mb="1em"
                  borderRadius="full"
                  fontSize="11px"
                  fontWeight="700"
                  letterSpacing="0.08em"
                  textTransform="uppercase"
                  color="#fcd34d"
                  background="rgba(251,191,36,0.12)"
                  border="1px solid rgba(251,191,36,0.3)"
                >
                  <StarIcon />
                  {translate('jobs_detail').featuredBadge}
                </Flex>

                <Box
                  as="h1"
                  fontSize={{ base: '22px', md: '26px' }}
                  fontWeight="800"
                  color="white"
                  lineHeight="1.2"
                  mb="0.75em"
                >
                  {title}
                </Box>

                <Box
                  fontSize="14px"
                  color="whiteAlpha.700"
                  lineHeight="1.75"
                  mb="1.25em"
                >
                  {description}
                </Box>

                {/* Metadata */}
                <Flex gap="1.5em" flexWrap="wrap">
                  <Flex
                    alignItems="center"
                    gap="6px"
                    fontSize="13px"
                    color="whiteAlpha.600"
                  >
                    <ProjectDate date={_createdAt} />
                  </Flex>
                  <Flex
                    alignItems="center"
                    gap="6px"
                    fontSize="13px"
                    color="whiteAlpha.600"
                  >
                    <LayersIcon />
                    {translate('jobs_detail').projectLabel}
                  </Flex>
                </Flex>
              </Box>

              {/* Tech stack card */}
              {tags?.length > 0 && (
                <Box sx={glassCard} padding="1.5em">
                  <Box
                    as="h3"
                    fontSize="13px"
                    fontWeight="700"
                    letterSpacing="0.08em"
                    textTransform="uppercase"
                    color="whiteAlpha.500"
                    mb="1em"
                  >
                    {translate('jobs_detail').techStack}
                  </Box>
                  <Flex flexWrap="wrap" gap="8px">
                    {tags.map((tag, index) => {
                      const c = TAG_PALETTE[index % TAG_PALETTE.length]
                      return (
                        <Box
                          key={index}
                          as="span"
                          px="12px"
                          py="5px"
                          borderRadius="full"
                          fontSize="13px"
                          fontWeight="500"
                          backgroundColor={c.bg}
                          color={c.color}
                          border="1px solid"
                          borderColor={c.border}
                          transition="transform 0.15s"
                          _hover={{ transform: 'scale(1.06)' }}
                          cursor="default"
                        >
                          {tag}
                        </Box>
                      )
                    })}
                  </Flex>
                </Box>
              )}

              {/* Highlights card */}
              {highlights.length > 0 && (
                <Box sx={glassCard} padding="1.5em">
                  <Box
                    as="h3"
                    fontSize="13px"
                    fontWeight="700"
                    letterSpacing="0.08em"
                    textTransform="uppercase"
                    color="whiteAlpha.500"
                    mb="1em"
                  >
                    {translate('jobs_detail').keyHighlights}
                  </Box>
                  <Flex flexDir="column" gap="10px">
                    {highlights.map((point, i) => (
                      <Flex key={i} alignItems="flex-start" gap="10px">
                        <Box
                          flexShrink={0}
                          mt="2px"
                          w="20px"
                          h="20px"
                          borderRadius="full"
                          background="rgba(52,211,153,0.15)"
                          border="1px solid rgba(52,211,153,0.3)"
                          display="flex"
                          alignItems="center"
                          justifyContent="center"
                          color="#6ee7b7"
                        >
                          <CheckIcon />
                        </Box>
                        <Box
                          fontSize="14px"
                          color="whiteAlpha.700"
                          lineHeight="1.6"
                        >
                          {point}
                        </Box>
                      </Flex>
                    ))}
                  </Flex>
                </Box>
              )}
            </MotionBox>
          </Flex>

          {/* ── Bottom action bar ── */}
          <Box
            mt="1.5em"
            sx={glassCard}
            padding={{ base: '1.25em 1.5em', md: '1.25em 2em' }}
          >
            <Flex
              justifyContent="space-between"
              alignItems="center"
              flexWrap="wrap"
              gap="1em"
            >
              <Box>
                <Box fontSize="15px" fontWeight="600" color="white" mb="2px">
                  {translate('jobs_detail').interestedTitle}
                </Box>
                <Box fontSize="13px" color="whiteAlpha.500">
                  {translate('jobs_detail').interestedSubtitle}
                </Box>
              </Box>

              <Flex gap="0.75em" flexWrap="wrap">
                {projectUrl && (
                  <Box
                    as="a"
                    href={projectUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="animated-border-wrap"
                    display="inline-block"
                  >
                    <Flex
                      className="animated-border-inner"
                      px={4}
                      py={2}
                      background="rgba(10,10,20,0.75)"
                      backdropFilter="blur(10px)"
                      alignItems="center"
                      gap={2}
                      cursor="pointer"
                      _hover={{ background: 'rgba(30,30,50,0.85)' }}
                      transition="all 0.2s"
                    >
                      <Box
                        color="blue.300"
                        fontWeight="600"
                        display="flex"
                        alignItems="center"
                      >
                        <ExternalLinkIcon />
                      </Box>
                      <Box
                        fontSize="xs"
                        color="whiteAlpha.900"
                        fontWeight="500"
                      >
                        {translate('jobs_detail').goToProjectButtonText}
                      </Box>
                    </Flex>
                  </Box>
                )}
                {sourceUrl && (
                  <Box
                    as="a"
                    href={sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    display="inline-flex"
                    alignItems="center"
                    gap="7px"
                    px="20px"
                    py="10px"
                    borderRadius="xl"
                    fontSize="14px"
                    fontWeight="600"
                    color="whiteAlpha.800"
                    background="rgba(255,255,255,0.07)"
                    border="1px solid rgba(255,255,255,0.15)"
                    transition="all 0.2s"
                    _hover={{
                      transform: 'scale(1.04)',
                      color: 'white',
                      background: 'rgba(255,255,255,0.12)',
                      boxShadow: '0 0 16px rgba(255,255,255,0.1)',
                    }}
                  >
                    <CodeIcon />
                    {translate('jobs_detail').goToSourceButtonText}
                  </Box>
                )}
              </Flex>
            </Flex>
          </Box>
        </Box>
      </Box>
    </>
  )
}

export default JobDetail
