import { useState, useEffect } from "react";
import { fetchBalance as fetchEthBalance } from "../integrations/ethereum";
import { fetchSolBalance } from "../integrations/solana";
import { detectNetwork } from "../components/utils/detectNetwork";

export function useExternalAccounts(wallets: { address: string; network: "ETH" | "SOL" }[] = []) {
  const [balances, setBalances] = useState<Record<string, string>>({});

  useEffect(() => {
    wallets.forEach(async (wallet) => {
      const { address, network } = wallet;
      if (balances[address]) return;

      try {
        const balance =
          network === "ETH"
            ? await fetchEthBalance(address)
            : network === "SOL"
            ? await fetchSolBalance(address)
            : "0";

        setBalances((prev) => ({ ...prev, [address]: balance }));
      } catch (e) {
        console.error(`Failed to fetch balance for ${network} wallet ${address}`, e);
      }
    });
  }, [wallets]);

  return { balances };
}