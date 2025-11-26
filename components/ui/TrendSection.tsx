// components/ui/TrendSection.tsx
import React, { useState } from "react";
import { Box, Flex, Text, Button } from "@ledgerhq/react-ui";
import { usePortfolio } from "../../context/PortfolioContext";

const PlaceholderIcon = ({ color = "neutral.c10" }: { color?: string }) => (
  <Box width={16} height={16} borderRadius="50%" bg={color} />
);

const ICON_MAP: Record<string, React.FC> = {
  Ethereum: () => <PlaceholderIcon color="neutral.c80" />,
  Bitcoin: () => <PlaceholderIcon color="neutral.c90" />,
  Solana: () => <PlaceholderIcon color="neutral.c60" />,
  Cronos: () => <PlaceholderIcon color="neutral.c70" />,
  Cardano: () => <PlaceholderIcon color="neutral.c50" />
};

type Coin = { name: string; change: number };

export function TrendSection() {
  const { timeRange } = usePortfolio();
  const [showGainers, setShowGainers] = useState(true);

  const rawTrendData: Coin[] = [
    { name: "Solana", change: 7.1 },
    { name: "Ethereum", change: 6.43 },
    { name: "Cronos", change: 5.05 },
    { name: "Bitcoin", change: 3.73 },
    { name: "Cardano", change: 3.22 }
  ];

  const trendData = rawTrendData
    .sort((a, b) =>
      showGainers ? b.change - a.change : a.change - b.change
    )
    .slice(0, 5);

  return (
    <Box bg="background.main" borderRadius={3} p={5}>
      <Flex justifyContent="space-between" alignItems="center" mb={4}>
        <Text variant="h4" fontWeight="bold">
          {timeRange} Trend
        </Text>
        <Flex
          borderRadius={2}
          overflow="hidden"
          border="1px solid"
          borderColor="neutral.c30"
          width="fit-content"
        >
          <Button
            size="small"
            variant="shade"
            onClick={() => setShowGainers(true)}
            style={{
              borderRadius: 0,
              backgroundColor: showGainers ? "#4caf50" : "transparent",
              color: showGainers ? "#ffffff" : "#666666"
            }}
          >
            Gainers
          </Button>
          <Button
            size="small"
            variant="shade"
            onClick={() => setShowGainers(false)}
            style={{
              borderRadius: 0,
              backgroundColor: !showGainers ? "#f44336" : "transparent",
              color: !showGainers ? "#ffffff" : "#666666"
            }}
          >
            Losers
          </Button>
        </Flex>
      </Flex>

      <Box mb={4}>
        {trendData.map((coin, i) => {
          const Icon = ICON_MAP[coin.name] || PlaceholderIcon;
          return (
            <Flex
              key={coin.name}
              justifyContent="space-between"
              alignItems="center"
              mb={2}
            >
              <Flex alignItems="center">
                <Box mr={4}>
                  <Icon />
                </Box>
                <Text fontSize="13px" color="neutral.c100">
                  {i + 1}. {coin.name}
                </Text>
              </Flex>
              <Text
                fontSize="13px"
                fontWeight="medium"
                color={coin.change >= 0 ? "success.c100" : "error.c100"}
              >
                {coin.change.toFixed(2)}%
              </Text>
            </Flex>
          );
        })}
      </Box>

      <Flex justifyContent="center">
        <Button
          size="small"
          variant="main"
          mr={2}
          bg={showGainers ? "success.c50" : "neutral.c30"}
          color="neutral.c100"
        >
          Swap
        </Button>
        <Button
          size="small"
          variant="main"
          mr={2}
          bg={showGainers ? "success.c50" : "neutral.c30"}
          color="neutral.c100"
        >
          Buy
        </Button>
      </Flex>
    </Box>
  );
}
