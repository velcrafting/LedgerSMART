// components/ui/CardButton.tsx
import React from "react";
import { Box, Flex, Text } from "@ledgerhq/react-ui";

interface CardButtonProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  onClick?: () => void;
}

export default function CardButton({
  icon,
  title,
  description,
  onClick,
}: CardButtonProps) {
  return (
    <Box
      as={onClick ? "button" : "div"}
      onClick={onClick}
      bg="neutral.c20"
      borderRadius={2}
      p={4}

      textAlign="left"
      style={{
        all: onClick ? "unset" : undefined,
        display: "block",
        minHeight: "70px",
        width: "100%",
        height: "100%",
        cursor: onClick ? "pointer" : "default",
        backgroundColor: "#111010",
      }}
    >
      <Flex alignItems="center" mb={2}>
        <Box
          display="flex"
          alignItems="center"
          justifyContent="center"
          borderRadius="50%"
          width={32}
          height={32}
          bg="#111010"
          style={{ color: "white" }}
        >
          {icon}
        </Box>
        <Text ml={2} variant="large" style={{ color: "#FFFFFF" }}>
          {title}
        </Text>
      </Flex>
      <Text
        style={{
          color: "#A0A0A0",
          marginLeft: 10,
        }}
      >
        {description}
      </Text>
    </Box>
  );
}