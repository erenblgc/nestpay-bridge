"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLanguage } from "@/lib/i18n";

interface NavbarProps {
  walletSlot?: React.ReactNode;
}

export function Navbar({ walletSlot }: NavbarProps) {
  const pathname = usePathname();
  const { locale, setLocale, t } = useLanguage();

  const links = [
    { href: "/", label: t.nav.overview },
    { href: "/app", label: t.nav.app },
    { href: "/ledger", label: t.nav.ledger },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-[#E2DFD5] bg-[#F6F4EE]/94 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        {/* Brand with 3D Bridge Emblem */}
        <Link href="/" className="group flex items-center gap-3">
          <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-xl border border-[#B8913E]/45 bg-[#0F2F21] shadow-[0_6px_16px_rgba(15,47,33,0.24)] transition-transform duration-200 group-hover:-translate-y-0.5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/nestpay-logo.jpg"
              alt="NestPay 3D Bridge Logo"
              className="h-full w-full scale-115 object-cover"
            />
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <span className="font-heading text-lg font-extrabold tracking-tight text-[#111C17]">
                NestPay
              </span>
              <span className="hidden rounded-full border border-[#0F2F21]/20 bg-[#0F2F21]/8 px-2 py-0.5 font-mono-num text-[10.5px] font-semibold text-[#0F2F21] sm:inline-block">
                {t.nav.testnet}
              </span>
            </div>
            <span className="hidden text-[10.5px] font-medium tracking-wide text-[#55635C] sm:block">
              nestpay-bridge
            </span>
          </div>
        </Link>

        {/* Navigation Links */}
        <nav className="flex items-center gap-1 sm:gap-2" aria-label="Main">
          {links.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative px-2.5 py-2 text-sm font-medium transition-colors sm:px-3.5 ${
                  isActive
                    ? "font-semibold text-[#0F2F21]"
                    : "text-[#55635C] hover:text-[#111C17]"
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute inset-x-2.5 -bottom-[17px] h-[2.5px] rounded-full bg-[#0F2F21]" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right Controls: Language + Wallet */}
        <div className="flex items-center gap-2 sm:gap-3">
          <div
            className="inline-flex items-center rounded-lg border border-[#E2DFD5] bg-white p-0.5 text-xs font-semibold"
            role="group"
            aria-label="Language switch"
          >
            <button
              type="button"
              onClick={() => setLocale("en")}
              className={`rounded-md px-2 py-1 transition-colors cursor-pointer ${
                locale === "en"
                  ? "bg-[#0F2F21] text-[#F6F4EE]"
                  : "text-[#55635C] hover:text-[#111C17]"
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLocale("tr")}
              className={`rounded-md px-2 py-1 transition-colors cursor-pointer ${
                locale === "tr"
                  ? "bg-[#0F2F21] text-[#F6F4EE]"
                  : "text-[#55635C] hover:text-[#111C17]"
              }`}
            >
              TR
            </button>
          </div>

          {walletSlot}
        </div>
      </div>
    </header>
  );
}
