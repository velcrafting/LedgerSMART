// components/TransactionHistory.tsx
import { useEffect, useState } from "react";
import { Box, Text, Divider } from "@ledgerhq/react-ui";
import { fetchTxs } from "../integrations/ethereum";
import type { FC } from "react";

type Tx = {
  hash: string;
  value: string;
  timeStamp: number;
};

const TransactionHistory: FC<{ address: string }> = ({ address }) => {
  const [txs, setTxs] = useState<Tx[]>([]);

  useEffect(() => {
    fetchTxs(address).then(setTxs).catch(console.error);
  }, [address]);

  if (!txs.length) {
    return <Text>No recent transactions.</Text>;
  }

  return (
    <Box mb={6}>
      <Text variant="large" mb={2}>
        Recent Transactions
      </Text>
      {txs.map((tx) => (
        <Box key={tx.hash} mb={3}>
          <Text>Hash: {tx.hash}</Text>
          <Text>Amount: {tx.value} ETH</Text>
          <Text>
            Date: {new Date(tx.timeStamp * 1000).toLocaleString()}
          </Text>
          <Divider my={2} />
        </Box>
      ))}
    </Box>
  );
};

export default TransactionHistory;