import { Box } from '@chakra-ui/react'
import * as React from 'react'

export const Section: React.FC = ({ children }) => {
  return (
    <Box
      as="section"
      sx={{
        '&::-webkit-scrollbar': {
          display: 'none',
        },
        scrollbarWidth: 'none',
        msOverflowStyle: 'none',
      }}
      overflowY="auto"
      overflowX="hidden"
      height="90vh"
    >
      {children}
    </Box>
  )
}
