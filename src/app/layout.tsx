import type { Metadata } from "next";
import { Providers } from "@/components/Providers";
import "./globals.css";

export const metadata: Metadata = {
  title: "NestPay — Staged Cross-Border Student Allowance Bridge on Stellar",
  description:
    "Send student allowance once in USDC, release it weekly via Trustless Work multi-release escrow, onboard with Cavos Passkey, and track budget & debts with live Reflector FX.",
  icons: {
    icon: "/nestpay-logo.jpg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-[#F6F4EE] text-[#111C17] antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
