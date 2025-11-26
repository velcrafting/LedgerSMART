import React from "react";
import { Box, Button, Flex, Text } from "@ledgerhq/react-ui";

type Props = {
  message: string;
  onConfirm: () => void;
  onCancel: () => void;
};

export default function ConfirmDialog({ message, onConfirm, onCancel }: Props) {
  return (
    <Box
      position="fixed"
      top={0}
      left={0}
      width="100vw"
      height="100vh"
      bg="rgba(0, 0, 0, 0.75)"
      display="flex"
      alignItems="center"
      justifyContent="center"
      zIndex={1000}
    >
      <Box
        bg="neutral.c20"
        p={6}
        pt={7}
        pb={7}
        borderRadius="2xl"
        maxWidth="400px"
        width="90%"
        boxShadow="lg"
      >
        <Text
          color="neutral.c100"
          fontWeight="medium"
          mb={4}
          textAlign="center"
          fontSize="16px"
        >
          {message}
        </Text>

        <Flex justifyContent="center" gap={4} mt={4}>
          <Button variant="shade" onClick={onCancel}>
            No
          </Button>
          <Button variant="main" color="error.c100" onClick={onConfirm}>
            Yes, Stop Tracking
          </Button>
        </Flex>
      </Box>
    </Box>
  );
}