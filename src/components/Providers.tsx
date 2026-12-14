"use client";

import React from "react";
import { LanguageProvider, useLanguage } from "@/lib/i18n";
import { WalletProvider } from "@/hooks/useWallet";
import { EscrowFlowProvider } from "@/hooks/useEscrowFlow";
import { RatesProvider } from "@/hooks/useRates";
import { Navbar } from "@/components/Navbar";
import { WalletButton } from "@/components/WalletButton";

function Footer() {
  const { t } = useLanguage();
  return (
    <footer className="mt-20 border-t border-[#E2DFD5] bg-[#F6F4EE]">
      <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-2 px-5 py-8 text-xs text-[#55635C] sm:flex-row sm:items-center sm:px-8 lg:px-10">
        <span className="font-medium text-[#111C17]">{t.footer.tagline}</span>
        <span>{t.footer.rights}</span>
      </div>
    </footer>
  );
}

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <LanguageProvider>
      <RatesProvider>
        <WalletProvider>
          <EscrowFlowProvider>
            <div className="flex min-h-screen flex-col">
              <Navbar walletSlot={<WalletButton />} />
              <main className="flex-1">{children}</main>
              <Footer />
            </div>
          </EscrowFlowProvider>
        </WalletProvider>
      </RatesProvider>
    </LanguageProvider>
  );
}
