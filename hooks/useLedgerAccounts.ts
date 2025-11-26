// hooks/useLedgerAccounts.ts
import { useEffect, useState } from "react";
import { WalletAPIClient } from "@ledgerhq/wallet-api-client";

interface Account {
  id: string;
  name: string;
  currency: string;
  balance: string;
  address: string;
}

export function useLedgerAccounts() {
  const [accounts, setAccounts] = useState<Account[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    const fetchAccounts = async () => {
      try {
        if (typeof window === "undefined") return;

        if (!window.ledger) {
          console.warn("⚠️ window.ledger not available — using mock accounts for dev mode.");

          setAccounts([
            {
              id: "eth-1",
              name: "Ethereum 1",
              currency: "ETH",
              balance: "0.00907282",
              address: "0xD2192F4C0915709Bda503Fe0885e0F08C2Bf6cFd",
            },
            {
              id: "sol-1",
              name: "Solana 1",
              currency: "SOL",
              balance: "0.50001",
              address: "2HFzcQoB2ysJwvANE2qbNeVDv6UjAjnwmX1t1vdDrviL",
            },
          ]);
          return;
        }

        const client = new WalletAPIClient(window.ledger);
        const rawAccounts = await client.account.list();

        const simplified = rawAccounts.map((a) => ({
          id: a.id,
          name: a.name,
          currency: a.currency,
          balance: a.balance.toString(),
          address: a.address,
        }));

        setAccounts(simplified);
      } catch (err) {
        console.error("❌ Ledger account fetch failed:", err);
        setError(err as Error);
      } finally {
        setLoading(false);
      }
    };

    fetchAccounts();
  }, []);

  return { accounts, loading, error };
}