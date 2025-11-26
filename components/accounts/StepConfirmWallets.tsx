import React from "react";
import { Box, Button, Text, Flex } from "@ledgerhq/react-ui";
import type { WalletEntry } from "./WalletsStepper";

export default function StepConfirmWallets({
  wallets,
  onRemove,
  onConfirm,
  onBack,
}: {
  wallets: WalletEntry[];
  onRemove: (address: string) => void;
  onConfirm: () => void;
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
          Step 4 of 4
        </Text>
      </Flex>

      {/* Title */}
      <Flex justifyContent="center" mb={10}>
        <Text variant="h2" fontWeight="bold">
          Confirmation
        </Text>
      </Flex>

      {/* Intro Text */}
      <Text mb={10} textAlign="center">
        You are about to add the following accounts to your external wallet watchlist:
      </Text>

      {/* Wallets List */}
      {wallets.map((wallet) => (
        <Box key={wallet.address} mt={6} mb={6}>
          {/* Nickname as header */}
          <Text fontWeight="bold" mb={6}>
            {wallet.nickname || "Unnamed Wallet"}
          </Text>

          <Flex
            justifyContent="space-between"
            alignItems="center"
            p={3}
            border="1px solid"
            borderColor="neutral.c40"
            borderRadius={4}
          >
            {/* Address */}
            <Box>
              <Text mb={1} color="neutral.c80" style={{ wordBreak: "break-all" }}>
                {wallet.address}
              </Text>
            </Box>

            {/* Network tag + remove icon */}
            <Flex alignItems="center" gap={2}>
              <Box
                px={2}
                py={1}
                borderRadius="xl"
                bg={wallet.network === "ETH" ? "primary.c60" : "warning.c60"}
                color="neutral.c00"
                fontSize="12px"
                fontWeight="medium"
                mr="2"
              >
                {wallet.network}
              </Box>
              <Button
                onClick={() => onRemove(wallet.address)}
                size="small"
                variant="shade"
                color="error.c100"
                style={{
                  fontSize: "16px",
                  padding: "0 10px",
                  lineHeight: "1",
                }}
              >
                ×
              </Button>
            </Flex>
          </Flex>
        </Box>
      ))}

      {/* Confirm / Decline Buttons */}
      <Flex justifyContent="center" mt={10} gap={3}>
        <Button variant="shade" onClick={onBack}>
          Decline
        </Button>
        <Button
          variant="shade"
          color="primary.c70"
          onClick={onConfirm}
          disabled={wallets.length === 0}
        >
          Confirm
        </Button>
      </Flex>
    </Box>
  );
}