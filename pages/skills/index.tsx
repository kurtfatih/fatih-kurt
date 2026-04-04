import { Box, Flex, VStack, Text } from '@chakra-ui/react'
import sanityClient from '../../client'
import { useRouter } from 'next/router'
import { GetStaticProps, NextPage } from 'next/types'
import * as React from 'react'
import { useTranslate } from '../../hooks/useTranslate'
import { motion } from 'framer-motion'
import Head from 'next/head'

const MotionBox = motion(Box)

const variants = {
  hidden: { opacity: 0 },
  enter: { opacity: 1 },
  exit: { opacity: 0 },
}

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

const SkillTag: React.FC<{ name: string }> = ({ name }) => {
  const router = useRouter()

  const handleClick = () => {
    router.push({ pathname: '/jobs', query: { skill: name } })
  }

  return (
    <Box
      as="button"
      onClick={handleClick}
      border="1px solid"
      borderColor="whiteAlpha.300"
      px="5"
      py="2.5"
      fontSize="sm"
      letterSpacing="widest"
      color="whiteAlpha.800"
      bg="rgba(255,255,255,0.03)"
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
      {name}
    </Box>
  )
}

interface SkillsShowCaseProps {
  skills: SkillsType['skills']
}
const SkillsShowCase: React.FC<SkillsShowCaseProps> = ({ skills }) => (
  <Flex flexWrap="wrap" gap="2" justify={{ base: 'center', md: 'flex-start' }}>
    {skills.map(({ _key, skill_name }) => (
      <SkillTag key={_key} name={skill_name} />
    ))}
  </Flex>
)

const Skills: NextPage<SkillsPropsI> = ({ backend, frontend, languages }) => {
  const router = useRouter()
  const translate = useTranslate(router.locale)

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
        <title>{translate('skills').head.headTitle}</title>
        <meta
          name="description"
          content={translate('skills').head.headDescription}
        />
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
        {/* Root node */}
        <Flex justifyContent="center">
          <Box
            border="1px solid"
            borderColor="whiteAlpha.400"
            px={{ base: '8', md: '16' }}
            py="3"
            textAlign="center"
          >
            <Text
              color="white"
              fontSize={{ base: 'md', md: 'lg' }}
              fontWeight="bold"
              letterSpacing="widest"
              textTransform="uppercase"
            >
              {translate('skills').header}
            </Text>
          </Box>
        </Flex>

        {/* Tree connector: vertical → horizontal → two verticals */}
        <Box
          position="relative"
          w={{ base: '80%', md: '65%' }}
          h="60px"
          mx="auto"
          display={{ base: 'none', md: 'block' }}
        >
          {/* center vertical down from root */}
          <Box
            position="absolute"
            top="0"
            left="50%"
            transform="translateX(-50%)"
            w="1px"
            h="30px"
            bg="whiteAlpha.400"
          />
          {/* horizontal bar */}
          <Box
            position="absolute"
            top="30px"
            left="0"
            right="0"
            h="1px"
            bg="whiteAlpha.400"
          />
          {/* left vertical down */}
          <Box
            position="absolute"
            top="30px"
            left="0"
            w="1px"
            h="30px"
            bg="whiteAlpha.400"
          />
          {/* right vertical down */}
          <Box
            position="absolute"
            top="30px"
            right="0"
            w="1px"
            h="30px"
            bg="whiteAlpha.400"
          />
        </Box>

        {/* Mobile spacer */}
        <Box h="4" display={{ base: 'block', md: 'none' }} />

        {/* Frontend & Backend branches */}
        <Flex
          w="full"
          gap={{ base: '6', md: '8' }}
          direction={{ base: 'column', md: 'row' }}
          align={{ base: 'stretch', md: 'flex-start' }}
        >
          <VStack flex="1" align="flex-start" spacing="3">
            <Text
              color="whiteAlpha.500"
              fontSize="2xs"
              letterSpacing="widest"
              textTransform="uppercase"
              display={{ base: 'block', md: 'none' }}
            >
              Frontend
            </Text>
            <SkillsShowCase skills={frontend.skills} />
          </VStack>

          <VStack flex="1" align="flex-start" spacing="3">
            <Text
              color="whiteAlpha.500"
              fontSize="2xs"
              letterSpacing="widest"
              textTransform="uppercase"
              display={{ base: 'block', md: 'none' }}
            >
              Backend
            </Text>
            <SkillsShowCase skills={backend.skills} />
          </VStack>
        </Flex>

        {/* Languages section */}
        <VStack
          w="full"
          mt={{ base: '8', md: '10' }}
          spacing="3"
          align={{ base: 'center', md: 'flex-start' }}
        >
          <Text
            color="whiteAlpha.500"
            fontSize="2xs"
            letterSpacing="widest"
            textTransform="uppercase"
          >
            {translate('skills').subHeadline1}
          </Text>
          <SkillsShowCase skills={languages.skills} />
        </VStack>
      </MotionBox>
    </>
  )
}

export default Skills
