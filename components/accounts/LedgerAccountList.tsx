import React from "react";
import { Box, Flex, Text } from "@ledgerhq/react-ui";
import { usePortfolio } from "../../context/PortfolioContext";

const chainColors: Record<string, string> = {
  ETH: "primary.c60",
  SOL: "warning.c60",
};

export default function LedgerAccountList() {
  const {
    ledgerAccounts,
    ledgerUSDValues,
    ledgerTotal,
    externalTotal,
  } = usePortfolio();

  const totalPortfolio = ledgerTotal + externalTotal;

  if (!ledgerAccounts.length) return null;

  return (
    <Box mb={6}>
      {/* Header */}
      <Flex
        px={3}
        py={2}
        mb={1}
        alignItems="center"
        borderBottom="1px solid"
        borderColor="neutral.c40"
        color="neutral.c70"
      >
        <Box width="38%">
          <Text fontWeight="bold">Ledger Wallets</Text>
        </Box>
        <Box width="20%">
          <Flex justifyContent="center">
            <Text fontWeight="bold">Network</Text>
          </Flex>
        </Box>
        <Box width="15%">
          <Flex justifyContent="center">
            <Text fontWeight="bold">% of Portfolio</Text>
          </Flex>
        </Box>
        <Box width="10%" />
        <Box width="10%" />
      </Flex>

      {/* Wallet Entries */}
      {ledgerAccounts.map((acct) => {
        const usd = ledgerUSDValues[acct.address] || 0;
        const pct =
          totalPortfolio > 0 ? ((usd / totalPortfolio) * 100).toFixed(2) : "0.00";

        return (
          <Box
            key={acct.id}
            borderWidth={1}
            borderColor="neutral.c30"
            borderRadius={2}
            p={3}
            mb={3}
          >
            <Flex alignItems="center">
              {/* Wallet Info: Nickname + Full Address */}
              <Box width="38%" textAlign="left">
                <Box mb={1}>
                  <Text fontWeight="bold">{acct.name || "Unnamed Wallet"}</Text>
                </Box>
                <Text color="neutral.c70" style={{ wordBreak: "break-word" }}>
                  {acct.address}
                </Text>
              </Box>

              {/* Network */}
              <Box width="20%">
                <Flex alignItems="center" justifyContent="center">
                  <Text
                    px={2}
                    py={1}
                    borderRadius="lg"
                    fontSize="12px"
                    fontWeight="medium"
                    lineHeight="1"
                    bg={chainColors[acct.currency] || "neutral.c40"}
                    color="neutral.c00"
                  >
                    {acct.currency}
                  </Text>
                </Flex>
              </Box>

              {/* % of Portfolio */}
              <Box width="15%">
                <Flex alignItems="center" justifyContent="center">
                  <Text fontSize="13px">{pct}%</Text>
                </Flex>
              </Box>

              {/* Placeholder spacing for Color + Stop Tracking */}
              <Box width="10%" />
              <Box width="10%" />
            </Flex>
          </Box>
        );
      })}
    </Box>
  );
}