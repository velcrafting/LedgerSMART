# Ledger Smart 🧠🔒

**Ledger Smart** (Strategic, Monitoring, And Real-Time tracking) is a Next.js + Ledger Live Discover App that enables users to **view both Ledger-secured and external watch-only wallets** in one unified dashboard.

This app is designed for use **inside Ledger Live's Discover tab**, leveraging Ledger’s Wallet API and UI toolkit to deliver seamless integration.

---

## 🚀 Features

- ✅ Connects directly to Ledger Live to display hardware wallet accounts
- 🔍 Adds support for read-only Ethereum, Solana, and Bitcoin (xPub) addresses
- 📊 Calculates portfolio breakdown between secured vs. external wallets
- 🔐 Emphasizes the value of cold storage with hot wallet visibility
- 🎨 Matches Ledger Live’s native UI with `@ledgerhq/react-ui`

---

## 📁 Project Structure

- `pages/` — Next.js routes (`_app.tsx` for providers, `index.tsx` for the dashboard)
- `components/` — UI broken into accounts, assets, portfolio, ui sections, and helpers
- `context/` — shared React state for the portfolio view
- `hooks/` — data-fetching and formatting hooks (Ledger + external accounts)
- `integrations/` — chain-specific fetchers for BTC/ETH/SOL balances and txs
- `utils/` — shared helpers (API wrapper, formatting, conversions)
- `styles/` — Tailwind globals and overrides
- `public/` — static assets (ads, SVGs, placeholders for fonts/icons)

See `tree.txt` for the full, up-to-date repository map.

--

## 🧪 Getting Started

### 1. Clone the repo
```bash
git clone https://github.com/yourname/ledger-smart.git
cd ledger-smart
```

### 2. Install dependencies
```bash
npm install
```
### 3. Run local dev server
``` bash
npm run dev
```

### 4. Enable Developer Mode in Ledger Live
	1.	Open Ledger Live (Desktop)
	2.	Go to Settings → About
	3.	Click the version number 10 times to unlock Developer tab
	4.	Go to Settings → Developer
	5.	Click Add a local app and select manifest.json in your project root
	6.	Open the app in Discover tab inside Ledger Live

🔧 Tech Stack
	•	Next.js (Pages Router)
	•	React
	•	Tailwind CSS
	•	@ledgerhq/react-ui
	•	@ledgerhq/wallet-api-client-react
	•	ethers.js
	•	@solana/web3.js

📦 TODO / Upcoming Features
	•	AddExternalForm.tsx – let users input ETH/SOL/xPub addresses
	•	ExternalAccountList.tsx – render added watch-only wallets
	•	PortfolioSummary.tsx – show secured vs unsecured % and total
	•	Ethereum/Solana integrations (via Etherscan + Solana RPC)
	•	TransactionHistory.tsx – recent txs per address
	•	Optional chart (Ledger vs external balances)
	•	Persist external addresses via localStorage or in memory
	•	Visual distinction between secured and watch-only wallets

⸻

🧠 Vision

Ledger Smart bridges the gap between cold storage and active awareness. It allows Ledger Live to serve as a true portfolio tracker for all users—not just hardware wallet holders—while creating a seamless path to educate, prompt, and upsell Ledger’s value for self-custody.

⸻

✨ Credits

Built during Ledger hackathon 2025 by Steven Pajewski (Developer) with teammate Benton Bajorek (sounding board, and presentation support), leveraging the excellent open source tools and information provided by Ledger.