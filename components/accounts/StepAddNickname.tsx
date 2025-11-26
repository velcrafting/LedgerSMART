import React from "react";
import { Box, Button, Input, Text, Flex } from "@ledgerhq/react-ui";
import type { WalletEntry } from "./WalletsStepper";

export default function StepAddNickname({
  wallets,
  updateNickname,
  onNext,
  onBack,
}: {
  wallets: WalletEntry[];
  updateNickname: (address: string, nickname: string) => void;
  onNext: () => void;
  onBack: () => void;
}) {
  return (
    <Box width="100%">
      {/* Step Label */}
      <Flex justifyContent="center" mb={4}>
        <Text
          variant="paragraph"
          color="neutral.c70"
          fontSize={14}
          fontWeight="small"
        >
          Step 3 of 4
        </Text>
      </Flex>

      {/* Title */}
      <Flex justifyContent="center" mb={10}>
        <Text variant="h2" fontWeight="bold" whiteSpace="nowrap">
          Account Nickname
        </Text>
      </Flex>

      {/* Wallet Nickname Entries */}
      {wallets.map((wallet) => (
        <Box key={wallet.address} mb={6}>
            <Text fontWeight="medium" mb={1}>
            {wallet.network} Wallet(s)
            </Text>

            {/* Optional line break - clean visual separation */}
            <Box mb={2} />

            <Text mb={4} color="neutral.c80" style={{ wordBreak: "break-all" }}>
            {wallet.address}
            </Text>

            <Input
            placeholder="Enter nickname"
            value={wallet.nickname || ""}
            onChange={(nextVal: string) => updateNickname(wallet.address, nextVal)}
            />
        </Box>
        ))}

      {/* Buttons */}
      <Flex justifyContent="center" mt={10} gap={3}>
        <Button variant="shade" onClick={onBack}>
          Back
        </Button>
        <Button onClick={onNext}>
          Next
        </Button>
      </Flex>
    </Box>
  );
}