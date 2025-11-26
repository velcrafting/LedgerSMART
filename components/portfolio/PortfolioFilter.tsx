// components/portfolio/PortfolioFilter.tsx
import React from "react";
import { Flex, Button } from "@ledgerhq/react-ui";
import { usePortfolio, TimeRange } from "../../context/PortfolioContext";

const TIME_RANGES: TimeRange[] = ["1D", "1W", "1M", "1Y", "ALL"];

export function PortfolioFilter() {
  const { timeRange, setTimeRange } = usePortfolio();

  return (
    <Flex wrap="wrap" gap={2} alignItems="center">
      {TIME_RANGES.map((range) => (
        <Button
          key={range}
          size="small"
          variant={timeRange === range ? "main" : "shade"}
          onClick={() => setTimeRange(range)}
        >
          {range}
        </Button>
      ))}
    </Flex>
  );
}