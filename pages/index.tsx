import type { NextPage } from 'next'
import GitHubLogo from '../public/githubLogo.png'
import LinkedInLogo from '../public/linkedin.svg'
import Head from 'next/head'
import Image from 'next/image'
import Link from 'next/link'
import { Button, Flex, Text } from '@chakra-ui/react'
import { useRouter } from 'next/router'
import { useTranslate } from '../hooks/useTranslate'
import { motion } from 'framer-motion'

const MotionFlex = motion(Flex)

const variants = {
  hidden: { opacity: 0 },
  enter: { opacity: 1 },
  exit: { opacity: 0 },
}

const Home: NextPage = () => {
  const router = useRouter()
  const t = useTranslate(router.locale)

  return (
    <>
      <Head>
        <title>{t('home').head.headTitle}</title>
        <meta name="description" content={t('home').head.headDescription} />
        <meta name="keywords" content={t('home').heroHeadline} />
        <meta name="author" content="Fatih Kurt" />
      </Head>

      {/* Centered content */}
      <MotionFlex
        variants={variants}
        initial="hidden"
        animate="enter"
        exit="exit"
        transition={{ duration: 1 }}
        h="100%"
        alignItems="center"
        justifyContent="center"
        flexDirection="column"
        textAlign="center"
        px={4}
        gap={4}
      >
        {/* Waving hand emoji */}
        <Text fontSize={{ base: '4xl', md: '5xl' }} lineHeight={1}>
          👋
        </Text>

        {/* Hero headline */}
        <Text
          color="white"
          fontWeight="200"
          lineHeight={1}
          fontSize={{ base: '13vw', md: '10vw', lg: '8vw' }}
          letterSpacing="0.02em"
        >
          {t('home').heroHeadline}
        </Text>

        {/* Learnerest subtext */}
        <Text
          color="whiteAlpha.600"
          fontWeight="300"
          fontSize={{ base: 'sm', md: 'md' }}
        >
          {t('home').heroSubText}
        </Text>

        {/* Subtitle */}
        <Text
          color="whiteAlpha.800"
          fontWeight="400"
          fontSize={{ base: 'md', md: 'lg' }}
          mt={2}
        >
          {t('home').heroSubTitle}
        </Text>

        {/* Social icons + CV */}
        <Flex gap={4} mt={4} alignItems="center">
          <Link href="https://github.com/kurtfatih" passHref>
            <a target="_blank" rel="noopener noreferrer">
              <Flex
                w="52px"
                h="52px"
                borderRadius="full"
                background="whiteAlpha.200"
                alignItems="center"
                justifyContent="center"
                cursor="pointer"
                _hover={{ background: 'whiteAlpha.300', transform: 'scale(1.1)' }}
                transition="all 0.2s"
              >
                <Image
                  src={GitHubLogo}
                  alt="github"
                  width="26px"
                  height="26px"
                  layout="fixed"
                />
              </Flex>
            </a>
          </Link>

          <Link href="https://www.linkedin.com/in/fatih-kurt387/" passHref>
            <a target="_blank" rel="noopener noreferrer">
              <Flex
                w="52px"
                h="52px"
                borderRadius="full"
                background="whiteAlpha.200"
                alignItems="center"
                justifyContent="center"
                cursor="pointer"
                _hover={{ background: 'whiteAlpha.300', transform: 'scale(1.1)' }}
                transition="all 0.2s"
              >
                <Image
                  src={LinkedInLogo}
                  alt="linkedin"
                  width="26px"
                  height="26px"
                  layout="fixed"
                />
              </Flex>
            </a>
          </Link>

          <Button
            onClick={() => {
              if (router.locale === 'en') {
                return router.push('/eng/fatih-kurt-cv.pdf')
              }
              if (router.locale === 'tr') {
                return router.push('/fatih-kurt-cv.pdf', '/fatih-kurt-cv.pdf', {
                  locale: 'en',
                })
              }
            }}
            borderRadius="35px"
            padding="1em"
            background="purpleToBlue"
            _hover={{ transform: 'scale(1.1)' }}
            _active={{ background: 'black' }}
          >
            <Text fontSize="xs" fontWeight="hairline" color="white">
              {t('home').heroButtonText}
            </Text>
          </Button>
        </Flex>
      </MotionFlex>
    </>
  )
}

export default Home
