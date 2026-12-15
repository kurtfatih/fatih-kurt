import { ProjectDate } from './ProjectDate'
import Link from 'next/link'
import { Box, Flex, LinkBox, LinkOverlay } from '@chakra-ui/react'
import { ProjectPreview } from './ProjectPreview'
import { useRouter } from 'next/router'

import * as React from 'react'

interface ShowCaseCardProps {
  img: { src: string; _alt: string }
  screenshots: string[]
  createdAt: string
  tags: string[]
  title: string
  description: string
  slug: string
  sourceUrl?: string
  projectUrl?: string
}

const CodeIcon = () => (
  <svg
    width="18"
    height="18"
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

export const ShowCaseCard: React.FC<ShowCaseCardProps> = ({
  img,
  screenshots,
  createdAt,
  tags,
  title,
  description,
  slug,
  sourceUrl,
  projectUrl,
}) => {
  const router = useRouter()
  const [hovered, setHovered] = React.useState(false)
  const [focused, setFocused] = React.useState(false)
  const preview = React.useRef<HTMLDivElement>(null)
  const href = `/jobs/${slug}`

  const openProject = (event: React.MouseEvent<HTMLAnchorElement>) => {
    const source = preview.current
    const doc = document as Document & {
      startViewTransition?: (update: () => Promise<void>) => {
        finished: Promise<void>
      }
    }
    if (
      !source ||
      !doc.startViewTransition ||
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    )
      return

    event.preventDefault()
    source.dataset.transition = 'active'
    const transition = doc.startViewTransition(async () => {
      await router.push(href)
    })
    const clear = () => {
      delete source.dataset.transition
    }
    transition.finished.then(clear, clear)
  }

  return (
    <LinkBox
      onPointerEnter={(event) => {
        if (event.pointerType === 'mouse') setHovered(true)
      }}
      onPointerLeave={() => setHovered(false)}
      as="article"
      className="projectCard"
      width="100%"
      borderRadius="16px"
      border="1px solid"
      borderColor="rgba(255,255,255,0.18)"
      boxShadow="0 8px 32px rgba(0,0,0,0.25)"
      backgroundColor="rgba(255,255,255,0.08)"
      sx={{
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
      }}
      overflow="hidden"
      display="flex"
      flexDirection={{ base: 'column', md: 'row' }}
      transition="transform .2s, box-shadow .2s, background-color .2s"
      _hover={{
        transform: 'translateY(-4px)',
        boxShadow: '0 16px 48px rgba(0,0,0,0.35)',
        backgroundColor: 'rgba(255,255,255,0.13)',
        cursor: 'pointer',
      }}
    >
      {/* Image */}
      <Box
        ref={preview}
        className="projectPreview"
        position="relative"
        width={{ base: '100%', md: '36%' }}
        flexShrink={0}
        height={{ base: 'clamp(130px, 40vw, 190px)', md: 'auto' }}
        overflow="hidden"
      >
        <ProjectPreview
          title={img._alt}
          cover={img.src}
          screenshots={screenshots}
          playing={hovered || focused}
        />
      </Box>

      {/* Card Body */}
      <Flex
        flexDir="column"
        minWidth={0}
        padding={{ base: '15px', md: '24px', xl: '28px 32px' }}
        rowGap={{ base: '9px', md: '12px' }}
        flex={{ base: 'none', md: '1' }}
      >
        {/* Title */}
        <Box
          as="h2"
          fontSize={{ base: '18px', md: '22px' }}
          fontWeight="700"
          color="white"
          lineHeight="1.3"
        >
          <Link href={href} passHref>
            <LinkOverlay
              onClick={openProject}
              onFocus={(event) =>
                setFocused(event.currentTarget.matches(':focus-visible'))
              }
              onBlur={() => setFocused(false)}
            >
              {title}
            </LinkOverlay>
          </Link>
        </Box>

        {/* Description */}
        <Box
          fontSize={{ base: '14px', md: '16px' }}
          color="whiteAlpha.700"
          lineHeight={{ base: '1.45', md: '1.6' }}
          noOfLines={{ base: 3, md: 4 }}
        >
          {description}
        </Box>

        {/* Tags */}
        <Flex
          display={tags.length ? 'flex' : 'none'}
          flexWrap="wrap"
          gap={{ base: '6px', md: '8px' }}
          align="center"
        >
          {tags.map((tag, index) => {
            const palette = [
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
            const c = palette[index % palette.length]
            return (
              <Box
                key={index}
                as="span"
                display={index >= 3 ? { base: 'none', md: 'block' } : undefined}
                px={{ base: '8px', md: '12px' }}
                py={{ base: '2px', md: '4px' }}
                borderRadius="full"
                fontSize={{ base: '12px', md: '13px' }}
                fontWeight="500"
                backgroundColor={c.bg}
                color={c.color}
                border="1px solid"
                borderColor={c.border}
              >
                {tag}
              </Box>
            )
          })}
          {tags.length > 3 && (
            <Box
              as="span"
              display={{ base: 'inline', md: 'none' }}
              fontSize="12px"
              color="whiteAlpha.800"
              title={tags.slice(3).join(', ')}
            >
              +{tags.length - 3}
            </Box>
          )}
        </Flex>

        {/* Links */}
        <Flex
          mt={{ base: 0, md: '4px' }}
          gap="16px"
          align="center"
          wrap="wrap"
          rowGap="6px"
        >
          {sourceUrl && (
            <Flex
              as="a"
              align="center"
              gap="6px"
              fontSize="14px"
              color="whiteAlpha.700"
              fontWeight="500"
              _hover={{ color: 'white' }}
              href={sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              cursor="pointer"
            >
              <CodeIcon />
              Code
            </Flex>
          )}
          {projectUrl && (
            <Flex
              as="a"
              align="center"
              gap="6px"
              fontSize="14px"
              color="whiteAlpha.700"
              fontWeight="500"
              _hover={{ color: 'white' }}
              href={projectUrl}
              target="_blank"
              rel="noopener noreferrer"
              cursor="pointer"
            >
              <ExternalLinkIcon />
              Demo
            </Flex>
          )}
          <Flex ml="auto" color="whiteAlpha.700" fontSize="13px">
            <ProjectDate date={createdAt} />
          </Flex>
        </Flex>
      </Flex>
    </LinkBox>
  )
}
