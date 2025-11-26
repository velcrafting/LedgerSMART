import React from "react";
import { CurrencyDollarSimple } from "phosphor-react";
import CardButton from "./CardButton";

export default function BuySell() {
  const handleBuySellClick = () => {
    window.location.href = "ledgerlive://buy";
  };

  return (
    <CardButton
      icon={<CurrencyDollarSimple size={16} />}
      title="Buy / Sell"
      description="Buy and sell with our trusted providers"
      onClick={handleBuySellClick}
    />
  );
}