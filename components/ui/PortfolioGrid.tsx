// components/ui/PortfolioGrid.tsx
import React from "react";
import { Box, Flex } from "@ledgerhq/react-ui";
import { PortfolioSection, TrendSection } from ".";
import { TCSection } from "./TCSection";
import { AdsSection } from "./AdsSection";

export function PortfolioGrid() {
  return (
    <Flex gap={5} wrap="wrap" alignItems="flex-start" width="100%">
      <Box width="75%" minWidth="0">
        <PortfolioSection />
      </Box>

      <Flex
        width="24%"
        minWidth="260px"
        ml={7}
        flexDirection="column"
        justifyContent="space-between"
        height="600px" 
      >
        <Box flex="1" mb={7}>
          <TrendSection />
        </Box>
        <Box flex="1" mb={7}>
          <TCSection />
        </Box>
        <Box flex="1">
          <AdsSection />
        </Box>
      </Flex>
    </Flex>
  );
}