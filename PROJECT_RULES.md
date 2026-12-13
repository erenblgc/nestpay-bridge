# NestPay (`nestpay-bridge`) — Project & Design Rules

## 1. Visual Design System (Swiss / European Private Banking Fintech)
- **Primary Deep Green (Doctor Doom Green):** `#0F2F21`
- **Deepest Forest Green:** `#0A2218`
- **Mid Pine Green:** `#1D4D37`
- **Warm Ivory Canvas:** `#F6F4EE`
- **Card Surface:** `#FFFFFF`
- **Crisp Hairline Border:** `#E2DFD5`
- **Primary Ink:** `#111C17`
- **Secondary Muted Ink:** `#55635C`
- **Brass Accent:** `#B8913E` (soft tint: `rgba(184, 145, 62, 0.14)`)
- **Danger / Overdue:** `#B4433B` (soft tint: `rgba(180, 67, 59, 0.08)`)

## 2. Typography
- **Headings:** `Plus Jakarta Sans` (weights 600–800, tight tracking `-0.02em`)
- **Body:** `DM Sans` (weights 400–700)
- **Numbers, Rates, Amounts, Stellar Addresses & Hashes:** `JetBrains Mono` with `font-variant-numeric: tabular-nums`

## 3. Anti-AI-Slop Rules
- No neon glows, no blurred purple/cyan radial background blobs.
- No emoji spam — use crisp `lucide-react` icons exclusively.
- High-contrast, restrained private-banking layout with crisp `1px solid #E2DFD5` card borders.
- Every numeric metric and currency figure aligns cleanly with `tabular-nums`.

## 4. Architecture & Ecosystem Integrations
- **Escrow:** Trustless Work Multi-Release Escrow on Stellar Testnet.
- **Wallet:** Cavos Passkey (seedless WebAuthn) + Freighter browser extension fallback + Friendbot Testnet funding.
- **Oracle:** Reflector SEP-40 Fiat Oracle (`CCSSOHTBL3LEWUCBBEB5NJFC2OKFRC74OWEIJIZLRJBGAAU4VMU5NV4W`) via read-only Soroban `simulateTransaction` with automatic fallback.
- **Routes:** `/` (Showcase + For Judges + EN/TR), `/app` (Parent ↔ Student Workspace), `/ledger` (Public On-Chain Transparency).
