import React, { useState, useEffect, useCallback, ChangeEvent } from "react";
import { Box, Flex, Text, Button } from "@ledgerhq/react-ui";
import type { WalletEntry } from "../../context/PortfolioContext";
import ConfirmDialog from "../ui/ConfirmDialog";

type Props = {
  wallets: WalletEntry[];
  balances: Record<string, string>;
  externalTotal: number;
  onRemoveWallet?: (address: string) => void;
};

export function ExternalAccountList({
  wallets,
  balances,
  externalTotal,
  onRemoveWallet,
}: Props) {
  const [colors, setColors] = useState<Record<string, string>>({});
  const [confirmAddress, setConfirmAddress] = useState<string | null>(null);

  useEffect(() => {
    const raw = localStorage.getItem("externalColors");
    if (raw) {
      try {
        setColors(JSON.parse(raw));
      } catch {}
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("externalColors", JSON.stringify(colors));
  }, [colors]);

  const updateColor = useCallback((addr: string, val: string) => {
    setColors((prev) => ({ ...prev, [addr]: val }));
  }, []);

  return (
    <Box>
      {/* Header Row */}
      <Flex
        px={3}
        py={2}
        mb={1}
        color="neutral.c00"
        alignItems="center"
        borderBottom="1px solid"
        borderColor="neutral.c40"
      >
        <Box width="38%">
          <Text fontWeight="bold" textAlign="left">
            External Wallets
          </Text>
        </Box>
        <Box width="20%">
          <Flex justifyContent="center">
            <Text fontWeight="bold">Network</Text>
          </Flex>
        </Box>
        <Box width="15%">
          <Flex justifyContent="center">
            <Text fontWeight="bold">% of Portfolio</Text>
          </Flex>
        </Box>
        <Box width="10%">
          <Flex justifyContent="center">
            <Text fontWeight="bold">Color</Text>
          </Flex>
        </Box>
        <Box width="10%">
          <Flex justifyContent="center">
            <Text fontWeight="bold">Stop Tracking</Text>
          </Flex>
        </Box>
      </Flex>

      {/* Wallet Entries */}
      {wallets.map((w) => {
        const bal = parseFloat(balances[w.address] || "0");
        const pct = externalTotal > 0 ? ((bal / externalTotal) * 100).toFixed(2) : "0.00";
        const col = colors[w.address] ?? "#FFFFFF";

        return (
          <Box
            key={w.address}
            borderWidth={1}
            borderColor="neutral.c30"
            borderRadius={2}
            p={3}
            mb={3}
          >
            <Flex alignItems="center">
              {/* Wallet info */}
              <Box width="38%" textAlign="left">
                <Box mb={1}>
                  <Text fontWeight="bold">{w.nickname || "Unnamed Wallet"}</Text>
                </Box>
                <Text color="neutral.c70" style={{ wordBreak: "break-word" }}>
                  {w.address}
                </Text>
              </Box>

              {/* Network */}
              <Box width="20%">
                <Flex alignItems="center" justifyContent="center">
                  <Text
                    px={2}
                    py={1}
                    borderRadius="lg"
                    fontSize="12px"
                    fontWeight="medium"
                    lineHeight="1"
                    bg={w.network === "ETH" ? "primary.c60" : "warning.c60"}
                    color="neutral.c00"
                  >
                    {w.network}
                  </Text>
                </Flex>
              </Box>

              {/* Portfolio percentage */}
              <Box width="15%">
                <Flex alignItems="center" justifyContent="center">
                  <Text fontSize="13px">{pct}%</Text>
                </Flex>
              </Box>

              {/* Color picker */}
              <Box width="10%">
                <Flex alignItems="center" justifyContent="center">
                  <Box
                    width={4}
                    height={4}
                    borderRadius={1}
                    bg={col}
                    borderWidth={1}
                    borderColor="neutral.c40"
                    mr={2}
                    style={{ cursor: "pointer" }}
                  />
                  <input
                    type="color"
                    value={col}
                    onChange={(e: ChangeEvent<HTMLInputElement>) =>
                      updateColor(w.address, e.currentTarget.value)
                    }
                    style={{
                      border: "none",
                      padding: 0,
                      width: 24,
                      height: 24,
                      background: "none",
                      cursor: "pointer",
                    }}
                  />
                </Flex>
              </Box>

              {/* Stop Tracking Button */}
              <Box width="10%">
                <Flex alignItems="center" justifyContent="center">
                  <Button
                    size="small"
                    variant="shade"
                    color="error.c100"
                    style={{
                      fontSize: "16px",
                      padding: "0 10px",
                      lineHeight: "1",
                    }}
                    onClick={() => setConfirmAddress(w.address)}
                  >
                    ×
                  </Button>
                </Flex>
              </Box>
            </Flex>
          </Box>
        );
      })}

      {/* Confirmation Modal */}
      {confirmAddress && (
        <ConfirmDialog
          message="Are you sure you want to stop tracking this wallet?"
          onCancel={() => setConfirmAddress(null)}
          onConfirm={() => {
            onRemoveWallet?.(confirmAddress);
            setConfirmAddress(null);
          }}
        />
      )}
    </Box>
  );
}