// hooks/useWalletTransactions.ts
import { useEffect, useState } from "react";
import { fetchTxs as fetchEthTxs } from "../integrations/ethereum";
import { fetchSolTransactions } from "../integrations/solana";

export interface TransactionItem {
  id: string;
  description: string;
  timestamp: number;
}

export function useWalletTransactions(
  address: string,
  network: "ETH" | "SOL"
): TransactionItem[] {
  const [txs, setTxs] = useState<TransactionItem[]>([]);

  useEffect(() => {
    async function load() {
      try {
        if (network === "ETH") {
          const data = await fetchEthTxs(address);
          setTxs(
            data.map((tx) => ({
              id: tx.hash,
              description: `Sent/Received ${tx.value} ETH`,
              timestamp: tx.timeStamp * 1000,
            }))
          );
        } else {
          const data = await fetchSolTransactions(address);
          setTxs(
            data.map((tx) => ({
              id: tx.signature,
              description: `Transaction: ${tx.signature.slice(0, 8)}...`,
              timestamp: tx.blockTime * 1000,
            }))
          );
        }
      } catch (e) {
        console.error("Failed to fetch wallet transactions:", e);
        setTxs([]);
      }
    }

    load();
  }, [address, network]);

  return txs;
}