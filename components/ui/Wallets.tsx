import React from "react";
import { Wallet } from "phosphor-react";
import CardButton from "./CardButton";

interface Props {
  onClick: () => void;
}

export default function Wallets({ onClick }: Props) {
  return (
    <CardButton
      icon={<Wallet size={16} />}
      title="Wallets"
      description="Manage your connected wallets"
      onClick={onClick}
    />
  );
}