// components/portfolio/Portfolio.tsx
import React, { ReactNode } from "react";
import { Box } from "@ledgerhq/react-ui";

interface PortfolioProps {
  children: ReactNode;
}

export function Portfolio({ children }: PortfolioProps) {
  return (
    <Box
      bg="neutral.c00"
      borderWidth={1}
      borderColor="neutral.c30"
      borderRadius={2}
      p={4}
      mb={6}
    >
      {children}
    </Box>
  );
}
