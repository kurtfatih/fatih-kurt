import { Box, Flex } from '@chakra-ui/react'
import Image from 'next/image'

import * as React from 'react'

interface ShowCaseCardProps {
  img: { src: string; _alt: string }
  tags: string[]
  title: string
  description: string
  createdAt: string
  slug: string
  sourceUrl?: string
  projectUrl?: string
  onClick: (slug: string) => void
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
  tags,
  title,
  description,
  onClick,
  slug,
  sourceUrl,
  projectUrl,
}) => {
  const handleLinkClick = (e: React.MouseEvent, url: string) => {
    e.stopPropagation()
    window.open(url, '_blank')
  }

  return (
    <Box
      id="card-container"
      width="100%"
      height="100%"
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
      flexDirection="column"
      transition="transform .2s, box-shadow .2s, background-color .2s"
      _hover={{
        transform: 'translateY(-4px)',
        boxShadow: '0 16px 48px rgba(0,0,0,0.35)',
        backgroundColor: 'rgba(255,255,255,0.13)',
        cursor: 'pointer',
      }}
      onClick={() => onClick(slug)}
    >
      {/* Image */}
      <Box position="relative" width="100%" height="220px" overflow="hidden">
        <Image
          alt={img._alt}
          src={img.src}
          layout="fill"
          objectFit="cover"
          objectPosition="center"
        />
      </Box>

      {/* Card Body */}
      <Flex flexDir="column" padding="20px" rowGap="12px" flex="1">
        {/* Title */}
        <Box
          as="h3"
          fontSize="18px"
          fontWeight="700"
          color="white"
          lineHeight="1.3"
        >
          {title}
        </Box>

        {/* Description */}
        <Box fontSize="14px" color="whiteAlpha.700" lineHeight="1.6">
          {description}
        </Box>

        {/* Tags */}
        <Flex flexWrap="wrap" gap="8px">
          {tags.map((tag, index) => {
            const palette = [
              { bg: 'rgba(167,139,250,0.15)', color: '#c4b5fd', border: 'rgba(167,139,250,0.3)' },
              { bg: 'rgba(96,165,250,0.15)',  color: '#93c5fd', border: 'rgba(96,165,250,0.3)'  },
              { bg: 'rgba(52,211,153,0.15)',  color: '#6ee7b7', border: 'rgba(52,211,153,0.3)'  },
              { bg: 'rgba(251,191,36,0.15)',  color: '#fcd34d', border: 'rgba(251,191,36,0.3)'  },
              { bg: 'rgba(251,113,133,0.15)', color: '#fda4af', border: 'rgba(251,113,133,0.3)' },
              { bg: 'rgba(56,189,248,0.15)',  color: '#7dd3fc', border: 'rgba(56,189,248,0.3)'  },
              { bg: 'rgba(244,114,182,0.15)', color: '#f9a8d4', border: 'rgba(244,114,182,0.3)' },
              { bg: 'rgba(192,132,252,0.15)', color: '#d8b4fe', border: 'rgba(192,132,252,0.3)' },
            ]
            const c = palette[index % palette.length]
            return (
              <Box
                key={index}
                as="span"
                px="12px"
                py="4px"
                borderRadius="full"
                fontSize="13px"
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
        </Flex>

        {/* Links */}
        <Flex mt="4px" gap="16px">
          {sourceUrl && (
            <Flex
              as="a"
              align="center"
              gap="6px"
              fontSize="14px"
              color="whiteAlpha.700"
              fontWeight="500"
              _hover={{ color: 'white' }}
              onClick={(e: React.MouseEvent) => handleLinkClick(e, sourceUrl)}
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
              onClick={(e: React.MouseEvent) => handleLinkClick(e, projectUrl)}
              cursor="pointer"
            >
              <ExternalLinkIcon />
              Demo
            </Flex>
          )}
        </Flex>
      </Flex>
    </Box>
  )
}
