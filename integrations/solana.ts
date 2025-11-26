// integrations/solana.ts
import Moralis from "moralis";
import { SolNetwork } from "@moralisweb3/common-sol-utils";

const MORALIS_API_KEY = process.env.NEXT_PUBLIC_MORALIS_API_KEY!;
const network = SolNetwork.MAINNET;

let initialized = false;
async function ensureInitialized() {
  if (!initialized) {
    await Moralis.start({ apiKey: MORALIS_API_KEY });
    initialized = true;
  }
}

export async function fetchSolBalance(address: string): Promise<string> {
  console.log(`[SOL] Fetching balance for ${address}`);
  await ensureInitialized();

  try {
    const res = await Moralis.SolApi.account.getBalance({ address, network });
    const lamports = Number(res.raw.lamports || 0);
    return (lamports / 1e9).toFixed(5); // Convert to SOL
  } catch (e) {
    console.error("Failed to fetch SOL balance:", e);
    return "0";
  }
}

export async function fetchSolTokenBalances(address: string): Promise<
  Array<{
    tokenAddress: string;
    amount: string;
    decimals: number;
    name?: string;
    symbol?: string;
  }>
> {
  await ensureInitialized();

  try {
    const res = await Moralis.SolApi.account.getSPL({ address, network });
    return res.raw.map((token: any) => ({
      tokenAddress: token.mint,
      amount: token.amount,
      decimals: Number(token.decimals),
      name: token.name,
      symbol: token.symbol,
    }));
  } catch (e) {
    console.error("Failed to fetch SPL token balances:", e);
    return [];
  }
}

export async function fetchSolTransactions(address: string): Promise<
  Array<{
    signature: string;
    blockTime: number;
    status: string;
    fee?: number;
  }>
> {
  await ensureInitialized();

  try {
    const res = await fetch(
      `https://deep-index.moralis.io/api/v2.2/wallets/${address}/history?chain=solana`,
      {
        headers: {
          "X-API-Key": MORALIS_API_KEY,
        },
      }
    );
    const json = await res.json();

    if (!Array.isArray(json.result)) {
      console.error("Unexpected Solana transaction format:", json);
      return [];
    }

    return json.result.slice(0, 20).map((tx: any) => ({
      signature: tx.transactionHash,
      blockTime: tx.block_timestamp
        ? new Date(tx.block_timestamp).getTime() / 1000
        : 0,
      status: tx.status || "unknown",
      fee: tx.fee || 0,
    }));
  } catch (e) {
    console.error("Failed to fetch Solana transactions:", e);
    return [];
  }
}