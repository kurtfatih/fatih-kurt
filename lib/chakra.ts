import { GlobalStyleProps } from '@chakra-ui/theme-tools'

// add an alias for object responsive prop
export const chakraConfig = {
  styles: {
    global: (props: GlobalStyleProps) => ({
      [`@media screen and (max-width: ${props.theme.breakpoints.xl})`]: {
        body: {
          backgroundPosition: '25%',
        },
      },
      body: {
        position: 'relative',
        backgroundImage: `url(/bg.jpeg)`,
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed',
        backgroundSize: 'cover',
      },
      'body::after': {
        content: '""',
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(0,0,0,0.76)',
        pointerEvents: 'none',
        zIndex: 0,
      },
      'body > *': {
        position: 'relative',
        zIndex: 1,
      },
      'html, body': {
        scrollbarWidth: 'none',
        msOverflowStyle: 'none',
      },
      'html::-webkit-scrollbar, body::-webkit-scrollbar': {
        display: 'none',
      },
      '@keyframes rotateBorder': {
        '0%': { backgroundPosition: '0% 50%' },
        '50%': { backgroundPosition: '100% 50%' },
        '100%': { backgroundPosition: '0% 50%' },
      },
      '.animated-border-wrap': {
        position: 'relative',
        borderRadius: '9999px',
        padding: '2px',
        background: 'linear-gradient(270deg, #ff6ec4, #7873f5, #4adede, #ff6ec4)',
        backgroundSize: '300% 300%',
        animation: 'rotateBorder 3s ease infinite',
      },
      '.animated-border-inner': {
        borderRadius: '9999px',
        overflow: 'hidden',
      },
      li: {
        listStyleType: 'none',
      },
      img: {
        borderRadius: '0.2em 0.2em 0 0',
      },
    }),
  },
  colors: {
    white: '#fff',
    black: '#000',
    purpleToBlue: 'linear-gradient(90deg, #321825 4.42%, #012A46 100%)',
  },
  fonts: {
    heading: 'Roboto',
    body: 'Roboto',
  },
  fontSizes: {
    xs: '0.813em',
    sm: '1em',
    md: '1.5em',
    l: '2em',
    xl: '3em',
  },
  fontWeights: {
    hairline: 100,
    thin: 200,
    normal: 400,
    bold: 700,
  },
  lineHeights: {
    normal: 'normal',
    short: '0.952em',
    base: '1em',
    medium: '2.344em',
    tall: '3.516em',
  },
  breakpoints: {
    xs: '0',
    sm: '387px',
    mds: '436px',
    md: '768px',
    lg: '960px',
    xl: '1200px',
    xxl: '1600px',
  },
}
