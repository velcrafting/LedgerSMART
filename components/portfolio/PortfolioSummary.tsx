// components/portfolio/PortfolioSummary.tsx
import { Box, Text, Flex } from "@ledgerhq/react-ui";
import { usePortfolio } from "../../context/PortfolioContext";

export function PortfolioSummary() {
  const { ledgerAccounts, externalTotal } = usePortfolio();

  const ledgerTotal = ledgerAccounts.reduce(
    (sum, a) => sum + parseFloat(a.balance),
    0
  );

  const grandTotal = ledgerTotal + externalTotal;
  const securedPct = grandTotal
    ? ((ledgerTotal / grandTotal) * 100).toFixed(1)
    : "0";

  return (
    <Box mb={6}>
      <Text variant="h3">Portfolio Summary</Text>
      <Flex mt={2} gap={4}>
        <Box>
          <Text>Total Value</Text>
          <Text variant="large">${grandTotal.toLocaleString()}</Text>
        </Box>
        <Box>
          <Text>Secured by Ledger</Text>
          <Text variant="large">
            {securedPct}% (${ledgerTotal.toLocaleString()})
          </Text>
        </Box>
      </Flex>
    </Box>
  );
}