import React from "react";
import { Box, Button, Text, Flex } from "@ledgerhq/react-ui";

const handleLedgerAccountClick = () => {
  window.location.href = "ledgerlive://accounts";
};

export default function StepChooseAccountType({
  onLedgerClick,
  onAddNonLedger,
  onManageCurrent,
}: {
  onLedgerClick: () => void;
  onAddNonLedger: () => void;
  onManageCurrent: () => void;
}) {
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
          Step 1 of 4
        </Text>
      </Flex>

      {/* Title */}
      <Flex justifyContent="center" mb={20}>
        <Text variant="h2" fontWeight="bold" whiteSpace="nowrap">
          Add Account
        </Text>
      </Flex>

      {/* Button Row */}
      <Flex
        justifyContent="center"
        alignItems="center"
        flexWrap="wrap"
        gap={16}
      >
        <Button onClick={onManageCurrent} size="small" variant="shade" mr="2">
          Manage Wallets
        </Button>
        <Button onClick={handleLedgerAccountClick} size="small" variant="shade" mr="2">
          Create Ledger Account
        </Button>
        <Button onClick={onAddNonLedger} size="small" variant="shade">
          Add Non-Ledger Account
        </Button>
      </Flex>
    </Box>
  );
}