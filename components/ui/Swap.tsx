import React from "react";
import { ArrowsClockwise } from "phosphor-react";
import CardButton from "./CardButton";

export default function Swap() {
  const handleSwapClick = () => {
    window.location.href = "ledgerlive://swap";
  };

  return (
    <CardButton
      icon={<ArrowsClockwise size={16} />}
      title="Swap"
      description="Convert crypto to crypto"
      onClick={handleSwapClick}
    />
  );
}