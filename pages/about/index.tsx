import { Box, Flex, Text, Link as ChakraLink } from '@chakra-ui/react'
import { motion } from 'framer-motion'
import Head from 'next/head'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { NextPage } from 'next/types'
import { useTranslate } from '../../hooks/useTranslate'

const MotionBox = motion(Box)

const variants = {
  hidden: { opacity: 0 },
  enter: { opacity: 1 },
  exit: { opacity: 0 },
}

const About: NextPage = () => {
  const router = useRouter()
  const t = useTranslate(router.locale)
  const a = t('aboutme')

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
        <title>{a.head.headTitle}</title>
        <meta name="description" content={a.head.headDescription} />
      </Head>

      <MotionBox
        variants={variants}
        initial="hidden"
        animate="enter"
        exit="exit"
        transition={{ duration: 0.3 }}
        height="100%"
        overflowY="auto"
        padding={{ base: '2em 1.5em', md: '3em 3em' }}
        background="transparent"
        position="relative"
        zIndex={1}
      >
        {/* Page title */}
        <Text fontSize={{ base: '3xl', md: '4xl' }} fontWeight="bold" color="white" mb={16}>
          {a.header}
        </Text>

        {/* Greetings */}
        <Box mb={8}>
          <Flex alignItems="center" gap={3} mb={6}>
            <Text fontSize="2xl">🧑</Text>
            <Text fontSize={{ base: 'lg', md: 'xl' }} fontWeight="semibold" color="white">
              {a.greetings.headline}
            </Text>
          </Flex>
          <Box pl={1} color="whiteAlpha.800" lineHeight="1.8">
            <Text>{a.greetings.subtext1}</Text>
            <Text mt={2}>{a.greetings.subtext2}</Text>
            <Text mt={1}>{a.greetings.subtext3}</Text>
            <Text mt={1}>{a.greetings.subtext4}</Text>
          </Box>
        </Box>

        {/* Social */}
        <Box mb={8}>
          <Flex alignItems="center" gap={3} mb={6}>
            <Text fontSize="2xl">🌐</Text>
            <Text fontSize={{ base: 'lg', md: 'xl' }} fontWeight="semibold" color="white">
              {a.social.headline}
            </Text>
          </Flex>
          <Box pl={1} color="whiteAlpha.800" lineHeight="1.8">
            <Link href="https://www.youtube.com/channel/UCDyFIpOt_mOYvT_scc1MzcQ" passHref>
              <ChakraLink target="_blank" display="block">{a.social.subLinkText1}</ChakraLink>
            </Link>
            <Link href="mailto:fatihkurt387@gmail.com" passHref>
              <ChakraLink target="_blank" display="block">{a.social.subLinkText2}</ChakraLink>
            </Link>
            <Link href="https://www.linkedin.com/in/fatih-kurt387/" passHref>
              <ChakraLink target="_blank" display="block">{a.social.subLinkText23}</ChakraLink>
            </Link>
          </Box>
        </Box>

        {/* Languages */}
        <Box mb={8}>
          <Flex alignItems="center" gap={3} mb={6}>
            <Text fontSize="2xl">🗣️</Text>
            <Text fontSize={{ base: 'lg', md: 'xl' }} fontWeight="semibold" color="white">
              {a.languages.headline}
            </Text>
          </Flex>
          <Box pl={1} color="whiteAlpha.800" lineHeight="1.8">
            <Text>{a.languages.subText1}</Text>
            <Text>{a.languages.subText2}</Text>
          </Box>
        </Box>

        {/* Quote */}
        <Box mb={8}>
          <Flex alignItems="center" gap={3} mb={6}>
            <Text fontSize="2xl">💬</Text>
            <Text fontSize={{ base: 'lg', md: 'xl' }} fontWeight="semibold" color="white" lineHeight="1.4">
              {a.quote.headline}
            </Text>
          </Flex>
          <Text color="whiteAlpha.800" lineHeight="1.8" pl={1}>
            {a.quote.subText1}
          </Text>
        </Box>
      </MotionBox>
    </>
  )
}

export default About
