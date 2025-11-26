// integrations/ethereum.ts
import { formatEther } from "ethers";

const API_KEY = process.env.NEXT_PUBLIC_ETHERSCAN_API_KEY!;
const ETHERSCAN_BASE = "https://api.etherscan.io/api";

export async function fetchBalance(address: string): Promise<string> {
  console.log(`[ETH] Fetching balance for ${address}`);
  const res = await fetch(
    `${ETHERSCAN_BASE}?module=account&action=balance&address=${address}&tag=latest&apikey=${API_KEY}`
  );
  const json = await res.json();

  if (json.status !== "1" || !json.result) {
    console.error("Failed to fetch ETH balance:", json);
    return "0";
  }

  try {
    return formatEther(BigInt(json.result));
  } catch (err) {
    console.error("Error parsing ETH balance:", err);
    return "0";
  }
}

export async function fetchTxs(
  address: string
): Promise<{ hash: string; value: string; timeStamp: number }[]> {
  const res = await fetch(
    `${ETHERSCAN_BASE}?module=account&action=txlist&address=${address}&startblock=0&endblock=99999999&sort=desc&apikey=${API_KEY}`
  );
  const json = await res.json();

  if (json.status !== "1" || !Array.isArray(json.result)) {
    console.error("Failed to fetch ETH transactions:", json);
    return [];
  }

  return json.result.slice(0, 20).map((tx: any) => {
    let value = "0";
    try {
      value = tx.value ? formatEther(BigInt(tx.value)) : "0";
    } catch {
      value = "0";
    }

    return {
      hash: tx.hash,
      value,
      timeStamp: Number(tx.timeStamp),
    };
  });
}