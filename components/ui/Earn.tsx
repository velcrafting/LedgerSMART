import React from "react";
import { Percent } from "phosphor-react";
import CardButton from "./CardButton";

export default function Earn() {
  const handleEarnClick = () => {
    window.location.href = "ledgerlive://earn";
  };

  return (
    <CardButton
      icon={<Percent size={16} />}
      title="Earn"
      description="Get rewards on your crypto"
      onClick={handleEarnClick}
    />
  );
}