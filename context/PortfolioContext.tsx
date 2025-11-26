// context/PortfolioContext.tsx
import React, {
  createContext,
  useContext,
  useState,
  useMemo,
  useEffect,
} from "react";
import { useLedgerAccounts } from "../hooks/useLedgerAccounts";
import { fetchBalance as fetchEthBalance } from "../integrations/ethereum";
import { fetchSolBalance } from "../integrations/solana";
import { fetchTokenPrices } from "../components/utils/fetchPrices";

export type PortfolioFilterType =
  | "ledger"
  | "external"
  | "full_consolidated"
  | "full_expanded";
export type TimeRange = "1D" | "1W" | "1M" | "1Y" | "ALL";

export type WalletEntry = {
  address: string;
  network: "ETH" | "SOL";
  nickname?: string;
};

interface PortfolioContextProps {
  ledgerAccounts: Array<{
    id: string;
    name: string;
    currency: string;
    balance: string;
    address: string;
  }>;
  ledgerUSDValues: Record<string, number>;
  ledgerTotal: number;
  ledgerLoading: boolean;
  ledgerError: Error | null;
  externalWallets: WalletEntry[];
  externalBalances: Record<string, string>; // USD values
  externalTotal: number;
  addExternalWallet: (wallet: WalletEntry) => void;
  removeExternalWallet: (address: string) => void;
  filter: PortfolioFilterType;
  setFilter: (f: PortfolioFilterType) => void;
  timeRange: TimeRange;
  setTimeRange: (r: TimeRange) => void;
}

const PortfolioContext = createContext<PortfolioContextProps | undefined>(
  undefined
);

export const PortfolioProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  // Destructure loading and error as well as accounts:
  const {
    accounts: ledgerAccounts,
    loading: ledgerLoading,
    error: ledgerError,
  } = useLedgerAccounts();

  const [externalWallets, setExternalWallets] = useState<WalletEntry[]>([]);
  const [externalBalances, setExternalBalances] = useState<Record<string, string>>(
    {}
  );
  const [ledgerUSDValues, setLedgerUSDValues] = useState<Record<string, number>>({});

  const removeExternalWallet = (address: string) => {
    setExternalWallets((prev) => prev.filter((w) => w.address !== address));
    setExternalBalances((prev) => {
      const copy = { ...prev };
      delete copy[address];
      return copy;
    });
  };

  // Hydrate external wallets from localStorage on first load
  useEffect(() => {
    const wallets = localStorage.getItem("externalWallets");
    const bals = localStorage.getItem("externalBalances");
    if (wallets) setExternalWallets(JSON.parse(wallets));
    if (bals) setExternalBalances(JSON.parse(bals));
  }, []);

  useEffect(() => {
    localStorage.setItem("externalWallets", JSON.stringify(externalWallets));
  }, [externalWallets]);

  useEffect(() => {
    localStorage.setItem("externalBalances", JSON.stringify(externalBalances));
  }, [externalBalances]);

  // Convert ledger balances to USD values
  useEffect(() => {
    const updateLedgerUSDValues = async () => {
      if (!ledgerAccounts.length) return;

      const prices = await fetchTokenPrices();
      const usdMap: Record<string, number> = {};

      ledgerAccounts.forEach((acct) => {
        const val = parseFloat(acct.balance);
        const usd =
          acct.currency === "ETH"
            ? val * prices.eth
            : acct.currency === "SOL"
            ? val * prices.sol
            : 0;
        usdMap[acct.address] = usd;
      });

      setLedgerUSDValues(usdMap);
    };

    updateLedgerUSDValues();
  }, [ledgerAccounts]);

  // Convert external wallet balances to USD values — auto-refresh every 30s
  useEffect(() => {
    let intervalId: NodeJS.Timeout;

    const updateBalances = async () => {
      if (!externalWallets.length) return;

      const prices = await fetchTokenPrices();

      externalWallets.forEach(async ({ address, network }) => {
        try {
          const rawBalance =
            network === "ETH"
              ? await fetchEthBalance(address)
              : await fetchSolBalance(address);

          const numericBalance = parseFloat(rawBalance);
          const usdValue =
            network === "ETH"
              ? numericBalance * prices.eth
              : numericBalance * prices.sol;

          setExternalBalances((prev) => ({
            ...prev,
            [address]: usdValue.toFixed(2),
          }));

          console.log(
            `✅ ${network} ${address} = ${rawBalance} → $${usdValue.toFixed(2)}`
          );
        } catch (e) {
          console.error(`❌ Failed to fetch balance for ${address}`, e);
        }
      });
    };

    updateBalances();
    intervalId = setInterval(updateBalances, 30000); // refresh every 30s

    return () => clearInterval(intervalId);
  }, [externalWallets]);

  const addExternalWallet = (wallet: WalletEntry) => {
    setExternalWallets((prev) =>
      prev.some((w) => w.address === wallet.address)
        ? prev
        : [...prev, wallet]
    );
  };

  // Calculate totals in USD
  const ledgerTotal = useMemo(
    () =>
      Object.values(ledgerUSDValues).reduce((sum, usd) => sum + usd, 0),
    [ledgerUSDValues]
  );

  const externalTotal = useMemo(
    () =>
      externalWallets.reduce(
        (sum, w) => sum + parseFloat(externalBalances[w.address] || "0"),
        0
      ),
    [externalWallets, externalBalances]
  );

  const [filter, setFilter] = useState<PortfolioFilterType>("full_consolidated");
  const [timeRange, setTimeRange] = useState<TimeRange>("1W");

  const ctx = useMemo(
    () => ({
      ledgerAccounts,
      ledgerUSDValues,
      ledgerTotal,
      ledgerLoading,
      ledgerError,
      externalWallets,
      externalBalances,
      externalTotal,
      addExternalWallet,
      removeExternalWallet,
      filter,
      setFilter,
      timeRange,
      setTimeRange,
    }),
    [
      ledgerAccounts,
      ledgerUSDValues,
      ledgerTotal,
      ledgerLoading,
      ledgerError,
      externalWallets,
      externalBalances,
      externalTotal,
      filter,
      timeRange,
    ]
  );

  return (
    <PortfolioContext.Provider value={ctx}>
      {children}
    </PortfolioContext.Provider>
  );
};

export const usePortfolio = () => {
  const ctx = useContext(PortfolioContext);
  if (!ctx)
    throw new Error("usePortfolio must be used within PortfolioProvider");
  return ctx;
};