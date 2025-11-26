// components/ui/PortfolioSection.tsx
import React, { useState, useMemo } from "react";
import { Box, Flex, Text } from "@ledgerhq/react-ui";
import {
  usePortfolio,
  PortfolioFilterType,
} from "../../context/PortfolioContext";
import LedgerAccountList from "../accounts/LedgerAccountList";
import { ExternalAccountList } from "../accounts/ExternalAccountList";
import { PortfolioChart, PortfolioFilter } from "../../components/portfolio";
import { PortfolioSummary } from "../../components/portfolio/PortfolioSummary";

export function PortfolioSection() {
  const {
    ledgerAccounts,
    externalWallets,
    ledgerTotal,
    externalTotal,
    filter,
    setFilter,
  } = usePortfolio();

  const portfolioTotal = useMemo(() => ledgerTotal + externalTotal, [ledgerTotal, externalTotal]);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const FILTER_OPTIONS = [
    { value: "ledger", label: "Ledger Portfolio" },
    { value: "external", label: "External Portfolio" },
    { value: "full_consolidated", label: "Full Portfolio (Consolidated)" },
    { value: "full_expanded", label: "Full Portfolio (Expanded)" },
  ] as const;

  const getLabel = (val: PortfolioFilterType) => {
    const found = FILTER_OPTIONS.find((f) => f.value === val);
    return found?.label ?? "Portfolio Balance";
  };

  return (
    <Box bg="background.main" borderRadius={4} p={6}>

      {/* Filter dropdown + total */}
      <Flex justifyContent="space-between" alignItems="flex-end" mb={4}>
        <Box position="relative">
          <Flex alignItems="center" onClick={() => setDropdownOpen((o) => !o)}>
            <Text variant="h3" mr={2}>
              {getLabel(filter)}
            </Text>
            <Text className="text-neutral-400 text-lg">▼</Text>
          </Flex>
          {dropdownOpen && (
            <Box
              position="absolute"
              mt={2}
              bg="neutral.c80"
              borderRadius="sm"
              p={2}
              zIndex={10}
            >
              {FILTER_OPTIONS.map((opt) => (
                <Box
                  key={opt.value}
                  as="button"
                  display="block"
                  py={1}
                  px={3}
                  textAlign="left"
                  width="100%"
                  onClick={() => {
                    setFilter(opt.value);
                    setDropdownOpen(false);
                  }}
                >
                  <Text  color="neutral.c00"> {opt.label}</Text>
                </Box>
              ))}
            </Box>
          )}
          <Text variant="h4" mt={3} ml={1}>
            ${portfolioTotal.toFixed(2)}
          </Text>
        </Box>

        <PortfolioFilter />
      </Flex>

      {/* Chart */}
      <PortfolioChart />
    </Box>
  );
}