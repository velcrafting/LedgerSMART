import React, { useState } from "react";
import { Box, Button, Input, Text, Flex } from "@ledgerhq/react-ui";
import { detectNetwork } from "../utils/detectNetwork";
import type { WalletEntry } from "./WalletsStepper";

export default function StepAddNonLedgerWallet({
  wallets,
  addWallet,
  removeWallet,
  onNext,
  onBack,
}: {
  wallets: WalletEntry[];
  addWallet: (wallet: WalletEntry) => void;
  removeWallet: (address: string) => void;
  onNext: () => void;
  onBack: () => void;
}) {
  const [value, setValue] = useState("");
  const [error, setError] = useState("");

  const handleAdd = () => {
    const trimmed = value.trim();
    setError(""); // Clear error early
  
    // Fail early if empty
    if (!trimmed) {
      setError("Please enter a wallet address.");
      return;
    }
  
    const network = detectNetwork(trimmed);
  
    if (!network) {
      setError("Invalid address. Please enter a valid ETH or SOL address.");
      return;
    }
  
    if (wallets.some((w) => w.address === trimmed)) {
      setError("Address already added.");
      return;
    }
  
    // All good — add wallet
    addWallet({ address: trimmed, network });
    setValue("");
    setError(""); // Clear error after successful add (optional but safe)
  };

  return (
    <Box width="100%">
      {/* Step Label */}
      <Flex justifyContent="center" mb={6}>
        <Text
          variant="paragraph"
          color="neutral.c70"
          fontSize={14}
          fontWeight="small"
        >
          Step 2 of 4
        </Text>
      </Flex>

      {/* Title */}
      <Flex justifyContent="center" mb={10}>
        <Text variant="h2" fontWeight="bold" whiteSpace="nowrap">
          Add Non-Ledger Wallet
        </Text>
      </Flex>

      {/* Input Form */}
      <Flex justifyContent="center" flexDirection="column" alignItems="center">
        <Box
          as="form"
          onSubmit={(e: React.FormEvent<HTMLFormElement>) => {
            e.preventDefault();
            handleAdd();
          }}
          width="100%"
          maxWidth="500px"
        >
          <Input
            placeholder="Enter ETH or SOL address"
            value={value}
            onChange={(nextVal: string) => {
              setValue(nextVal);
              if (error) setError("");
            }}
          />
          {error && (
            <Text color="error.c100" mt={2}>
              {error}
            </Text>
          )}
          <Box mt={3}>
            <Button onClick={handleAdd} fullWidth>
              Add Wallet
            </Button>
          </Box>
        </Box>
      </Flex>

      {/* Wallets List */}
      {wallets.length > 0 && (
        <Box mt={5} maxWidth="600px" mx="auto">
          <Text mb={3} fontWeight="bold">
            Wallets Added:
          </Text>
          {wallets.map((w) => (
            <Flex
              key={w.address}
              justifyContent="space-between"
              alignItems="center"
              mb={3}
              p={3}
              border="1px solid"
              borderColor="neutral.c40"
              borderRadius={4}
            >
              <Text fontWeight="medium" style={{ wordBreak: "break-all" }}>
                {w.address}
              </Text>
              <Flex alignItems="center" gap={2}>
                <Box
                  px={2}
                  py={1}
                  borderRadius="xl"
                  bg={w.network === "ETH" ? "primary.c60" : "warning.c60"}
                  color="neutral.c00"
                  fontSize="12px"
                  fontWeight="medium"
                  mr="4"
                >
                  {w.network}
                </Box>
                <Button
                  onClick={() => removeWallet(w.address)} // ✅ uses prop now
                  size="small"
                  variant="shade"
                  color="error.c100"
                  style={{
                    fontSize: "16px",
                    padding: "0 10px",
                    lineHeight: "1",
                  }}
                >
                  ×
                </Button>
              </Flex>
            </Flex>
          ))}
        </Box>
      )}

      {/* Back/Next Buttons */}
      <Flex justifyContent="center" mt={10} gap={3}>
        <Button variant="shade" onClick={onBack} mr="2">
          Back
        </Button>
        <Button onClick={onNext} disabled={wallets.length === 0}>
          Next
        </Button>
      </Flex>
    </Box>
  );
}