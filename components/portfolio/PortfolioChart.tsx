import React, { useEffect, useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { Text } from "@ledgerhq/react-ui";
import { format } from "date-fns";
import { usePortfolio } from "../../context/PortfolioContext";

interface ChartPoint {
  date: string;
  [key: string]: number | string;
}

export function PortfolioChart() {
  const {
    ledgerAccounts,
    ledgerUSDValues,
    externalWallets,
    externalBalances,
    externalTotal,
    filter,
    timeRange,
  } = usePortfolio();

  const ledgerTotal = ledgerAccounts.reduce((sum, a) => {
    const usd = ledgerUSDValues[a.address] || 0;
    return sum + usd;
  }, 0);

  const [data, setData] = useState<ChartPoint[]>([]);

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
      return d.toISOString();
    };

    const genValue = (base: number, i: number) => {
      const variation = Math.sin((i / points) * 2 * Math.PI);
      const noise = (Math.random() - 0.5) * 0.1;
      return parseFloat((base * (1 + variation * 0.2 + noise)).toFixed(2));
    };

    const generated: ChartPoint[] = Array.from({ length: points }, (_, i) => {
      const point: ChartPoint = { date: getDate(i) };

      if (filter === "ledger") {
        point["Ledger"] = genValue(ledgerTotal || 100, i);
      }

      if (filter === "external") {
        point["External"] = genValue(externalTotal || 75, i);
      }

      if (filter === "full_consolidated") {
        point["Ledger"] = genValue(ledgerTotal || 100, i);
        point["External"] = genValue(externalTotal || 75, i);
      }

      if (filter === "full_expanded") {
        point["ledgerValue"] = genValue(ledgerTotal || 100, i);
        
        externalWallets.forEach(({ address, nickname }) => {
          const label = nickname || address;
          const bal = parseFloat(externalBalances[address] || "0");
          point[label] = genValue(bal, i);
        });
      }

      return point;
    });

    setData(generated);
  }, [ledgerTotal, externalTotal, externalWallets, externalBalances, ledgerUSDValues, filter, timeRange]);

  if (data.length === 0) {
    return <Text color="neutral.c60">No data to display.</Text>;
  }

  // Load color mappings by address
  const rawColors = localStorage.getItem("externalColors");
  const externalColors: Record<string, string> = rawColors ? JSON.parse(rawColors) : {};

  const getColor = (key: string): string => {
    if (key === "Ledger") return "#8257E5";
    if (key === "External") return "#61dafb";

    const wallet = externalWallets.find(
      (w) => w.nickname === key || w.address === key
    );

    if (wallet) {
      return externalColors[wallet.address] || "#8884d8";
    }

    return "#8884d8"; // fallback
  };

  const generateTicks = (data: ChartPoint[]) => {
    const allValues = data.flatMap((d) =>
      Object.values(d).filter((v) => typeof v === "number") as number[]
    );
    const max = Math.max(...allValues);
    const roundedMax = Math.ceil((max + 20) / 25) * 25;
    return Array.from({ length: roundedMax / 25 + 1 }, (_, i) => i * 25);
  };

  const dataKeys = Object.keys(data[0]).filter((k) => k !== "date");

  return (
    <ResponsiveContainer width="100%" height={500}>
      <LineChart
        data={data}
        margin={{ top: 10, right: 30, left: 45, bottom: 60 }} // Add more bottom margin
      >
        <XAxis
          dataKey="date"
          tickFormatter={(value) =>
            timeRange === "1D"
              ? format(new Date(value), "HH:mm")
              : format(new Date(value), "MMM dd")
          }
          interval={0}
          tick={{ dy: 10 }}
        />
        <YAxis
          width={70}
          tick={{ dx: -10 }}
          tickFormatter={(v: number) => `$${v.toFixed(2)}`}
          domain={[0, (max: number) => Math.ceil(max + 20)]}
          ticks={generateTicks(data)}
        />
        <Tooltip
          formatter={(v: number) => `$${v.toFixed(2)}`}
          labelFormatter={(label: string) =>
            timeRange === "1D"
              ? format(new Date(label), "HH:mm")
              : format(new Date(label), "MMM dd")
          }
          contentStyle={{
            backgroundColor: "#1c1c1e", // Dark grey background
            border: "none",
            borderRadius: 6,
            color: "#ffffff", // Light text
            fontSize: "14px",
            padding: "10px 12px",
          }}
          labelStyle={{
            color: "#999999", // Softer label color
            fontWeight: 500,
            fontSize: "13px",
            marginBottom: 4,
            
          }}
        />
        <Legend
          wrapperStyle={{
            paddingTop: 20,
            marginTop: 80,
          }}
          align="center"
          verticalAlign="bottom"
        />
        {dataKeys.map((key) => (
          <Line
            key={key}
            type="monotone"
            dataKey={key}
            stroke={getColor(key)}
            dot={false}
          />
        ))}
      </LineChart>
    </ResponsiveContainer>
  );
}