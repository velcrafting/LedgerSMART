// components/accounts/WalletsStepper.tsx
import React, { useState } from "react";
import { Box } from "@ledgerhq/react-ui";
import StepChooseAccountType from "./StepChooseAccountType";
import StepAddNonLedgerWallet from "./StepAddNonLedgerWallet";
import StepAddNickname from "./StepAddNickname";
import StepConfirmWallets from "./StepConfirmWallets";

export type WalletEntry = {
  address: string;
  network: "ETH" | "SOL";
  nickname?: string;
};

export default function WalletsStepper({
  onComplete,
}: {
  onComplete: (wallets: WalletEntry[]) => void;
}) {
  const [step, setStep] = useState(1);
  const [wallets, setWallets] = useState<WalletEntry[]>([]);

  const next = () => setStep((s) => s + 1);
  const back = () => setStep((s) => Math.max(s - 1, 1));

  const addWallet = (wallet: WalletEntry) => {
    setWallets((prev) => [...prev, wallet]);
  };

  const removeWallet = (address: string) => {
    setWallets((prev) => prev.filter((w) => w.address !== address));
  };

  const updateNickname = (address: string, nickname: string) => {
    setWallets((prev) =>
      prev.map((w) => (w.address === address ? { ...w, nickname } : w))
    );
  };

  return (
    <Box p={4}>
      <Box
        mx="auto"
        maxWidth="600px"
        display="flex"
        flexDirection="column"
        alignItems="center"
        textAlign="center"
        width="100%"
      >
        {step === 1 && (
          <StepChooseAccountType
            onAddNonLedger={() => setStep(2)}
            onManageCurrent={() => onComplete(wallets)}
            onLedgerClick={() => {
              window.open("ledgerlive://accounts", "_blank");
            }}
          />
        )}
        {step === 2 && (
          <StepAddNonLedgerWallet
            wallets={wallets}
            addWallet={addWallet}
            removeWallet={removeWallet}
            onNext={next}
            onBack={back}
          />
        )}
        {step === 3 && (
          <StepAddNickname
            wallets={wallets}
            onNext={next}
            onBack={back}
            updateNickname={updateNickname}
          />
        )}
        {step === 4 && (
          <StepConfirmWallets
            wallets={wallets}
            onConfirm={() => onComplete(wallets)}
            onBack={back}
            onRemove={removeWallet}
          />
        )}
      </Box>
    </Box>
  );
}