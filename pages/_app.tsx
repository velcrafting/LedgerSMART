import "@ledgerhq/react-ui/assets/fonts"; // Ledger Live fonts
import "../styles/globals.css";           // Tailwind/global styles
import type { AppProps } from "next/app";
import { StyleProvider } from "@ledgerhq/react-ui";
import { PortfolioProvider } from "../context/PortfolioContext";

function MyApp({ Component, pageProps }: AppProps) {
  return (
    <StyleProvider selectedPalette="dark" fontsPath="assets">
      <PortfolioProvider>
        <Component {...pageProps} />
      </PortfolioProvider>
    </StyleProvider>
  );
}

export default MyApp;