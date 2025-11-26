// components/ui/AdsSection.tsx
import React, { useState, useEffect } from "react";
import { Box, Text } from "@ledgerhq/react-ui";
import Image from "next/image";

const adImages = [
  "/ads/ad1.png",
  "/ads/ad2.png",
  "/ads/ad3.png"
];

export function AdsSection() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % adImages.length);
    }, 4000); // 4s per image
    return () => clearInterval(interval);
  }, []);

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
      <Box
        flex="1"
        position="relative" // required for next/image with fill
        borderRadius={2}
        overflow="hidden"
        mt={2}
        >
        <Image
            src={adImages[current]}
            alt={`Ad ${current + 1}`}
            fill
            style={{ objectFit: "cover", borderRadius: "8px" }}
        />
        </Box>
    </Box>
  );
}