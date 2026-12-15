<div align="center">

<img src="public/nestpay-logo.jpg" alt="NestPay Logo" width="120" style="border-radius: 20px;" />

# NestPay

**Send allowance once. Release it weekly, on Stellar.**

*A staged cross-border allowance bridge for international students and their families — paired with a personal USDC budget, expense tracker, and 1-click P2P debt settlement workspace on Stellar Testnet.*

[![Stellar Testnet](https://img.shields.io/badge/Network-Stellar%20Testnet-0F2F21?style=for-the-badge)](https://stellar.expert/explorer/testnet)
[![Next.js 15](https://img.shields.io/badge/Next.js-15.1-111C17?style=for-the-badge&logo=next.js&logoColor=white)](https://nextjs.org/)
[![React 19](https://img.shields.io/badge/React-19-1D4D37?style=for-the-badge&logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS 4](https://img.shields.io/badge/Tailwind%20CSS-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Soroban](https://img.shields.io/badge/Smart%20Contracts-Soroban-B8913E?style=for-the-badge)](https://developers.stellar.org/)
[![Build Your Bridge Hackathon 2026](https://img.shields.io/badge/Hackathon-Build%20Your%20Bridge%202026-0A2218?style=for-the-badge)](#team--makers)

[Demo Video](https://youtu.be/CytKFzSOVUk) · [Live Demo](https://nestpay-bridge.vercel.app) · [GitHub Repository](https://github.com/erenblgc/nestpay-bridge)

</div>

---

## Table of Contents

- [Overview: The Problem & Solution](#overview-the-problem--solution)
- [How It Works](#how-it-works)
- [Product Tour](#product-tour)
- [Demo Video](#demo-video)
- [Key Features](#key-features)
- [Stellar Ecosystem Integrations](#stellar-ecosystem-integrations)
- [Architecture & Tech Stack](#architecture--tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Application Routes](#application-routes)
- [Design System](#design-system)
- [Business Model, Roadmap & FAQ](#business-model-roadmap--faq)
- [Team / Makers](#team--makers)
- [Acknowledgements & License](#acknowledgements--license)

---

## Overview: The Problem & Solution

### The Problem
International students and their families face two persistent financial frictions every month:
1. **Expensive, slow, lumpy wires:** Traditional SWIFT transfers cost **$30–$45 per wire** and take **2–5 business days** to settle, forcing families to send an entire month's living expenses in a single lump sum to avoid repeated bank fees.
2. **Early-month overspending & rent anxiety:** Receiving a full month's allowance all at once makes disciplined weekly budgeting difficult for students, while leaving parents with zero visibility or assurance over high-value obligations like monthly dorm rent.

### The Solution
**NestPay** (`nestpay-bridge`) replaces costly lump-sum wires with a calm, private-banking grade financial bridge on **Stellar Testnet**:
- **Parent View (`/app`):** Lock a monthly USDC allowance once into a non-custodial **Trustless Work** multi-release escrow vault—splitting funds into routine weekly living tranches and proof-gated rent milestones.
- **Student View (`/app`):** Onboard in one click with a seedless **Cavos Passkey** (or **Freighter**), see live **Reflector Oracle** FX conversions (`TRY`, `EUR`, `CLP`, `USD`), claim weekly tranches with **~4-second finality** and **$0.00001** network fees, submit rent receipts for parent approval, manage a personal category budget, and settle roommate debts in 1 click on Stellar.
- **Public Transparency (`/ledger`):** Anyone—families, scholarship foundations, or hackathon judges—can audit locked vs. released USDC totals, live Reflector FX history, and verifiable **Stellar Expert** links with no login required.

Try it live: [https://nestpay-bridge.vercel.app](https://nestpay-bridge.vercel.app) (Stellar Testnet)

---

## How It Works

1. **Lock USDC once with milestones:** Parents deposit a monthly allowance into a non-custodial Trustless Work multi-release escrow—splitting routine weekly tranches and proof-gated rent payments.
2. **Claim in 4 seconds with Passkey:** Students sign in with device biometrics via Cavos Passkey (no 12-word seed phrases), see live TRY/EUR/CLP rates from Reflector, and release unlocked tranches.
3. **Track budget & settle debts in-app:** Every claimed USDC flows directly into the student's personal budget tracker and recurring debt ledger, with 1-click Stellar P2P settlement for roommates or bills.

---

## Product Tour

### Landing Page

<div align="center">
  <img src="docs/screenshots/01-hero.jpg" alt="NestPay Landing Page and Live Allowance Bridge Preview" width="100%" />
</div>

**1. Landing Page & Live Allowance Bridge Preview** — Introduces NestPay's core value proposition alongside an interactive bridge preview showing a $400 lock split into four 100.00 USDC weekly tranches, ~$38/month in estimated SWIFT fee savings, and live Reflector spot conversions (`TRY` / `EUR` / `CLP`).

### Parent & Student Allowance Vaults (`/app`)

<table>
  <tr>
    <td width="50%" valign="top">
      <img src="docs/screenshots/03-parent-create-vault.jpg" alt="Parent View: Create New Allowance Vault and Active Vaults" width="100%" />
      <br />
      <strong>2. Parent View — Vault Creator &amp; Approvals</strong>
      <p>Configure new vaults with quick templates (<em>3 Weekly + 1 Proof Rent</em>) while managing active escrows like <em>Berlin Fall Semester</em> (100 / 650 USDC released), complete with submitted dorm rent receipts (<code>#SWB-2026-8841</code>) and one-click <strong>Approve &amp; Release</strong>.</p>
    </td>
    <td width="50%" valign="top">
      <img src="docs/screenshots/04-student-vault.png" alt="Student View: My Allowance Vault" width="100%" />
      <br />
      <strong>3. Student View — My Allowance Vault</strong>
      <p>Shows live locked (550 USDC), claimable (200 USDC), and claimed (100 USDC) balances with real-time Reflector FX equivalents (1 USDC = ₺51.24). Students claim routine tranches in 3–5 seconds or track proof-required rent approvals.</p>
    </td>
  </tr>
</table>

### Personal Budget & 1-Click Debt Settlement (`/app`)

<table>
  <tr>
    <td width="50%" valign="top">
      <img src="docs/screenshots/05-expenses-budget.png" alt="Student Expenses and Monthly Category Budget" width="100%" />
      <br />
      <strong>4. Expenses &amp; Monthly Budget</strong>
      <p>Compares claimed allowance against spending across six monthly categories (Rent, Groceries &amp; Food, Transport, Books &amp; Study, Savings, Other) with progress bars, a quick expense form, and full expense history.</p>
    </td>
    <td width="50%" valign="top">
      <img src="docs/screenshots/06-debts-payments.png" alt="Student Debts and 1-Click Stellar Payments" width="100%" />
      <br />
      <strong>5. Debts &amp; 1-Click Stellar Payments</strong>
      <p>Tracks recurring bills and roommate IOUs (e.g., <em>Lukas</em> 24 USDC electricity split, <em>FitX</em> 22 USDC, <em>Mina</em> 11.50 USDC) with a <strong>Pay with Stellar</strong> button for instant on-chain settlement to any <code>G...</code> address.</p>
    </td>
  </tr>
</table>

### Public On-Chain Transparency (`/ledger`)

<div align="center">
  <img src="docs/screenshots/07-ledger.jpg" alt="NestPay Public Transparency Ledger and Reflector FX Chart" width="100%" />
</div>

**6. Live Transparency Ledger (`/ledger`)** — Open without connecting a wallet. Displays protocol-wide locked/released USDC KPIs, an interactive **Reflector Oracle FX History** chart (`TRY` / `EUR` / `CLP`), protocol parameters, and a **Vaults & Released Tranches** table linked to **Stellar Expert**.

---

## Demo Video

<div align="center">

[![NestPay End-to-End Demo](https://img.youtube.com/vi/CytKFzSOVUk/maxresdefault.jpg)](https://youtu.be/CytKFzSOVUk)

**[Watch the full walkthrough on YouTube →](https://youtu.be/CytKFzSOVUk)**

Try it yourself: [nestpay-bridge.vercel.app](https://nestpay-bridge.vercel.app)

</div>

Prefer to see it in motion? The demo video walks through the entire cross-border allowance lifecycle end-to-end on Stellar Testnet:
1. **Parent Escrow Creation (`/app`):** Configuring weekly routine tranches and a proof-gated dorm rent milestone, then deploying and locking USDC into a Trustless Work multi-release escrow vault.
2. **Student Passkey Claim (`/app`):** Authenticating with seedless Cavos Passkey, checking live Reflector Oracle TRY/EUR/CLP conversions, claiming unlocked weekly tranches in ~4 seconds, and submitting rent receipt evidence.
3. **Budget & 1-Click Debt Settlement (`/app`):** Tracking claimed allowance across six monthly spending categories and settling roommate utility splits directly on Stellar Horizon.
4. **Public On-Chain Audit (`/ledger`):** Verifying locked vs. released USDC liquidity, live Reflector SEP-40 FX history, protocol parameters, and Stellar Expert transaction links without connecting a wallet.

---

## Key Features

### Parent (Sender) Workspace
- **Multi-Release Escrow Vaults:** Lock a full month's USDC allowance in a single deployment with customizable tranche schedules.
- **Quick Templates:** One-click presets for **4 Weekly Routine** tranches or **3 Weekly + 1 Proof Rent** milestones, with full support for adding, editing, or removing individual milestones.
- **Proof-Gated Approvals:** Review student-submitted receipt notes (such as dorm rent confirmation numbers) and release funds via **Approve & Release**.
- **On-Chain Audit Links:** Direct links to inspect contract IDs, deployment transactions, and released tranche hashes on Stellar Expert.

### Student (Recipient) Workspace
- **My Allowance Vault:** Track Total Locked, Claimable Now, and Total Claimed USDC with instant local-currency equivalents. Claim routine weekly tranches in 3–5 seconds or submit receipt evidence for proof-gated milestones.
- **Expenses & Budget:** Compare claimed allowance against spending across **6 monthly categories** (`Rent`, `Groceries & Food`, `Transport`, `Books & Study`, `Savings`, `Other`), record new expenses with optional notes, and manage expense history persisted in `localStorage`.
- **Debts & 1-Click Stellar Payments:** Record recurring monthly bills or roommate IOUs, attach optional Stellar `G...` addresses, mark obligations as settled, or trigger real **1-click Stellar Testnet P2P payments** (automatically using Testnet USDC when both accounts hold a USDC trustline, or falling back cleanly to Testnet XLM).

### Public Transparency Ledger (`/ledger`)
- **Zero-Login Auditability:** Open dashboard displaying total locked USDC, total released USDC, active vault count, and Stellar network finality metrics.
- **Live Reflector Oracle FX Chart:** Interactive Recharts line graph for `1 USDC → TRY`, `1 USDC → EUR`, and `1 USDC → CLP` reference rates.
- **Verifiable Tranche Table:** Full breakdown of every vault and milestone status (`Released`, `Locked`, `Pending Approval`) linked to Stellar Expert.

### Platform Capabilities
- **Bilingual UI (`EN` / `TR`):** Full English and Turkish localization toggle persisted across sessions.
- **Multi-Currency Display (`TRY`, `EUR`, `CLP`, `USD`):** Switch display currency globally across vaults, budgets, debts, and receipts.
- **One-Click Friendbot Funding:** Automatically funds newly created Cavos Passkey wallets with 10,000 Testnet XLM and provides a manual Friendbot button in the wallet dropdown.
- **Graceful Fallbacks:** Works smoothly end-to-end even without a live Trustless Work API key or when an RPC call times out, falling back to verifiable Stellar Horizon audit transactions and cached spot/reference FX rates.

---

## Stellar Ecosystem Integrations

| Tool | Role in NestPay | Testnet Reference |
| --- | --- | --- |
| **Trustless Work** | Non-custodial Multi-Release Escrow (`deploy`, `fund`, `evidence`, `approve`, `release`) | `https://dev.api.trustlesswork.com` |
| **Cavos Passkey (+ Freighter)** | Seedless WebAuthn onboarding with instant Stellar `G...` address & Friendbot funding, plus Freighter browser extension support | `NEXT_PUBLIC_CAVOS_APP_ID` |
| **Reflector Oracle (SEP-40)** | Live on-chain USD → `TRY` / `EUR` / `CLP` reference rates via read-only Soroban contract simulation | `CCSSOHTBL3LEWUCBBEB5NJFC2OKFRC74OWEIJIZLRJBGAAU4VMU5NV4W` |

### Integration Details
- **Trustless Work (`src/lib/trustless.ts`):** Implements the full build–sign–submit XDR lifecycle against the Trustless Work Multi-Release API (`/deployer/multi-release`, `/escrow/multi-release/fund-escrow`, `/escrow/multi-release/change-milestone-status`, `/escrow/multi-release/approve-milestone`, `/escrow/multi-release/release-milestone-funds`, and `/helper/send-transaction`). When `NEXT_PUBLIC_TRUSTLESS_API_KEY` is not configured, it falls back cleanly to submitting real verifiable Stellar Horizon Testnet transactions with structured `NP:*` memos (`NP:DEPLOY:...`, `NP:PROOF:...`, `NP:APPROVE:...`, `NP:RELEASE:...`).
- **Cavos Passkey & Freighter (`src/hooks/useWallet.tsx`):** Uses WebAuthn (`navigator.credentials.create`) to provide seedless biometric onboarding, lazily loads `@stellar/stellar-sdk` to provision a Stellar `G...` keypair, automatically funds it via Stellar Friendbot (`https://friendbot.stellar.org`), and persists the session in `localStorage`. Also detects and connects `window.freighterApi` for users who prefer the Freighter browser extension.
- **Reflector SEP-40 Oracle (`src/lib/reflector.ts` & `src/app/api/rates/route.ts`):** Queries the Reflector Fiat Oracle contract on Stellar Testnet via read-only Soroban `rpc.Server.simulateTransaction` (`decimals` and `lastprice` for `Other(EUR)`, `Other(TRY)`, `Other(CLP)`) with a 2-second timeout, racing alongside a live spot FX feed (`open.er-api.com`) and deterministic fallback rates. Results are cached in memory for 5 minutes and served via Next.js `/api/rates` with `revalidate = 60` and `s-maxage=60, stale-while-revalidate=120`.

---

## Architecture & Tech Stack

### Escrow & Payment Lifecycle

```mermaid
sequenceDiagram
    actor Parent as "Parent (Sender)"
    participant App as "NestPay App"
    participant TW as "Trustless Work Escrow"
    participant Horizon as "Stellar Testnet / Horizon"
    actor Student as "Student (Passkey / Freighter)"

    Parent->>App: Configure vault & tranche schedule
    App->>TW: POST /deployer/multi-release (build unsigned XDR)
    TW-->>App: Unsigned XDR + Contract ID
    Parent->>App: Sign XDR (Passkey or Freighter)
    App->>TW: POST /helper/send-transaction (deploy)
    App->>TW: POST /escrow/multi-release/fund-escrow (fund)
    TW->>Horizon: Lock USDC in Soroban escrow contract

    alt Routine Weekly Tranche
        Student->>App: Click "Claim Tranche (3-5s)"
        App->>TW: POST /escrow/multi-release/release-milestone-funds
        TW->>Horizon: Release tranche to Student G... address
        Horizon-->>Student: USDC received (~4s finality)
    else Proof-Required Milestone (e.g., Dorm Rent)
        Student->>App: Submit receipt / proof note
        App->>TW: POST /escrow/multi-release/change-milestone-status
        Parent->>App: Review evidence & click "Approve & Release"
        App->>TW: POST /escrow/multi-release/approve-milestone
        App->>TW: POST /escrow/multi-release/release-milestone-funds
        TW->>Horizon: Release rent tranche to Student
    end

    Student->>App: Click "Pay with Stellar" on roommate debt
    App->>Horizon: Build, sign & submit P2P payment (USDC or XLM)
    Horizon-->>App: Confirmed txHash (verifiable on Stellar Expert)
```

### System Architecture

```mermaid
flowchart LR
    P["Parent (Sender)"] -->|"Lock USDC + Milestones"| TW["Trustless Work Multi-Release Escrow"]
    TW -->|"4s Finality"| S["Student (Cavos Passkey / Freighter)"]
    R["Reflector SEP-40 Fiat Oracle"] -->|"Live TRY / EUR / CLP"| API["/api/rates (Next.js Route)"]
    API --> UI["NestPay Next.js App (/, /app, /ledger)"]
    S -->|"Claim & Track"| B["Budget & Debts Workspace"]
    B -->|"1-Click P2P Pay"| H["Stellar Horizon Testnet"]
    TW --> L["/ledger Public Audit + Stellar Expert"]
```

### Tech Stack

| Layer | Technology | Version |
| --- | --- | --- |
| **Framework** | Next.js (App Router) | `15.1.6` |
| **UI Library** | React & React DOM | `19.0.0` |
| **Language** | TypeScript | `5.7.3` |
| **Styling** | Tailwind CSS (`@tailwindcss/postcss`) | `4.0.0` |
| **Blockchain SDK** | `@stellar/stellar-sdk` (Horizon + Soroban RPC) | `13.1.0` |
| **Charts** | Recharts | `2.15.0` |
| **Icons** | Lucide React | `0.469.0` |
| **Linting** | ESLint + `eslint-config-next` | `9.18.0` / `15.1.6` |

---

## Project Structure

```text
src/
├── app/
│   ├── api/rates/route.ts          # Cached GET /api/rates endpoint (revalidate = 60)
│   ├── app/page.tsx                # Interactive Parent ↔ Student workspace (/app)
│   ├── ledger/page.tsx             # Public on-chain transparency ledger (/ledger)
│   ├── globals.css                 # Tailwind CSS 4 theme tokens & architectural grid styles
│   ├── layout.tsx                  # Root layout, Google Fonts, and global providers
│   └── page.tsx                    # Landing showcase page (/)
├── components/
│   ├── app/
│   │   ├── BudgetTab.tsx           # Monthly category limits, expense form & history
│   │   ├── DebtsTab.tsx            # Recurring bills, IOUs & 1-click Stellar P2P payment UI
│   │   ├── ParentPanel.tsx         # Vault creator, quick templates & milestone approval controls
│   │   └── StudentVaultTab.tsx     # Student locked/claimable summary, tranche claim & proof upload
│   ├── landing/
│   │   ├── FaqSection.tsx          # Categorized FAQ folders & embedded YouTube demo video
│   │   ├── ForJudges.tsx           # Hackathon evaluation card (Business Model, 3× Tools, Architecture)
│   │   ├── HeroSection.tsx         # Hero banner & interactive Live Allowance Bridge Preview
│   │   └── HowItWorks.tsx          # Three-step onboarding & allowance flow cards
│   ├── ledger/
│   │   ├── EscrowTable.tsx         # Public vaults & tranches table with Stellar Expert links
│   │   └── RateChart.tsx           # Interactive Recharts Reflector FX history chart
│   ├── Navbar.tsx                  # Top navigation bar, EN/TR toggle & wallet trigger
│   ├── Providers.tsx               # Composes Language, Wallet, Rates & EscrowFlow contexts
│   └── WalletButton.tsx            # Cavos Passkey / Freighter modal, balance & Friendbot trigger
├── hooks/
│   ├── useEscrowFlow.tsx           # Escrow vault state, localStorage persistence & Trustless Work actions
│   ├── useRates.ts                 # Client-side FX rates context, currency formatting & refresh
│   └── useWallet.tsx               # Cavos Passkey WebAuthn, Freighter API, XDR signing & Horizon balance
├── lib/
│   ├── i18n.ts                     # Complete EN / TR translation dictionaries & LanguageProvider
│   ├── reflector.ts                # Soroban SEP-40 oracle simulation, spot FX fallback & 5-min cache
│   ├── stellar-config.ts           # Network constants, Stellar Expert URL builders & Friendbot helper
│   ├── stellar-pay.ts              # 1-click Horizon P2P payment builder (USDC trustline check + XLM fallback)
│   ├── student-store.ts            # Expenses, category budgets & debts state with localStorage persistence
│   └── trustless.ts                # Trustless Work Multi-Release API client & Horizon audit fallback
└── types/
    └── bridge.ts                   # Shared TypeScript interfaces for vaults, milestones, rates & student data
```

---

## Getting Started

### Prerequisites
- **Node.js 20+**
- **npm 10+**

### 1. Clone & Install Dependencies
```bash
git clone https://github.com/erenblgc/nestpay-bridge.git
cd nestpay-bridge
npm install
```

### 2. Configure Environment Variables
Copy `.env.example` to `.env.local`:
```bash
cp .env.example .env.local
```

| Variable | Description | Default / Example |
| --- | --- | --- |
| `NEXT_PUBLIC_STELLAR_NETWORK` | Target Stellar network identifier | `testnet` |
| `NEXT_PUBLIC_STELLAR_RPC_URL` | Soroban RPC endpoint for Reflector oracle reads | `https://soroban-testnet.stellar.org` |
| `NEXT_PUBLIC_HORIZON_URL` | Stellar Horizon REST endpoint for account balances & P2P payments | `https://horizon-testnet.stellar.org` |
| `NEXT_PUBLIC_TRUSTLESS_API_URL` | Trustless Work Multi-Release Escrow API base URL | `https://dev.api.trustlesswork.com` |
| `NEXT_PUBLIC_TRUSTLESS_API_KEY` | Trustless Work Testnet API key (`x-api-key` header) | `your_trustless_work_testnet_api_key` |
| `NEXT_PUBLIC_CAVOS_APP_ID` | Cavos Passkey application identifier | `your_cavos_app_id` |
| `NEXT_PUBLIC_REFLECTOR_FIAT_CONTRACT` | Reflector SEP-40 Fiat Oracle Soroban contract ID | `CCSSOHTBL3LEWUCBBEB5NJFC2OKFRC74OWEIJIZLRJBGAAU4VMU5NV4W` |
| `NEXT_PUBLIC_STELLAR_EXPERT_BASE` | Block explorer base URL for transaction & contract links | `https://stellar.expert/explorer/testnet` |

> **Note on Graceful Fallbacks:** Even before adding a Trustless Work API key, NestPay gracefully submits real verifiable Stellar Testnet transactions (when a wallet is connected and funded via Friendbot) so every flow works end-to-end out of the box.

### 3. Run the Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 4. Production Build & Lint
```bash
npm run build
npm run lint
```

---

## Application Routes

| Route | Purpose | Wallet Required? |
| --- | --- | --- |
| `/` | Showcase landing page, interactive live allowance preview, **How It Works**, **For Judges**, categorized **FAQ**, and embedded demo video (`EN / TR`) | No |
| `/app` | Interactive **Parent ↔ Student** workspace: Allowance Vault Creator, Student Allowance Vault, Expenses & Budget, and Debts & 1-Click Stellar Payments | Optional to browse; Passkey or Freighter to sign Testnet transactions |
| `/ledger` | Public on-chain transparency ledger with **Reflector Oracle FX Chart**, Protocol Parameters, and **Stellar Expert** verification links | No |
| `/api/rates` | Server-side JSON endpoint returning live/cached Reflector SEP-40 `TRY`, `EUR`, `CLP`, and `USD` rates with 7-point hourly history | No |

---

## Design System

NestPay follows a **Swiss / European Private Banking Fintech** aesthetic defined in [`PROJECT_RULES.md`](PROJECT_RULES.md):

### Color Palette
| Token | Hex | Usage |
| --- | --- | --- |
| **Primary Deep Green** | `#0F2F21` | Primary brand actions, active tabs, hero surface |
| **Deepest Forest Green** | `#0A2218` | High-contrast dark panels and borders |
| **Mid Pine Green** | `#1D4D37` | Hover states and secondary accents |
| **Warm Ivory Canvas** | `#F6F4EE` | Application background canvas |
| **Card Surface** | `#FFFFFF` | Elevated cards with crisp `1px solid #E2DFD5` hairline borders |
| **Primary / Muted Ink** | `#111C17` / `#55635C` | High-legibility body and secondary copy |
| **Brass Accent** | `#B8913E` | Highlight pills, badges, and financial accents |
| **Danger / Overdue** | `#B4433B` | Over-budget indicators and overdue alerts |

### Typography & Craft Principles
- **Headings:** `Plus Jakarta Sans` (weights 600–800, tight `-0.02em` tracking)
- **Body:** `DM Sans` (weights 400–700)
- **Financial Figures, Rates, Addresses & Hashes:** `JetBrains Mono` with `font-variant-numeric: tabular-nums`
- **Anti-AI-Slop Standards:** No neon glows, no blurred purple/cyan radial background blobs, and no emoji spam—relying exclusively on crisp `lucide-react` icons, restrained contrast, and clean tabular alignment.

---

## Business Model, Roadmap & FAQ

### Business Model
The core family-to-student allowance bridge is **free for households**. Revenue scales through:
- **Regulated local off-ramp / anchor partner spreads** when students convert USDC to local fiat (TRY, EUR, CLP).
- **B2B bulk scholarship disbursement dashboards** for universities, Erasmus/exchange programs, and educational foundations managing milestone-gated stipends.

### Roadmap
- **Phase 1 (Current — Hackathon MVP):** End-to-end Stellar Testnet allowance bridge with Trustless Work multi-release escrow, Cavos Passkey + Freighter onboarding, Reflector SEP-40 live FX feeds, personal budget & 1-click P2P debt settlement, and public `/ledger` auditability.
- **Phase 2:** **Gaian** local QR & bank off-ramp integration for seamless fiat spending in destination countries.
- **Phase 3:** Mainnet launch with regulated Stellar Anchor partnerships and institutional B2B scholarship disbursement portals.

### Frequently Asked Questions

<details>
<summary><strong>Why split a student allowance into weekly tranches instead of sending a lump sum?</strong></summary>
<br />
International students often receive a full month's transfer at once via expensive SWIFT wires ($30–$45 fee). Staged milestones prevent early-month overspending while letting parents require proof (such as a rent receipt) for high-value tranches.
</details>

<details>
<summary><strong>Does the student need to understand crypto or save a seed phrase?</strong></summary>
<br />
No. NestPay supports seedless Passkey onboarding via Cavos so students can authenticate with device biometrics and immediately receive a Stellar <code>G...</code> address, alongside optional Freighter wallet support.
</details>

<details>
<summary><strong>Are the escrow vaults custodial?</strong></summary>
<br />
No. Every allowance vault is structured around Trustless Work multi-release Soroban escrow contracts. Funds move strictly according to milestone release and parent approval signatures.
</details>

<details>
<summary><strong>Where do the TRY, EUR, and CLP exchange rates come from?</strong></summary>
<br />
Rates are queried server-side from the Reflector SEP-40 Fiat Oracle contract on Stellar Testnet via read-only Soroban simulation, with graceful caching so the UI never breaks.
</details>

<details>
<summary><strong>How does 1-click debt settlement work?</strong></summary>
<br />
Students can record roommate utility splits or personal IOUs with an optional Stellar <code>G...</code> address. Clicking <em>Pay with Stellar</em> builds a real Stellar Testnet payment transaction, signs it, and links the resulting <code>txHash</code> to Stellar Expert.
</details>

<details>
<summary><strong>Can anyone audit the protocol without connecting a wallet?</strong></summary>
<br />
Yes. Visit <code>/ledger</code> at any time to inspect live Reflector FX history, locked vs. released USDC totals, protocol contract parameters, and direct Stellar Expert verification links.
</details>

---

## Team / Makers

Built for the **Build Your Bridge Hackathon 2026**.

<div align="center">

<table>
  <tr>
    <td align="center" width="220">
      <a href="https://github.com/erenblgc">
        <img src="https://github.com/erenblgc.png?size=120" width="100" alt="erenblgc" style="border-radius: 50%;" />
        <br />
        <strong>@erenblgc</strong>
      </a>
      <br />
      <sub>Developer</sub>
    </td>
    <td align="center" width="220">
      <a href="https://github.com/ahmetyurtt">
        <img src="https://github.com/ahmetyurtt.png?size=120" width="100" alt="ahmetyurtt" style="border-radius: 50%;" />
        <br />
        <strong>@ahmetyurtt</strong>
      </a>
      <br />
      <sub>Developer</sub>
    </td>
  </tr>
</table>

</div>

---

## Acknowledgements & License

### Acknowledgements
- **[Stellar Development Foundation](https://stellar.org/)** — Fast, low-cost global payment rails, Soroban smart contracts, Horizon API, and Testnet Friendbot.
- **[Trustless Work](https://www.trustlesswork.com/)** — Non-custodial Multi-Release Escrow infrastructure on Soroban.
- **[Cavos](https://cavos.xyz/)** — Seedless WebAuthn Passkey onboarding for frictionless Stellar wallet creation.
- **[Reflector](https://reflector.network/)** — Decentralized SEP-40 on-chain price and fiat FX oracle feeds on Stellar.

### License
License: TBD

---

<div align="center">
  <sub>Built with calm precision on Stellar Testnet · <strong>NestPay</strong> (`nestpay-bridge`) · Build Your Bridge Hackathon 2026</sub>
</div>
