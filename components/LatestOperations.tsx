// components/LatestOperations.tsx
import React from "react";
import { Box, Text } from "@ledgerhq/react-ui";
import { usePortfolio } from "../context/PortfolioContext";

export function LatestOperations() {
  const { filter } = usePortfolio();

  return (
    <Box mb={6}>
      <Text variant="h4" mb={2}>Latest Operations</Text>
      <Text color="neutral.c70">Current scope: <strong>{filter}</strong></Text>

      {/* TODO: Filter operations based on selected portfolio mode */}
    </Box>
  );
}