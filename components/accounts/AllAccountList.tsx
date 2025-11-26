import React from "react";
import { Box, Button, Flex } from "@ledgerhq/react-ui";
import LedgerAccountList from "./LedgerAccountList";
import { ExternalAccountList } from "./ExternalAccountList";
import { usePortfolio } from "../../context/PortfolioContext";

type Props = {
  externalBalances: Record<string, string>;
  externalTotal: number;
  onManageClick: () => void;
};

export default function AllWalletList({
  externalBalances,
  externalTotal,
  onManageClick,
}: Props) {
  const { externalWallets, removeExternalWallet } = usePortfolio();

  return (
    <Box>
      {/* Action Row */}
      <Flex
        justifyContent="center"
        alignItems="center"
        px={3}
        py={3}
        borderBottom="1px solid"
        borderColor="neutral.c40"
        mb={4}
      >
        <Button size="small" variant="main" onClick={onManageClick}>
          + Add Wallets
        </Button>
      </Flex>

      <LedgerAccountList />

      <ExternalAccountList
        wallets={externalWallets}
        balances={externalBalances}
        externalTotal={externalTotal}
        onRemoveWallet={removeExternalWallet}
      />
    </Box>
  );
}