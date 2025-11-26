// hooks/useWalletChartData.ts
import { useEffect, useState } from "react";
import { formatISO } from "date-fns";

export interface WalletChartPoint {
  date: string;
  value: number;
}

export function useWalletChartData(baseValue: number, timeRange: string): WalletChartPoint[] {
  const [data, setData] = useState<WalletChartPoint[]>([]);

  useEffect(() => {
    const now = new Date();
    const points = 7;

    const getDate = (i: number) => {
      const d = new Date(now);
      if (timeRange === "1D") {
        d.setHours(d.getHours() - (points - 1 - i));
      } else {
        d.setDate(d.getDate() - (points - 1 - i));
      }
      return formatISO(d);
    };

    const genValue = (base: number, i: number) => {
      const variation = Math.sin((i / points) * 2 * Math.PI);
      const noise = (Math.random() - 0.5) * 0.1;
      return parseFloat((base * (1 + variation * 0.2 + noise)).toFixed(2));
    };

    const generated = Array.from({ length: points }, (_, i) => ({
      date: getDate(i),
      value: genValue(baseValue, i),
    }));

    setData(generated);
  }, [baseValue, timeRange]);

  return data;
}