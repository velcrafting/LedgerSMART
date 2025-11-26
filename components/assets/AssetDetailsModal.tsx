import React from "react";
import {
  Popin,
  Box,
  Text,
  Flex,
  Divider,
} from "@ledgerhq/react-ui";
import {
  LineChart,
  Line,
  XAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { format } from "date-fns";
import { usePortfolio } from "../../context/PortfolioContext";
import { useWalletTransactions } from "../../hooks/useWalletTransactions";

type WalletType = "ledger" | "external";

interface SelectedWallet {
  address: string;
  nickname?: string;
  type: WalletType;
  network: "ETH" | "SOL";
  balance?: string;
  usdValue?: number;
}

interface Props {
  wallet: SelectedWallet | null;
  isOpen: boolean;
  onClose: () => void;
}

export function AssetDetailsModal({ wallet, isOpen, onClose }: Props) {
  const { timeRange } = usePortfolio();
  const txs = wallet
    ? useWalletTransactions(wallet.address, wallet.network)
    : [];

  if (!wallet) return null;

  const chartData = Array.from({ length: 7 }, (_, i) => {
    const date = new Date();
    date.setHours(date.getHours() - (6 - i));
    const base = wallet.usdValue || 50;
    const fluct = Math.sin((i / 7) * 2 * Math.PI);
    const noise = (Math.random() - 0.5) * 0.1;
    return {
      date: date.toISOString(),
      value: parseFloat((base * (1 + fluct * 0.2 + noise)).toFixed(2)),
    };
  });

  return (
    <Popin isOpen={isOpen} onClose={onClose} style={{ width: "80vw", height: "80vh" }}>
      <Popin.Header onClose={onClose} style={{ color: "#fff" }}>
        Wallet Account Details
      </Popin.Header>

      <Popin.Body>
        <Box p={4}>
          {/* Nickname */}
          <Text fontSize="24px" fontWeight="bold" mb={2}>
            {wallet.nickname || "Unnamed Wallet"}
          </Text>

          {/* Address */}
          <Text fontSize="14px" color="neutral.c60" mb={1}>
            Address:
          </Text>
          <Text fontSize="14px" color="neutral.c100" mb={3}>
            {wallet.address}
          </Text>

          {/* Balance + USD Value */}
          <Flex gap={4} mb={4} flexWrap="wrap">
            <Text fontSize="14px" color="neutral.c100">
              <strong>Balance:</strong> {wallet.balance} {wallet.network}
            </Text>
            <Text fontSize="14px" color="neutral.c100">
              <strong>USD Value:</strong> ${wallet.usdValue?.toFixed(2)}
            </Text>
          </Flex>

          <Divider mb={4} />

          {/* Chart */}
          <Box mb={6}>
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={chartData}>
                <XAxis
                  dataKey="date"
                  tickFormatter={(value) =>
                    timeRange === "1D"
                      ? format(new Date(value), "HH:mm")
                      : format(new Date(value), "MMM dd")
                  }
                  tick={{ fontSize: 12 }}
                />
                <Tooltip formatter={(v: number) => `$${v.toFixed(2)}`} />
                <Line
                  type="monotone"
                  dataKey="value"
                  stroke="#82ca9d"
                  strokeWidth={2}
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </Box>

          {/* Recent Transactions */}
          <Text fontSize="16px" fontWeight="medium" mb={2}>
            Recent Transactions
          </Text>
          <Box as="ul" pl={3} style={{ listStyle: "disc" }}>
            {txs.length === 0 ? (
              <Text fontSize="14px" color="neutral.c50">No transactions found.</Text>
            ) : (
              txs.map((tx) => (
                <li key={tx.id}>
                  <Text fontSize="13px" color="neutral.c70">
                    {tx.description} — {format(new Date(tx.timestamp), "MMM d, yyyy")}
                  </Text>
                </li>
              ))
            )}
          </Box>
        </Box>
      </Popin.Body>

      <Popin.Footer />
    </Popin>
  );
}