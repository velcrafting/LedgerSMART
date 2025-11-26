// components/ui/TCSection.tsx
import React from "react";
import { Box, Text, Flex, Tooltip } from "@ledgerhq/react-ui";
import { format } from "date-fns";

const mockTxs = [
  {
    id: "tx1",
    description: "Received 0.45 ETH",
    timestamp: Date.now() - 1000 * 60 * 60 * 3, // 3 hours ago
    type: "receive",
  },
  {
    id: "tx2",
    description: "Sent 0.2 ETH to 0x...4B3F",
    timestamp: Date.now() - 1000 * 60 * 60 * 24, // 1 day ago
    type: "send",
  },
  {
    id: "tx3",
    description: "Sent 1.2 ETH to 0x...C21E",
    timestamp: Date.now() - 1000 * 60 * 60 * 48, // 2 days ago
    type: "send_new_address", // flagged
  },
];
  
export function TCSection() {
  return (
    <Box
      bg="background.main"
      borderRadius={3}
      p={5}
      width="100%"
      height="100%"
      display="flex"
      flexDirection="column"
      justifyContent="space-between"
    >
      {/* Title */}
      <Text fontSize="14px" fontWeight="bold" mb={3}>
        Recent Transactions Checked
      </Text>

      {/* Transactions */}
      <Box flex="1">
        {mockTxs.map((tx) => (
          <Flex key={tx.id} alignItems="start" mb={2}>
            <Box mr={2} mt="2px">
              {tx.type === "send_new_address" ? (
                <Tooltip content="Sent to new address">
                  <Text fontSize="16px" color="warning.c100">
                    ⚠️
                  </Text>
                </Tooltip>
              ) : (
                <Text fontSize="16px" color="success.c100">
                  ✅
                </Text>
              )}
            </Box>

            <Box>
              <Text fontSize="13px" fontWeight="medium" color="neutral.c100">
                {tx.description}
              </Text>
              <Text fontSize="12px" color="neutral.c70">
                {format(new Date(tx.timestamp), "PPP p")}
              </Text>
            </Box>
          </Flex>
        ))}
      </Box>

      {/* Footer */}
      <Text fontSize="13px" color="success.c70" mt={2}>
        1 Suspect Transaction found.
      </Text>
    </Box>
  );
}