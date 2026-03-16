# 🔥 AuraForge

**Commission & Subscribe to Digital Creators — Powered by Stellar**

AuraForge is a decentralized platform connecting fans with 3D artists and illustrators through blockchain-powered commissions and subscriptions. Built with the [Scaffold Stellar](https://scaffoldstellar.org) toolkit.

![Stellar](https://img.shields.io/badge/Stellar-Soroban-blue?style=flat-square&logo=stellar)
![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?style=flat-square&logo=typescript)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=flat-square&logo=vite)

---

## ✨ Features

- **🎨 Creator Discovery** — Browse and search 3D artists, illustrators, and concept artists
- **📝 Commission System** — Request custom artwork with milestone-based delivery
- **💎 Subscription Tiers** — Subscribe to creators for exclusive content and perks
- **🔒 Escrow Protection** — Smart contract escrow holds funds until work is approved
- **👛 Wallet Integration** — Connect via Freighter wallet for Stellar transactions
- **📊 Creator Dashboard** — Track earnings, commissions, and subscriber analytics

## 🏗️ Architecture

```
AuraForge-Web/
├── contracts/              # Soroban smart contracts (Rust → WASM)
│   ├── commission/         # Commission lifecycle management
│   ├── subscription/       # Recurring subscription handling
│   └── escrow/             # Secure fund escrow
├── packages/               # Auto-generated TypeScript contract clients
├── src/
│   ├── components/         # Reusable UI components
│   │   ├── Navbar.tsx      # Navigation with wallet connect
│   │   ├── Footer.tsx      # Site footer
│   │   ├── Hero.tsx        # Landing hero section
│   │   ├── CreatorCard.tsx  # Creator preview card
│   │   ├── ArtworkCard.tsx  # Artwork display card
│   │   ├── CommissionForm.tsx  # Commission request form
│   │   ├── SubscriptionTier.tsx # Subscription tier card
│   │   └── WalletConnect.tsx   # Stellar wallet integration
│   ├── contracts/          # Contract interaction layer
│   │   └── index.ts        # Commission & Subscription clients
│   ├── data/
│   │   └── mockData.ts     # Scaffold mock data
│   ├── pages/
│   │   ├── Home.tsx        # Landing page
│   │   ├── Explore.tsx     # Browse creators & artworks
│   │   ├── CreatorProfile.tsx # Creator portfolio + tiers
│   │   ├── Commission.tsx  # New commission request
│   │   ├── Subscriptions.tsx # Manage subscriptions
│   │   └── Dashboard.tsx   # Creator dashboard
│   ├── App.tsx             # Router setup
│   ├── main.tsx            # Entry point
│   └── index.css           # Design system
├── environments.toml       # Scaffold Stellar env config
├── .env                    # Local environment variables
├── package.json
├── vite.config.ts
└── tsconfig.json
```

## 🚀 Quick Start

### Prerequisites

- [Node.js](https://nodejs.org/) v18+ & npm
- [Rust & Cargo](https://www.rust-lang.org/tools/install) (for smart contracts)
- [Stellar CLI](https://github.com/stellar/stellar-cli) (for deployment)
- [Docker](https://docs.docker.com/get-started/) (for local Stellar network)

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment

Edit `.env` with your preferred Stellar network settings:

```env
VITE_STELLAR_NETWORK=testnet
VITE_STELLAR_RPC_URL=https://soroban-testnet.stellar.org
```

### 3. Start Development Server

```bash
npm run dev
```

Visit [http://localhost:5173](http://localhost:5173)

### 4. Build for Production

```bash
npm run build
npm run preview
```

## 🔗 Smart Contract Deployment

Once Rust and the Stellar CLI are installed:

```bash
# Install the Scaffold Stellar CLI plugin
cargo install --locked stellar-scaffold-cli

# Build all contracts
stellar scaffold build

# Publish a contract to the registry
stellar registry publish --wasm contracts/commission/target/wasm32-unknown-unknown/release/commission.wasm --wasm-name auraforge-commission

# Deploy a contract instance
stellar registry deploy \
  --contract-name auraforge-commission-v1 \
  --wasm-name auraforge-commission

# Install locally for CLI access
stellar registry install auraforge-commission-v1
```

Update contract addresses in `.env` after deployment.

## 🎨 Design System

AuraForge uses a premium dark theme built with CSS custom properties:

| Token | Value |
|-------|-------|
| Primary BG | `#06060f` |
| Accent Purple | `#a855f7` |
| Accent Indigo | `#6366f1` |
| Accent Cyan | `#06b6d4` |
| Display Font | Outfit |
| Body Font | Inter |

Features glassmorphism cards, gradient accents, smooth micro-animations, and responsive layouts.

## 🛣️ Roadmap

- [ ] Deploy Soroban smart contracts (Commission, Subscription, Escrow)
- [ ] Integrate Freighter wallet for live transactions
- [ ] Add real artwork uploads (IPFS / Arweave storage)
- [ ] Implement notification system
- [ ] Add creator verification / onboarding flow
- [ ] Build dispute resolution UI
- [ ] Add search and filtering with backend integration
- [ ] Mobile-responsive polish

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 19, TypeScript 5.9, Vite 8 |
| Styling | Vanilla CSS (custom properties, glassmorphism) |
| Routing | React Router v7 |
| Blockchain | Stellar / Soroban |
| Smart Contracts | Rust → WebAssembly |
| Wallet | Freighter |
| Scaffold | Scaffold Stellar CLI |

## 📖 Resources

- [Scaffold Stellar Docs](https://scaffoldstellar.com/docs)
- [Stellar Developer Docs](https://developers.stellar.org)
- [Soroban Smart Contracts](https://soroban.stellar.org)
- [Freighter Wallet](https://www.freighter.app)

## 📄 License

This project is licensed under the [MIT License](LICENSE).

---

<p align="center">
  Built with 💜 on <a href="https://stellar.org">Stellar</a> using <a href="https://scaffoldstellar.org">Scaffold Stellar</a>
</p>
