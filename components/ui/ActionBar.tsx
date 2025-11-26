import React from "react";
import { Flex, Box } from "@ledgerhq/react-ui";
import { BuySell, Swap, Earn, Wallets } from "./";

type Props = { onWalletsClick: () => void };

export function ActionBar({ onWalletsClick }: Props) {
  return (
    <Flex gap={4} mb={6} justifyContent="space-between" wrap="wrap">
      <Box flexBasis="calc(25% - 12px)" minWidth="200px"><BuySell /></Box>
      <Box flexBasis="calc(25% - 12px)" minWidth="200px"><Swap /></Box>
      <Box flexBasis="calc(25% - 12px)" minWidth="200px"><Earn /></Box>
      <Box flexBasis="calc(25% - 12px)" minWidth="200px">
        <Wallets onClick={onWalletsClick} />
      </Box>
    </Flex>
  );
}