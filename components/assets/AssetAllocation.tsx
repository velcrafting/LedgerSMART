import React, { useEffect, useState } from "react";
import { Box, Flex, Text } from "@ledgerhq/react-ui";
import { usePortfolio } from "../../context/PortfolioContext";
import { AssetDetailsModal } from "./AssetDetailsModal";

const chainColors = {
  ETH: "#8e44ad",
  SOL: "#f39c12",
};

type SelectedWallet = {
  address: string;
  nickname?: string;
  type: "ledger" | "external";
  network: string;
  balance: string;
  usdValue: number;
};

export function AssetAllocation() {
  const {
    ledgerAccounts,
    ledgerUSDValues,
    ledgerTotal,
    externalWallets,
    externalBalances,
    externalTotal,
    filter,
  } = usePortfolio();

  const [colors, setColors] = useState<Record<string, string>>({});
  const [selectedWallet, setSelectedWallet] = useState<SelectedWallet | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const raw = localStorage.getItem("externalColors");
    if (raw) {
      try {
        setColors(JSON.parse(raw));
      } catch {}
    }
  }, []);

  const total =
    filter === "ledger"
      ? ledgerTotal
      : filter === "external"
      ? externalTotal
      : ledgerTotal + externalTotal;

  const SectionHeader = ({ title }: { title: string }) => (
    <Box mt={6} mb={2}>
      <Text
        variant="h5"
        fontSize="20px"
        fontWeight="bold"
        borderBottom="2px solid"
        borderColor="neutral.c40"
        pb={1}
      >
        {title}
      </Text>

      <Flex px={3} py={2} color="neutral.c70" fontSize={1} fontWeight="heavy">
        <Box width="20%">Nickname</Box>
        <Box width="30%">Address</Box>
        <Box width="15%" textAlign="center">Allocation %</Box>
        <Box width="15%" textAlign="center">Amount</Box>
        <Box width="20%" textAlign="right">USD Value</Box>
      </Flex>
    </Box>
  );

  const renderRow = ({
    nickname,
    address,
    amountStr,
    usdValue,
    allocation,
    gradient,
    textColor = "neutral.c00",
    onClick,
  }: {
    nickname: string;
    address: string;
    amountStr: string;
    usdValue: number;
    allocation: number;
    gradient?: string;
    textColor?: string;
    onClick?: () => void;
  }) => (
    <Flex
      key={address}
      alignItems="center"
      justifyContent="space-between"
      px={3}
      py={3}
      mb={2}
      borderRadius={2}
      style={{
        background: gradient || "linear-gradient(to right, #2c2c2c, #1c1c1c)",
        cursor: "pointer",
      }}
      onClick={onClick}
    >
      <Box width="20%">
        <Text fontSize={3} fontWeight="medium" color={textColor}>
          {nickname}
        </Text>
      </Box>

      <Box width="30%">
        <Text fontSize={2} color={textColor} style={{ wordBreak: "break-word" }}>
          {address}
        </Text>
      </Box>

      <Box width="15%" textAlign="center">
        <Text fontSize={2} color={textColor}>
          {allocation.toFixed(2)}%
        </Text>
      </Box>

      <Box width="15%" textAlign="center">
        <Text fontSize={2} color={textColor}>
          {amountStr}
        </Text>
      </Box>

      <Box width="20%" textAlign="right">
        <Text fontSize={3} fontWeight="medium" color={textColor}>
          ${usdValue.toFixed(2)}
        </Text>
      </Box>
    </Flex>
  );

  return (
    <Box mt={6}>
      <Flex justifyContent="space-between" alignItems="center" mb={4}>
        <Text variant="h5" fontSize="18px">Asset Allocation</Text>
        <Text color="neutral.c70">
          Showing view: <strong>{filter}</strong>
        </Text>
      </Flex>

      {(filter === "ledger" || filter.includes("full")) && ledgerAccounts.length > 0 && (
        <>
          <SectionHeader title="Ledger Accounts" />
          {ledgerAccounts.map((acct) => {
            const rawBalance = parseFloat(acct.balance || "0");
            const usd = ledgerUSDValues[acct.address] || 0;
            const allocation = total > 0 ? (usd / total) * 100 : 0;
            const chainColor = chainColors[acct.currency as keyof typeof chainColors] || "#999";
            const gradient = `linear-gradient(to right, #C0C0C0, ${chainColor})`;

            return renderRow({
              nickname: acct.name || acct.currency,
              address: acct.address,
              amountStr: `${rawBalance.toFixed(6)} ${acct.currency}`,
              usdValue: usd,
              allocation,
              gradient,
              textColor: "black",
              onClick: () => {
                setSelectedWallet({
                  address: acct.address,
                  nickname: acct.name,
                  type: "ledger",
                  network: acct.currency,
                  balance: acct.balance,
                  usdValue: usd,
                });
                setIsModalOpen(true);
              },
            });
          })}
        </>
      )}

      {(filter === "external" || filter.includes("full")) && externalWallets.length > 0 && (
        <>
          <SectionHeader title="External Wallets" />
          {externalWallets.map((wallet) => {
            const usd = parseFloat(externalBalances[wallet.address] || "0");
            const allocation = total > 0 ? (usd / total) * 100 : 0;
            const color = colors[wallet.address] || "#2c2c2c";
            const chain = chainColors[wallet.network] || "#999";
            const rawAmount = usd > 0
              ? usd / (wallet.network === "ETH" ? 1782.82 : 149.39)
              : 0;
            const amountStr = `${rawAmount.toFixed(6)} ${wallet.network}`;

            return renderRow({
              nickname: wallet.nickname || "Unnamed Wallet",
              address: wallet.address,
              amountStr,
              usdValue: usd,
              allocation,
              gradient: `linear-gradient(to right, ${color}, ${chain})`,
              textColor: "black",
              onClick: () => {
                setSelectedWallet({
                  address: wallet.address,
                  nickname: wallet.nickname,
                  type: "external",
                  network: wallet.network,
                  balance: rawAmount.toFixed(6),
                  usdValue: usd,
                });
                setIsModalOpen(true);
              },
            });
          })}
        </>
      )}

      <AssetDetailsModal
        wallet={selectedWallet}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </Box>
  );
}