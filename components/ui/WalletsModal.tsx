// components/ui/WalletsModal.tsx
import React, { useState } from "react";
import { Popin } from "@ledgerhq/react-ui";
import { usePortfolio } from "../../context/PortfolioContext";
import WalletsStepper from "../accounts/WalletsStepper";
import AllWalletList from "../accounts/AllAccountList";
import type { WalletEntry } from "../../context/PortfolioContext";

export function WalletsModal({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const { externalWallets, externalBalances, externalTotal, addExternalWallet } = usePortfolio();

  const [showStepper, setShowStepper] = useState(true);

  return (
    <Popin isOpen={isOpen} onClose={onClose} style={{ width: "80vw", height: "80vh" }}>
      <Popin.Header
        onClose={onClose}
        style={{ color: "#fff" }}
      >
        Wallet Management
      </Popin.Header>
      <Popin.Body>
        {showStepper ? (
          <WalletsStepper
            onComplete={(wallets: WalletEntry[]) => {
              wallets.forEach(addExternalWallet);
              setShowStepper(false);
            }}
          />
        ) : (
          <AllWalletList
            externalAddresses={externalWallets.map((w) => w.address)}
            externalBalances={externalBalances}
            externalTotal={externalTotal}
            onManageClick={() => setShowStepper(true)} 
          />
        )}
      </Popin.Body>
      <Popin.Footer />
    </Popin>
  );
}