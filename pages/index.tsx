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

        {/* Experience & Upwork badges */}
        <Flex gap={3} mt={2} flexWrap="wrap" justifyContent="center">
          <Flex
            px={4}
            py={2}
            borderRadius="full"
            background="whiteAlpha.100"
            border="1px solid"
            borderColor="whiteAlpha.300"
            alignItems="center"
            gap={2}
          >
            <Text fontSize="xs" color="whiteAlpha.900" fontWeight="500">
              {t('home').heroBadge1}
            </Text>
          </Flex>

          <Link href="https://www.upwork.com/freelancers/~019073071890961c3b?mp_source=share" passHref>
            <a target="_blank" rel="noopener noreferrer">
              <Flex
                px={4}
                py={2}
                borderRadius="full"
                background="whiteAlpha.100"
                border="1px solid"
                borderColor="whiteAlpha.300"
                alignItems="center"
                gap={2}
                cursor="pointer"
                _hover={{ background: 'whiteAlpha.200', borderColor: 'whiteAlpha.500' }}
                transition="all 0.2s"
              >
                <Text fontSize="xs" color="green.300" fontWeight="600">
                  ★
                </Text>
                <Text fontSize="xs" color="whiteAlpha.900" fontWeight="500">
                  {t('home').heroBadge2}
                </Text>
                <Text fontSize="xs" color="whiteAlpha.600">
                  ·
                </Text>
                <Text fontSize="xs" color="green.300" fontWeight="500">
                  {t('home').heroBadge2Sub}
                </Text>
              </Flex>
            </a>
          </Link>
          <Link href="https://cal.com/fatih-kurt-czxjxy/30min" passHref>
            <a target="_blank" rel="noopener noreferrer" className="animated-border-wrap">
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
                <Text fontSize="xs" color="blue.300" fontWeight="600">
                  📅
                </Text>
                <Text fontSize="xs" color="whiteAlpha.900" fontWeight="500">
                  {t('home').heroBadge3}
                </Text>
              </Flex>
            </a>
          </Link>
        </Flex>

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
            borderRadius="full"
            px={6}
            py={2}
            height="auto"
            background="linear-gradient(135deg, rgba(128, 0, 255, 0.35), rgba(0, 100, 255, 0.35))"
            border="1px solid"
            borderColor="whiteAlpha.300"
            backdropFilter="blur(10px)"
            _hover={{ background: 'linear-gradient(135deg, rgba(128, 0, 255, 0.55), rgba(0, 100, 255, 0.55))', borderColor: 'whiteAlpha.500', transform: 'scale(1.05)' }}
            _active={{ background: 'linear-gradient(135deg, rgba(128, 0, 255, 0.7), rgba(0, 100, 255, 0.7))' }}
            transition="all 0.2s"
          >
            <Text fontSize="xs" fontWeight="500" color="whiteAlpha.900">
              {t('home').heroButtonText}
            </Text>
          </Button>
        </Flex>
      </MotionFlex>
    </>
  )
}

export default Home
