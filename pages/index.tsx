// pages/index.tsx
import React, { useState } from "react";
import type { NextPage } from "next";
import { Box, Text } from "@ledgerhq/react-ui";
import { useAccounts } from "@ledgerhq/wallet-api-client-react";
import { useExternalAccounts } from "../hooks/useExternalAccounts";
import {
  ActionBar,
  WalletsModal,
  PortfolioGrid,
  type TimeRange,
} from "../components/ui";
import { AssetAllocation } from "../components/assets/AssetAllocation";

const Home: NextPage = () => {
  const { accounts, loading, error } = useAccounts();

  // Convert balances to numbers for type safety
  const accts = (accounts ?? []).map(a => ({
    ...a,
    balance: Number(a.balance),
  }));

  const { addresses, balances, addAddress } = useExternalAccounts();

  const ledgerTotal = accts.reduce((sum, a) => sum + a.balance, 0);
  const externalTotal = Object.values(balances).reduce(
    (sum, b) => sum + Number(b),
    0
  );

  const [range, setRange] = useState<TimeRange>("1M");
  const [isWalletsOpen, setIsWalletsOpen] = useState(false);
  const [showGainers, setShowGainers] = useState(true);

  if (loading) {
    return (
      <Box p={6}>
        <Text>Loading…</Text>
      </Box>
    );
  }

  if (error) {
    return (
      <Box p={6}>
        <Text color="error.c80">{(error as Error).message}</Text>
      </Box>
    );
  }

  return (
    <Box p={6} width="100%">
      <ActionBar onWalletsClick={() => setIsWalletsOpen(true)} />

      <WalletsModal
        isOpen={isWalletsOpen}
        onClose={() => setIsWalletsOpen(false)}
        accounts={accounts ?? []}
        addresses={addresses}
        balances={balances}
        externalTotal={externalTotal}
        onAddAddress={addAddress}
      />

      <PortfolioGrid
        ledgerTotal={ledgerTotal}
        externalTotal={externalTotal}
        range={range}
        onRangeChange={setRange}
        showGainers={showGainers}
        onToggle={() => setShowGainers(!showGainers)}
        accounts={accts}
      />
      <AssetAllocation />
    </Box>
  );
};

export default Home;