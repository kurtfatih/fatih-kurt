import { Box } from "@chakra-ui/react"
import * as React from "react"

export const Header: React.FC = ({ children }) => {
  return (
    <Box
      as="header"
      margin={{ base: "0.5rem 1rem 0", md: "1.5em" }}
    >
      {children}
    </Box>
  )
}
