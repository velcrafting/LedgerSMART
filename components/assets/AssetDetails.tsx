import React from "react";
import { Box, Text, Flex, Badge } from "@ledgerhq/react-ui";

type WalletType = "ledger" | "external";

interface SelectedWallet {
  address: string;
  nickname?: string;
  type: WalletType;
  network: string;
  balance?: string; // token amount
  usdValue?: number;
}

interface Props {
  wallet: SelectedWallet | null;
}

export function AssetDetails({ wallet }: Props) {
  if (!wallet) {
    return (
      <Box mb={6}>
        <Text variant="h4" mb={2}>Asset Details</Text>
        <Text color="neutral.c60">Click an asset in the list to view details.</Text>
      </Box>
    );
  }

  return (
    <Box mb={6} p={5} borderWidth={1} borderColor="neutral.c40" borderRadius={3}>
      <Flex justifyContent="space-between" alignItems="center" mb={3}>
        <Text variant="h4">Wallet Account Details</Text>
        <Badge>{wallet.type === "ledger" ? "Ledger Wallet" : "External Wallet"}</Badge>
      </Flex>

      <Text fontWeight="medium" fontSize="14px" mb={1}>
        Nickname: <strong>{wallet.nickname || "Unnamed"}</strong>
      </Text>
      <Text fontSize="14px" mb={1}>
        Address: <Box as="span" fontFamily="mono" color="neutral.c80">{wallet.address}</Box>
      </Text>
      <Text fontSize="14px" mb={1}>
        Network: <strong>{wallet.network}</strong>
      </Text>
      <Text fontSize="14px" mb={1}>
        Balance: <strong>{wallet.balance}</strong>
      </Text>
      <Text fontSize="14px" mb={4}>
        USD Value: <strong>${wallet.usdValue?.toFixed(2) || "0.00"}</strong>
      </Text>

      {/* Simulated recent transactions */}
      <Box mt={4}>
        <Text fontWeight="bold" mb={2}>Recent Transactions</Text>
        <Box color="neutral.c70">
          <Text fontSize="13px">• Sent 0.01 ETH to 0xabc...1234</Text>
          <Text fontSize="13px">• Received 0.05 ETH from 0xdef...4567</Text>
          <Text fontSize="13px">• Swapped 0.02 ETH → USDC</Text>
        </Box>
      </Box>
    </Box>
  );
}