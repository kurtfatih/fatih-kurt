import type { NextPage } from 'next'
import GitHubLogo from '../public/githubLogo.png'
import LinkedInLogo from '../public/linkedin.svg'
import Head from 'next/head'
import Image from 'next/image'
import Link from 'next/link'
import { Box, Button, Flex, Text, VStack } from '@chakra-ui/react'
import { useRouter } from 'next/router'
import { useTranslate } from '../hooks/useTranslate'
import { motion } from 'framer-motion'

const MotionFlex = motion(Flex)

const variants = {
  hidden: { opacity: 0 },
  enter: { opacity: 1 },
  exit: { opacity: 0 },
}

const MOBILE_PILL_HEIGHT = '40px'
const mobilePillH = { base: MOBILE_PILL_HEIGHT, md: 'auto' }

/** Desktop: larger pills */
const deskPadX = { base: 3, md: 5 }
const deskPadY = { base: 0, md: 3 }
const deskPillText = { base: '11px', md: 'sm' }
const deskInlineGap = { base: 1.5, md: 3 }
const DESKTOP_SOCIAL_ICON = '64px'
const DESKTOP_SOCIAL_IMG = 32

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

      <MotionFlex
        variants={variants}
        initial="hidden"
        animate="enter"
        exit="exit"
        transition={{ duration: 1 }}
        w={{ base: '100%', md: 'auto' }}
        minH="100%"
        h="100%"
        alignItems="center"
        justifyContent="center"
        flexDirection="column"
        textAlign="center"
        px={4}
        pt={{ base: 4, md: 0 }}
        pb={{ base: 4, md: 0 }}
        gap={{ base: 8, md: 4 }}
      >
        {/* Hero text */}
        <VStack
          spacing={{ base: 2, md: 4 }}
          flexShrink={0}
          w={{ base: '100%', md: 'auto' }}
          mx="auto"
        >
          <Text fontSize={{ base: '4xl', md: '5xl' }} lineHeight={1}>
            👋
          </Text>

          <Text
            color="white"
            fontWeight="200"
            lineHeight={{ base: 1.05, md: 1 }}
            fontSize={{
              base: 'clamp(2rem, 11vw, 3.25rem)',
              md: '10vw',
              lg: '8vw',
            }}
            letterSpacing="0.02em"
          >
            {t('home').heroHeadline}
          </Text>

          <Text
            color="whiteAlpha.600"
            fontWeight="300"
            fontSize={{ base: 'sm', md: 'md' }}
            pt={{ base: 1, md: 0 }}
          >
            {t('home').heroSubText}
          </Text>

          <Text
            color="whiteAlpha.800"
            fontWeight="400"
            fontSize={{ base: 'md', md: 'lg' }}
            pt={{ base: 1, md: 0 }}
            mt={{ base: 0, md: 2 }}
          >
            {t('home').heroSubTitle}
          </Text>
        </VStack>

        {/* Mobile: credential badges — full-width pills matching action buttons */}
        <Flex
          display={{ base: 'flex', md: 'none' }}
          gap={2.5}
          direction="column"
          w="100%"
        >
          <Flex
            px={3}
            h={MOBILE_PILL_HEIGHT}
            borderRadius="full"
            background="whiteAlpha.100"
            border="1px solid"
            borderColor="whiteAlpha.300"
            alignItems="center"
            justifyContent="center"
            gap={1.5}
            w="100%"
          >
            <Text fontSize="11px" lineHeight={1} color="whiteAlpha.900" fontWeight="500">
              {t('home').heroBadge1}
            </Text>
          </Flex>

          <Link
            href="https://www.upwork.com/freelancers/~019073071890961c3b?mp_source=share"
            passHref
          >
            <Box as="a" target="_blank" rel="noopener noreferrer" w="100%">
              <Flex
                px={3}
                h={MOBILE_PILL_HEIGHT}
                borderRadius="full"
                background="whiteAlpha.100"
                border="1px solid"
                borderColor="whiteAlpha.300"
                alignItems="center"
                justifyContent="center"
                gap={2}
                w="100%"
                cursor="pointer"
                _hover={{ background: 'whiteAlpha.200', borderColor: 'whiteAlpha.500' }}
                transition="all 0.2s"
              >
                <Text fontSize="11px" lineHeight={1} color="green.300" fontWeight="600">
                  ★
                </Text>
                <Text fontSize="11px" lineHeight={1} color="whiteAlpha.900" fontWeight="500">
                  {t('home').heroBadge2}
                </Text>
                <Text fontSize="11px" lineHeight={1} color="green.300" fontWeight="500">
                  {t('home').heroBadge2Sub}
                </Text>
              </Flex>
            </Box>
          </Link>
        </Flex>

        {/* Desktop: top badge row (unchanged) */}
        <Flex
          display={{ base: 'none', md: 'flex' }}
          gap={5}
          mt={{ base: 1, md: 2 }}
          flexDirection="row"
          flexWrap="wrap"
          alignItems="center"
          justifyContent="center"
          w="auto"
        >
          <Flex
            px={deskPadX}
            py={deskPadY}
            h={mobilePillH}
            minH={0}
            boxSizing="border-box"
            borderRadius="full"
            background="whiteAlpha.100"
            border="1px solid"
            borderColor="whiteAlpha.300"
            alignItems="center"
            justifyContent="flex-start"
            gap={2}
            w="auto"
          >
            <Text
              fontSize={deskPillText}
              lineHeight="normal"
              color="whiteAlpha.900"
              fontWeight="500"
            >
              {t('home').heroBadge1}
            </Text>
          </Flex>

          <Link
            href="https://www.upwork.com/freelancers/~019073071890961c3b?mp_source=share"
            passHref
          >
            <Box
              as="a"
              target="_blank"
              rel="noopener noreferrer"
              display="inline-block"
              w="auto"
            >
              <Flex
                px={deskPadX}
                py={deskPadY}
                h={mobilePillH}
                minH={0}
                boxSizing="border-box"
                borderRadius="full"
                background="whiteAlpha.100"
                border="1px solid"
                borderColor="whiteAlpha.300"
                alignItems="center"
                justifyContent="flex-start"
                flexWrap="nowrap"
                overflow="hidden"
                columnGap={deskInlineGap}
                cursor="pointer"
                w="auto"
                _hover={{
                  background: 'whiteAlpha.200',
                  borderColor: 'whiteAlpha.500',
                }}
                transition="all 0.2s"
              >
                <Text fontSize={deskPillText} lineHeight={1} color="green.300" fontWeight="600">
                  ★
                </Text>
                <Text
                  fontSize={deskPillText}
                  lineHeight={1}
                  color="whiteAlpha.900"
                  fontWeight="500"
                  isTruncated
                  flexShrink={1}
                  minW={0}
                >
                  {t('home').heroBadge2}
                </Text>
                <Text
                  fontSize={deskPillText}
                  lineHeight={1}
                  color="whiteAlpha.600"
                  flexShrink={0}
                >
                  ·
                </Text>
                <Text
                  fontSize={deskPillText}
                  lineHeight={1}
                  color="green.300"
                  fontWeight="500"
                  isTruncated
                  flexShrink={0}
                >
                  {t('home').heroBadge2Sub}
                </Text>
              </Flex>
            </Box>
          </Link>

          <Link href="https://cal.com/fatih-kurt-czxjxy/30min" passHref>
            <Box
              as="a"
              target="_blank"
              rel="noopener noreferrer"
              className="animated-border-wrap"
              display="inline-block"
              alignItems="stretch"
              h="auto"
              w="auto"
              boxSizing="border-box"
            >
              <Flex
                className="animated-border-inner"
                px={deskPadX}
                py={deskPadY}
                flex="1"
                minH={0}
                h="auto"
                background="rgba(10,10,20,0.75)"
                backdropFilter="blur(10px)"
                alignItems="center"
                justifyContent="flex-start"
                gap={deskInlineGap}
                cursor="pointer"
                w="auto"
                boxSizing="border-box"
                _hover={{ background: 'rgba(30,30,50, 0.85)' }}
                transition="all 0.2s"
              >
                <Text fontSize={deskPillText} lineHeight={1} color="blue.300" fontWeight="600">
                  📅
                </Text>
                <Text
                  fontSize={deskPillText}
                  lineHeight={1}
                  color="whiteAlpha.900"
                  fontWeight="500"
                >
                  {t('home').heroBadge3}
                </Text>
              </Flex>
            </Box>
          </Link>
        </Flex>

        {/* Action buttons */}
        <Flex
          flexDirection={{ base: 'column', md: 'row' }}
          gap={{ base: 2.5, md: 5 }}
          mt={{ base: 0, md: 4 }}
          alignItems={{ base: 'stretch', md: 'center' }}
          justifyContent="center"
          w={{ base: '100%', md: 'auto' }}
          mx={{ base: 'auto', md: 0 }}
        >
          {/* Schedule a Meeting — full-width on mobile */}
          <Link href="https://cal.com/fatih-kurt-czxjxy/30min" passHref>
            <Box
              as="a"
              target="_blank"
              rel="noopener noreferrer"
              className="animated-border-wrap"
              display={{ base: 'flex', md: 'none' }}
              alignItems="stretch"
              h={MOBILE_PILL_HEIGHT}
              w="100%"
              boxSizing="border-box"
            >
              <Flex
                className="animated-border-inner"
                px={3}
                py={0}
                flex="1"
                minH={0}
                h="100%"
                background="rgba(10,10,20,0.75)"
                backdropFilter="blur(10px)"
                alignItems="center"
                justifyContent="center"
                gap={1.5}
                cursor="pointer"
                w="100%"
                boxSizing="border-box"
                _hover={{ background: 'rgba(30,30,50, 0.85)' }}
                transition="all 0.2s"
              >
                <Text fontSize="11px" lineHeight={1} color="blue.300" fontWeight="600">
                  📅
                </Text>
                <Text fontSize="11px" lineHeight={1} color="whiteAlpha.900" fontWeight="500">
                  {t('home').heroBadge3}
                </Text>
              </Flex>
            </Box>
          </Link>

          {/* My CV — full-width on mobile */}
          <Button
            order={{ base: 2, md: 3 }}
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
            px={{ base: 6, md: 8 }}
            py={deskPadY}
            h={mobilePillH}
            minH={0}
            boxSizing="border-box"
            w={{ base: '100%', md: 'auto' }}
            background="linear-gradient(135deg, rgba(128, 0, 255, 0.35), rgba(0, 100, 255, 0.35))"
            border="1px solid"
            borderColor="whiteAlpha.300"
            backdropFilter="blur(10px)"
            _hover={{
              background:
                'linear-gradient(135deg, rgba(128, 0, 255, 0.55), rgba(0, 100, 255, 0.55))',
              borderColor: 'whiteAlpha.500',
              transform: 'scale(1.05)',
            }}
            _active={{
              background:
                'linear-gradient(135deg, rgba(128, 0, 255, 0.7), rgba(0, 100, 255, 0.7))',
            }}
            transition="all 0.2s"
          >
            <Text
              fontSize={deskPillText}
              lineHeight={1}
              fontWeight="500"
              color="whiteAlpha.900"
            >
              {t('home').heroButtonText}
            </Text>
          </Button>

          {/* GitHub + LinkedIn: side-by-side on mobile, icon circles on desktop */}
          <Flex
            order={{ base: 3, md: 0 }}
            gap={2.5}
            w={{ base: '100%', md: 'auto' }}
            direction={{ base: 'row', md: 'row' }}
          >
            <Link href="https://github.com/kurtfatih" passHref>
              <Box
                as="a"
                target="_blank"
                rel="noopener noreferrer"
                display="block"
                flex={{ base: 1, md: 'unset' }}
                w={{ base: 'auto', md: 'auto' }}
              >
                <Flex
                  w={{ base: '100%', md: DESKTOP_SOCIAL_ICON }}
                  h={{ base: MOBILE_PILL_HEIGHT, md: DESKTOP_SOCIAL_ICON }}
                  minH={0}
                  px={{ base: 3, md: 0 }}
                  py={0}
                  boxSizing="border-box"
                  borderRadius="full"
                  borderWidth={{ base: '1px', md: 0 }}
                  borderStyle="solid"
                  borderColor="whiteAlpha.300"
                  background={{ base: 'whiteAlpha.100', md: 'whiteAlpha.200' }}
                  alignItems="center"
                  justifyContent="center"
                  gap={1.5}
                  cursor="pointer"
                  transition="all 0.2s"
                  _hover={{
                    background: { base: 'whiteAlpha.200', md: 'whiteAlpha.300' },
                    borderColor: 'whiteAlpha.500',
                    transform: { base: 'none', md: 'scale(1.1)' },
                  }}
                >
                  <Box display={{ base: 'block', md: 'none' }}>
                    <Image src={GitHubLogo} alt="" width={18} height={18} layout="fixed" />
                  </Box>
                  <Box display={{ base: 'none', md: 'block' }}>
                    <Image
                      src={GitHubLogo}
                      alt=""
                      width={DESKTOP_SOCIAL_IMG}
                      height={DESKTOP_SOCIAL_IMG}
                      layout="fixed"
                    />
                  </Box>
                  <Text
                    display={{ base: 'inline', md: 'none' }}
                    fontSize="11px"
                    lineHeight={1}
                    color="whiteAlpha.900"
                    fontWeight="500"
                  >
                    GitHub
                  </Text>
                </Flex>
              </Box>
            </Link>

            <Link href="https://www.linkedin.com/in/fatih-kurt387/" passHref>
              <Box
                as="a"
                target="_blank"
                rel="noopener noreferrer"
                display="block"
                flex={{ base: 1, md: 'unset' }}
                w={{ base: 'auto', md: 'auto' }}
              >
                <Flex
                  w={{ base: '100%', md: DESKTOP_SOCIAL_ICON }}
                  h={{ base: MOBILE_PILL_HEIGHT, md: DESKTOP_SOCIAL_ICON }}
                  minH={0}
                  px={{ base: 3, md: 0 }}
                  py={0}
                  boxSizing="border-box"
                  borderRadius="full"
                  borderWidth={{ base: '1px', md: 0 }}
                  borderStyle="solid"
                  borderColor="whiteAlpha.300"
                  background={{ base: 'whiteAlpha.100', md: 'whiteAlpha.200' }}
                  alignItems="center"
                  justifyContent="center"
                  gap={1.5}
                  cursor="pointer"
                  transition="all 0.2s"
                  _hover={{
                    background: { base: 'whiteAlpha.200', md: 'whiteAlpha.300' },
                    borderColor: 'whiteAlpha.500',
                    transform: { base: 'none', md: 'scale(1.1)' },
                  }}
                >
                  <Box display={{ base: 'block', md: 'none' }}>
                    <Image src={LinkedInLogo} alt="" width={18} height={18} layout="fixed" />
                  </Box>
                  <Box display={{ base: 'none', md: 'block' }}>
                    <Image
                      src={LinkedInLogo}
                      alt=""
                      width={DESKTOP_SOCIAL_IMG}
                      height={DESKTOP_SOCIAL_IMG}
                      layout="fixed"
                    />
                  </Box>
                  <Text
                    display={{ base: 'inline', md: 'none' }}
                    fontSize="11px"
                    lineHeight={1}
                    color="whiteAlpha.900"
                    fontWeight="500"
                  >
                    LinkedIn
                  </Text>
                </Flex>
              </Box>
            </Link>
          </Flex>
        </Flex>
      </MotionFlex>
    </>
  )
}

export default Home
