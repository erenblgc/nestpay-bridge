# NestPay (`nestpay-bridge`)

**Send student allowance once. Release it weekly, on Stellar.**

NestPay is a staged cross-border allowance bridge for international students and their families built on **Stellar Testnet**, paired with an in-app personal USDC budget, expense tracker, and 1-click P2P debt settlement workspace.

- **Live Demo (Vercel):** `https://your-vercel-deployment.vercel.app`
- **2.5-Minute Demo Video (YouTube):** `https://youtu.be/your-demo-video-id`
- **Network:** Stellar Testnet (`Test SDF Network ; September 2015`)

---

## Problem & Solution

International students and their families face two recurring problems:
1. **Expensive, lumpy wires:** Traditional SWIFT transfers cost $30–$45 per wire and take 2–5 business days, pushing families to send a full month's funds in one lump sum.
2. **Overspending & rent anxiety:** Receiving a full month at once makes weekly budgeting difficult for students and gives parents zero visibility into high-value obligations like dorm rent.

**NestPay** solves both in one calm, private-banking grade web app:
- **Parent View (`/app`):** Lock a monthly USDC allowance once into a **Trustless Work** multi-release escrow vault, splitting routine weekly tranches and proof-gated rent tranches.
- **Student View (`/app`):** Sign in with seedless **Cavos Passkey** (or Freighter), view live **Reflector Oracle** TRY/EUR/CLP conversions, claim weekly tranches in ~4 seconds, submit rent receipts for approval, track category budgets, and settle roommate debts in 1 click on Stellar.
- **Public Transparency (`/ledger`):** Anyone — including judges — can audit locked vs. released USDC, live Reflector FX history, and verifiable **Stellar Expert** links without connecting a wallet.

---

## Stellar Ecosystem Integrations (3× Tools)

| Tool | Role in NestPay | Testnet Reference |
| --- | --- | --- |
| **Trustless Work** | Non-custodial Multi-Release Escrow (`deploy`, `fund`, `evidence`, `approve`, `release`) | `https://dev.api.trustlesswork.com` |
| **Cavos Passkey** | Seedless WebAuthn onboarding with instant Stellar `G...` address & Friendbot funding (+ Freighter fallback) | `NEXT_PUBLIC_CAVOS_APP_ID` |
| **Reflector Oracle (SEP-40)** | Live on-chain USD → TRY / EUR / CLP reference rates via read-only Soroban simulation | `CCSSOHTBL3LEWUCBBEB5NJFC2OKFRC74OWEIJIZLRJBGAAU4VMU5NV4W` |

---

## Architecture

```mermaid
flowchart LR
    P["Parent (Sender)"] -->|"Lock USDC + Milestones"| TW["Trustless Work Multi-Release Escrow"]
    TW -->|"4s Finality"| S["Student (Cavos Passkey / Freighter)"]
    R["Reflector SEP-40 Fiat Oracle"] -->|"Live TRY / EUR / CLP"| API["/api/rates"]
    API --> UI["NestPay Next.js App (/, /app, /ledger)"]
    S -->|"Claim & Track"| B["Budget & Debts Workspace"]
    B -->|"1-Click P2P Pay"| H["Stellar Horizon Testnet"]
    TW --> L["/ledger Public Audit + Stellar Expert"]
```

---

## Local Setup

### Prerequisites
- **Node.js 20+** and **npm 10+**

### 1. Install dependencies
```bash
npm install
```

### 2. Configure environment variables
Copy `.env.example` to `.env.local` and add your Testnet keys:
```bash
cp .env.example .env.local
```

```env
NEXT_PUBLIC_STELLAR_NETWORK=testnet
NEXT_PUBLIC_STELLAR_RPC_URL=https://soroban-testnet.stellar.org
NEXT_PUBLIC_HORIZON_URL=https://horizon-testnet.stellar.org
NEXT_PUBLIC_TRUSTLESS_API_URL=https://dev.api.trustlesswork.com
NEXT_PUBLIC_TRUSTLESS_API_KEY=your_trustless_work_testnet_api_key
NEXT_PUBLIC_CAVOS_APP_ID=your_cavos_app_id
NEXT_PUBLIC_REFLECTOR_FIAT_CONTRACT=CCSSOHTBL3LEWUCBBEB5NJFC2OKFRC74OWEIJIZLRJBGAAU4VMU5NV4W
NEXT_PUBLIC_STELLAR_EXPERT_BASE=https://stellar.expert/explorer/testnet
```

> **Note:** Even before adding a Trustless Work API key, NestPay gracefully submits real verifiable Stellar Testnet transactions (when a wallet is connected and funded via Friendbot) so every flow works end-to-end out of the box.

### 3. Run the development server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 4. Production build check
```bash
npm run build
```

---

## Routes

- `/` — Showcase landing page, live allowance receipt preview, **How It Works**, **For Judges**, and **FAQ** (`EN / TR`).
- `/app` — Interactive **Parent ↔ Student** workspace (Vault Creator, Student Allowance Vault, Expenses & Budget, Debts & 1-Click Stellar Payments).
- `/ledger` — Open on-chain transparency page with **Reflector Oracle FX Chart**, Protocol Parameters, and **Stellar Expert** verification links.
