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

ledger-smart/
├── manifest.json                # Ledger Live app manifest: metadata, permissions, whitelisted domains
├── package.json                 # npm scripts & dependencies
├── tsconfig.json                # TypeScript compiler settings
├── next.config.js               # Next.js custom config (if needed)
├── tailwind.config.js           # Tailwind CSS setup (content paths, theme extensions)
├── postcss.config.js            # PostCSS plugin config (enables Tailwind)
├── public/                      # Static assets  
│   ├── assets/                  # Ledger UI fonts (copied from @ledgerhq/react-ui/assets/fonts)  
│   └── icons/                   # Crypto & UI icons (ETH, SOL, lock, eye, etc.)  
├── pages/                       # Next.js routes  
│   ├── _app.tsx                 # Wraps app in Ledger StyleProvider + global CSS  
│   └── index.tsx                # Dashboard: Ledger + external account lists  
├── components/                  # Reusable UI components (using Ledger UI primitives)  
│   ├── LedgerAccountList.tsx    # Renders the list of user’s Ledger Live accounts  
│   ├── ExternalAccountList.tsx  # Renders the list of added watch‑only addresses  
│   ├── AddExternalForm.tsx      # Form to input a new external address  
│   ├── PortfolioSummary.tsx     # Shows total balances & % secured by Ledger  
│   └── TransactionHistory.tsx   # Displays recent transactions for any account  
├── integrations/                # Blockchain‑specific data logic  
│   ├── ethereum.ts              # Functions to fetch ETH balance & txs (Ethers.js + Etherscan)  
│   ├── solana.ts                # Functions to fetch SOL balance & txs (Solana Web3.js)  
│   └── bitcoin.ts               # (Optional) BTC xPub balance & txs via Blockonomics or similar  
├── hooks/                       # Custom React hooks  
│   ├── useLedgerAccounts.ts     # Wraps `useAccounts()` + formats data  
│   └── useExternalAccounts.ts   # Manages external accounts state + triggers fetch calls  
├── utils/                       # Helpers & API wrappers  
│   ├── format.ts                # Format balances & truncate addresses  
│   ├── conversions.ts           # Unit converters (wei↔ETH, lamports↔SOL)  
│   └── api.ts                   # HTTP fetch wrappers (Etherscan, Solana RPC, etc.)  
├── styles/                      # Tailwind & any component overrides  
│   └── globals.css              # Imports Tailwind base/components/utilities  
└── .eslintrc.json               # ESLint rules & Next.js lint config  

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

Built during Ledger hackathon 2025 by Steven Pajewski, leveraging the excellent open source tools and information provided by Ledger.