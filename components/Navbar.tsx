import { useRouter } from 'next/router'
import Image from 'next/image'
import Link from 'next/link'

import {
  Box,
  Drawer,
  DrawerBody,
  DrawerCloseButton,
  DrawerContent,
  DrawerHeader,
  DrawerOverlay,
  Flex,
  ListItem,
  Select,
  UnorderedList,
  useDisclosure,
  useMediaQuery,
} from '@chakra-ui/react'
import * as React from 'react'
import { useTheme } from '@chakra-ui/react'
import { FocusableElement } from '@chakra-ui/theme-tools/node_modules/@chakra-ui/utils'

import { useTranslate } from '../hooks/useTranslate'
import HamburgerIcon from '../public/hamburger.svg'
import { MediumText, SmallText } from './Typography'

export const NavBar: React.FC = () => {
  const theme = useTheme()
  const [isMobile] = useMediaQuery(
    `(max-width: ${theme.__breakpoints?.asObject.lg})`
  )
  const { isOpen, onOpen, onClose } = useDisclosure()
  const btnRef = React.useRef<FocusableElement>(null)

  return (
    <Flex justifyContent="flex-end">
      {isMobile ? (
        <Box
          onClick={onOpen}
          cursor="pointer"
          minH="44px"
          minW="44px"
          display="flex"
          alignItems="center"
          justifyContent="center"
          id="hamburger_menu_container"
        >
          <Flex id="hamburger_menu_icon" alignItems="center" justifyContent="center">
            {!isOpen && (
              <Image
                src={HamburgerIcon}
                alt="hamburger_menu_icon"
                width={28}
                height={28}
                layout="fixed"
              />
            )}
            <Drawer
              isOpen={isOpen}
              placement="right"
              onClose={onClose}
              finalFocusRef={btnRef}
            >
              <DrawerOverlay />
              <DrawerContent bgColor="rgba(0,0,0,70%)">
                <DrawerCloseButton color="white" />
                <DrawerHeader fontSize={'1.25rem'}></DrawerHeader>
                <DrawerBody overflow="hidden">
                  <NavBarItemWrapper isSideBar />
                </DrawerBody>
              </DrawerContent>
            </Drawer>
          </Flex>
        </Box>
      ) : (
        <NavBarItemWrapper />
      )}
    </Flex>
  )
}

const NavBarItemWrapper: React.FC<{
  isSideBar?: boolean
}> = ({ isSideBar = false }) => {
  const router = useRouter()
  const translate = useTranslate(router.locale)
  const navbarItems = [
    {
      path: translate('navbar').home,
      href: '/',
    },
    {
      path: translate('navbar').aboutme,
      href: '/about',
    },
    {
      path: translate('navbar').skills,
      href: '/skills',
    },
    {
      path: translate('navbar').jobs,
      href: '/jobs',
    },
  ]
  const selectLangValue = (selectedLangValue: string) => {
    if (selectedLangValue === 'en') {
      router.push(router.asPath, router.asPath, {
        locale: 'en',
      })
    }
    if (selectedLangValue === 'tr') {
      router.push(router.asPath, router.asPath, { locale: 'tr' })
    }
  }
  const langValue = router.locale?.toLowerCase() === 'tr' ? 'tr' : 'en'

  /** Matches glass cards used across the site (e.g. jobs detail `glassCard`). */
  const languageSelectStyles = {
    variant: 'unstyled' as const,
    size: isSideBar ? ('md' as const) : ('sm' as const),
    w: 'auto',
    bg: 'rgba(255,255,255,0.07)',
    borderWidth: '1px',
    borderStyle: 'solid' as const,
    borderColor: 'rgba(255,255,255,0.13)',
    borderRadius: 'full',
    boxShadow: '0 8px 32px rgba(0,0,0,0.2)',
    backdropFilter: 'blur(14px)',
    color: 'white',
    fontWeight: 700,
    cursor: 'pointer',
    iconSize: isSideBar ? '1.25rem' : '1rem',
    fontSize: isSideBar ? '1.25rem' : undefined,
    sx: {
      WebkitBackdropFilter: 'blur(14px)',
      pl: isSideBar ? '16px' : '12px',
      pe: isSideBar ? '32px' : '26px',
      minH: isSideBar ? '46px' : '36px',
      h: isSideBar ? '46px' : '36px',
      lineHeight: isSideBar ? '44px' : '34px',
      py: 0,
      textAlign: 'center',
      '> option, > optgroup': {
        backgroundColor: '#1a1a28',
        color: 'white',
      },
    },
    _hover: {
      bg: 'rgba(255,255,255,0.11)',
      borderColor: 'rgba(255,255,255,0.22)',
    },
    _focus: {
      boxShadow:
        '0 0 0 1px rgba(255,255,255,0.35), 0 8px 32px rgba(0,0,0,0.25)',
      borderColor: 'rgba(255,255,255,0.35)',
    },
  }

  return (
    <UnorderedList
      flexDirection={isSideBar ? 'column' : 'row'}
      w={
        isSideBar
          ? '100%'
          : {
              xs: '50%',
              xl: router.locale?.toLocaleLowerCase() === 'tr' ? '40%' : '30%',
            }
      }
      justifyContent="space-evenly"
      display="flex"
      h={isSideBar ? '50%' : 'auto'}
    >
      {navbarItems.map(({ href, path }, index) => (
        <ListItem key={index}>
          <Link href={href} scroll={false} passHref>
            <a>
              {isSideBar ? (
                <MediumText
                  textProps={{
                    color: 'white',
                    cursor: 'pointer',
                    fontWeight: 'medium',
                    _hover: {
                      borderRadius: '10px',
                      padding: '0.2em',
                    },
                    transition: 'all 0.5s ease-out',
                  }}
                >
                  {path}
                </MediumText>
              ) : (
                <SmallText
                  textProps={{
                    color: isSideBar ? 'black' : 'white',
                    cursor: 'pointer',
                    _hover: {
                      transform: 'scale(1.1)',
                      textDecoration: 'underline',
                      textUnderlinePosition: 'under',
                      textUnderlineOffset: '0.2em',
                    },
                    transition: 'all 0.2s ease-in',
                  }}
                >
                  {path}
                </SmallText>
              )}
            </a>
          </Link>
        </ListItem>
      ))}
      <Flex w="max-content" alignSelf={isSideBar ? 'flex-end' : 'unset'}>
        <Select
          id="language-selector"
          alignSelf="flex-end"
          onChange={(e) => {
            selectLangValue(e.target.value)
          }}
          {...languageSelectStyles}
          value={langValue}
        >
          <option value="en">🇬🇧</option>
          <option value="tr">🇹🇷</option>
        </Select>
      </Flex>
    </UnorderedList>
  )
}
