// utils/fetchPrices.ts
export async function fetchTokenPrices(): Promise<{ eth: number; sol: number }> {
    try {
      const res = await fetch(
        `https://api.coingecko.com/api/v3/simple/price?ids=ethereum,solana&vs_currencies=usd`
      );
      const json = await res.json();
      return {
        eth: json.ethereum.usd,
        sol: json.solana.usd,
      };
    } catch (e) {
      console.error("❌ Failed to fetch token prices", e);
      return { eth: 0, sol: 0 };
    }
  }