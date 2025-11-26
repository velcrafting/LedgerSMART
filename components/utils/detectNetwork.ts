export function detectNetwork(address: string): "ETH" | "SOL" | null {
    if (/^0x[a-fA-F0-9]{40}$/.test(address)) return "ETH";
    if (/^[1-9A-HJ-NP-Za-km-z]{32,44}$/.test(address)) return "SOL";
    return null;
  }