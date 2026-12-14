"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import type { Locale } from "@/types/bridge";

const STORAGE_KEY = "nestpay_locale_v1";

const dictionaries = {
  en: {
    nav: {
      overview: "Overview",
      app: "App",
      ledger: "Ledger",
      testnet: "Testnet",
    },
    wallet: {
      connect: "Connect Wallet",
      cavosPasskey: "Continue with Passkey (Cavos)",
      cavosDesc: "Seedless WebAuthn G... wallet in 1 click",
      freighter: "Freighter Extension",
      freighterDesc: "Browser wallet on Stellar Testnet",
      fundFriendbot: "Fund Testnet XLM (Friendbot)",
      funding: "Funding via Friendbot...",
      copyAddress: "Copy Address",
      copied: "Copied",
      disconnect: "Disconnect",
      balance: "Balance",
      connectedVia: "Connected via",
      notConnectedHint: "Connect Passkey or Freighter to sign Testnet transactions.",
    },
    hero: {
      badge: "NestPay · Stellar Testnet · Trustless Work · Cavos · Reflector",
      titleLead: "Send allowance once.",
      titleAccent: "Release it weekly, on Stellar.",
      title: "Send allowance once. Release it weekly, on Stellar.",
      subtitle:
        "A staged cross-border allowance bridge for international students and their families — paired with a personal USDC budget, expense tracker, and 1-click debt settlement workspace.",
      ctaApp: "Open App",
      ctaLedger: "Inspect On-Chain",
      metricFinality: "Finality",
      metricFee: "Network Fee",
      metricTools: "Stellar Tools",
      receiptTitle: "Live Allowance Bridge Preview",
      receiptTag: "Multi-Release Escrow",
      parentLocks: "Parent locks",
      weeklyTranche: "Weekly tranche (×4)",
      settlementSpeed: "Stellar finality",
      settlementValue: "~4 sec · $0.00001",
      swiftSaved: "Estimated SWIFT fee saved",
      swiftSavedValue: "~$38 / month",
      liveEquivalent: "Live Reflector equivalent",
      oracleLive: "Reflector Testnet",
      oracleFallback: "Cached Reference",
    },
    strip: {
      network: "Network",
      networkVal: "Stellar Testnet",
      escrow: "Escrow Engine",
      escrowVal: "Trustless Work Multi-Release",
      onboarding: "Onboarding",
      onboardingVal: "Cavos Passkey + Freighter",
      oracle: "FX Oracle",
      oracleVal: "Reflector SEP-40 Live Rates",
    },
    how: {
      eyebrow: "How It Works",
      title: "Three calm steps from family funding to student discipline",
      step1Title: "Lock USDC once with milestones",
      step1Body:
        "Parents deposit a monthly allowance into a non-custodial Trustless Work multi-release escrow — splitting routine weekly tranches and proof-gated rent payments.",
      step2Title: "Claim in 4 seconds with Passkey",
      step2Body:
        "Students sign in with FaceID / Passkey via Cavos without managing 12-word seed phrases, see live TRY/EUR/CLP rates from Reflector, and release unlocked tranches.",
      step3Title: "Track budget & settle debts in-app",
      step3Body:
        "Every claimed USDC flows directly into the student's personal budget tracker and recurring debt ledger, with 1-click Stellar P2P settlement for roommates or bills.",
    },
    judges: {
      eyebrow: "Build Your Bridge · Hackathon Evaluation",
      title: "For Judges",
      subtitle:
        "Built end-to-end on Stellar Testnet with three ecosystem integrations and verifiable on-chain transactions.",
      bizTitle: "Business Model",
      bizBody:
        "The core family-to-student allowance bridge is free for households. Revenue scales through regulated local off-ramp / anchor partner spreads and B2B bulk scholarship disbursement dashboards for universities and foundations.",
      techTitle: "Built on Stellar (3× Tools)",
      techBody:
        "Trustless Work powers non-custodial multi-release escrow vaults; Cavos enables seedless Passkey G... wallet onboarding; Reflector SEP-40 provides live on-chain fiat FX feeds. Phase 2 roadmap: Gaian local QR & bank off-ramp.",
      teamTitle: "Architecture & Delivery",
      teamBody:
        "Designed as a private-banking grade, zero-clutter financial bridge: live Soroban oracle reads, build-sign-submit escrow flows, P2P Horizon payments, and an open /ledger transparency dashboard verifiable on Stellar Expert.",
    },
    faq: {
      eyebrow: "Questions & Walkthrough",
      title: "Frequently Asked Questions",
      subtitle: "Select a folder to browse concise answers.",
      folders: [
        "Allowance & Security",
        "Wallet & Live FX",
        "Payments & Audit",
      ],
      demoTitle: "2.5-Minute Demo Walkthrough",
      demoSubtitle: "End-to-end Parent Escrow → Student Passkey Claim → Budget & Debt Pay → /ledger verification.",
      demoPlaceholder: "Embed your unlisted YouTube demo URL in FaqSection.tsx before final submission",
      items: [
        {
          q: "Why split a student allowance into weekly tranches instead of sending a lump sum?",
          a: "International students often receive a full month's transfer at once via expensive SWIFT wires ($30–$45 fee). Staged milestones prevent early-month overspending while letting parents require proof (such as a rent receipt) for high-value tranches.",
        },
        {
          q: "Does the student need to understand crypto or save a seed phrase?",
          a: "No. NestPay supports seedless Passkey onboarding via Cavos so students can authenticate with device biometrics and immediately receive a Stellar G... address, alongside optional Freighter wallet support.",
        },
        {
          q: "Are the escrow vaults custodial?",
          a: "No. Every allowance vault is structured around Trustless Work multi-release Soroban escrow contracts. Funds move strictly according to milestone release and parent approval signatures.",
        },
        {
          q: "Where do the TRY, EUR, and CLP exchange rates come from?",
          a: "Rates are queried server-side from the Reflector SEP-40 Fiat Oracle contract on Stellar Testnet via read-only Soroban simulation, with graceful caching so the UI never breaks.",
        },
        {
          q: "How does 1-click debt settlement work?",
          a: "Students can record roommate utility splits or personal IOUs with an optional Stellar G... address. Clicking 'Pay with Stellar' builds a real Stellar Testnet payment transaction, signs it, and links the resulting txHash to Stellar Expert.",
        },
        {
          q: "Can anyone audit the protocol without connecting a wallet?",
          a: "Yes. Visit /ledger at any time to inspect live Reflector FX history, locked vs. released USDC totals, protocol contract parameters, and direct Stellar Expert verification links.",
        },
      ],
    },
    app: {
      title: "Allowance Bridge Workspace",
      subtitle: "Switch seamlessly between Parent (sender) and Student (recipient) views.",
      roleParent: "Parent (Sender)",
      roleStudent: "Student (Recipient)",
      tabVault: "My Allowance Vault",
      tabBudget: "Expenses & Budget",
      tabDebts: "Debts & Payments",
      currencyLabel: "Display Currency",
      parent: {
        createTitle: "Create New Allowance Vault",
        createSubtitle: "Lock USDC once into a Trustless Work multi-release escrow.",
        vaultTitle: "Vault Title",
        vaultTitlePlaceholder: "e.g., Berlin Fall Semester — November",
        studentAddr: "Student Stellar Address (G...)",
        totalUsdc: "Total Allowance (USDC)",
        templates: "Quick Templates",
        tplRoutine: "4 Weekly Routine",
        tplRent: "3 Weekly + 1 Proof Rent",
        milestonesLabel: "Tranche Schedule",
        kindRoutine: "Routine",
        kindProof: "Proof Required",
        deployBtn: "Deploy & Lock Vault on Testnet",
        deploying: "Signing & Deploying Vault...",
        activeVaults: "Active Allowance Vaults",
        locked: "Locked",
        released: "Released",
        approveRelease: "Approve & Release",
        approving: "Processing...",
        evidenceSubmitted: "Student Evidence",
        viewExplorer: "Stellar Expert",
        statusLocked: "Locked",
        statusPending: "Pending Approval",
        statusApproved: "Approved",
        statusReleased: "Released",
      },
      vault: {
        lockedTotal: "Total Locked USDC",
        claimableNow: "Claimable Now",
        releasedTotal: "Total Claimed",
        tranchesTitle: "Allowance Tranches",
        claimRoutine: "Claim Tranche (3–5s)",
        claiming: "Releasing...",
        submitProof: "Submit Receipt / Proof Note",
        proofPlaceholder: "e.g., Paid November dorm rent — Receipt #TR-2026-114",
        sendProofBtn: "Submit Evidence",
        waitingParent: "Waiting for Parent Approval",
        claimedOn: "Released on Stellar Testnet",
        noVaults: "No active vaults yet. Switch to Parent view to deploy one.",
      },
      budget: {
        claimedAllowance: "Claimed Allowance",
        totalSpent: "Total Spent",
        remainingBalance: "Remaining Balance",
        categoryTitle: "Monthly Category Limits",
        addExpense: "Add Expense",
        expenseTitle: "Description",
        expensePlaceholder: "e.g., Weekly groceries at Aldi",
        amountUsdc: "Amount (USDC)",
        category: "Category",
        date: "Date",
        note: "Note (optional)",
        saveExpense: "Record Expense",
        recentExpenses: "Expense History",
        noExpenses: "No expenses recorded yet.",
        categories: {
          rent: "Rent",
          food: "Groceries & Food",
          transport: "Transport",
          books: "Books & Study",
          savings: "Savings",
          other: "Other",
        },
      },
      debts: {
        addTitle: "Add Debt or Recurring Bill",
        creditor: "Creditor / Payee",
        creditorPlaceholder: "e.g., Lukas (Roommate)",
        itemTitle: "Description",
        itemPlaceholder: "e.g., November electricity split",
        amountUsdc: "Amount (USDC)",
        dueDate: "Due Date",
        stellarAddr: "Stellar Address (G..., optional for 1-click pay)",
        recurring: "Recurring monthly payment",
        addBtn: "Add Obligation",
        listTitle: "Debts & Recurring Payments",
        openTotal: "Open Obligations",
        paidCount: "Settled",
        markPaid: "Mark Paid",
        payStellar: "Pay with Stellar",
        paying: "Sending on Testnet...",
        paidBadge: "Settled",
        recurringBadge: "Recurring",
        overdueBadge: "Due Soon",
      },
    },
    ledger: {
      eyebrow: "Public On-Chain Audit · No Login Required",
      title: "NestPay Live Transparency Ledger",
      subtitle:
        "Inspect locked allowance liquidity, Reflector SEP-40 oracle FX feeds, and verifiable Stellar Testnet escrow transactions in real time.",
      kpiLocked: "Total Locked USDC",
      kpiReleased: "Released USDC",
      kpiVaults: "Active Vaults",
      kpiFinality: "Network Finality",
      kpiFinalityVal: "~4 sec · $0.00001",
      chartTitle: "Reflector Oracle FX History",
      chartSubtitle: "Live USD reference rates queried from Stellar Testnet SEP-40 contract",
      rulesTitle: "Protocol Parameters",
      ruleNetwork: "Network",
      ruleEscrow: "Escrow Engine",
      ruleWallet: "Wallet Layer",
      ruleOracle: "FX Oracle",
      tableTitle: "Vaults & Released Tranches",
      colDate: "Date",
      colVault: "Vault / Tranche",
      colAmount: "Amount (USDC)",
      colType: "Type",
      colStatus: "Status",
      colTx: "Verification",
      checkTitle: "Check It On-Chain",
      checkSubtitle:
        "Verify NestPay's underlying Stellar Testnet contracts and public RPC endpoints directly on Stellar Expert.",
      reflectorContract: "Reflector Fiat Oracle Contract",
      rpcEndpoint: "Soroban Testnet RPC",
      horizonEndpoint: "Horizon Testnet API",
    },
    footer: {
      tagline: "NestPay (nestpay-bridge) · Cross-Border Student Allowance Bridge on Stellar Testnet",
      rights: "Built for Build Your Bridge Hackathon 2026",
    },
  },
  tr: {
    nav: {
      overview: "Genel Bakış",
      app: "Uygulama",
      ledger: "Şeffaflık",
      testnet: "Testnet",
    },
    wallet: {
      connect: "Cüzdan Bağla",
      cavosPasskey: "Passkey ile Devam Et (Cavos)",
      cavosDesc: "Tohum kelimesiz, tek tıkla G... cüzdanı",
      freighter: "Freighter Eklentisi",
      freighterDesc: "Stellar Testnet tarayıcı cüzdanı",
      fundFriendbot: "Testnet XLM Yükle (Friendbot)",
      funding: "Friendbot ile yükleniyor...",
      copyAddress: "Adresi Kopyala",
      copied: "Kopyalandı",
      disconnect: "Bağlantıyı Kes",
      balance: "Bakiye",
      connectedVia: "Bağlantı türü",
      notConnectedHint: "Testnet işlemlerini imzalamak için Passkey veya Freighter bağlayın.",
    },
    hero: {
      badge: "NestPay · Stellar Testnet · Trustless Work · Cavos · Reflector",
      titleLead: "Harçlığı tek seferde kilitle.",
      titleAccent: "Stellar'da haftalık serbest bırak.",
      title: "Harçlığı tek seferde kilitle. Stellar'da haftalık serbest bırak.",
      subtitle:
        "Yurt dışındaki öğrenciler ve aileleri için aşamalı sınır ötesi USDC harçlık köprüsü — öğrencinin kişisel bütçe, harcama ve tek tıkla borç ödeme paneliyle tek uygulamada.",
      ctaApp: "Uygulamayı Aç",
      ctaLedger: "Zincirde İncele",
      metricFinality: "Kesinleşme",
      metricFee: "Ağ Ücreti",
      metricTools: "Stellar Aracı",
      receiptTitle: "Canlı Harçlık Köprüsü Önizlemesi",
      receiptTag: "Çoklu Dilim Escrow",
      parentLocks: "Ebeveyn kilitler",
      weeklyTranche: "Haftalık dilim (×4)",
      settlementSpeed: "Stellar kesinleşme",
      settlementValue: "~4 sn · $0.00001",
      swiftSaved: "Tahmini SWIFT masraf tasarrufu",
      swiftSavedValue: "~$38 / ay",
      liveEquivalent: "Canlı Reflector karşılığı",
      oracleLive: "Reflector Testnet",
      oracleFallback: "Önbellekli Kur",
    },
    strip: {
      network: "Ağ",
      networkVal: "Stellar Testnet",
      escrow: "Escrow Motoru",
      escrowVal: "Trustless Work Çoklu Dilim",
      onboarding: "Giriş Katmanı",
      onboardingVal: "Cavos Passkey + Freighter",
      oracle: "Kur Oracle'ı",
      oracleVal: "Reflector SEP-40 Canlı Kur",
    },
    how: {
      eyebrow: "Nasıl Çalışır",
      title: "Aile fonlamasından öğrenci finansal disiplinine 3 sade adım",
      step1Title: "USDC'yi dilimli olarak tek seferde kilitle",
      step1Body:
        "Ebeveyn aylık harçlığı saklamasız Trustless Work çoklu-dilim escrow kasasına yatırır; rutin haftalık dilimler ve kira gibi kanıtlı dilimler belirler.",
      step2Title: "Passkey ile 4 saniyede dilimini çek",
      step2Body:
        "Öğrenci 12 kelimelik tohum cümlesi uğraşmadan Cavos Passkey ile giriş yapar, Reflector canlı TRY/EUR/CLP kurlarını görür ve açılan dilimi çeker.",
      step3Title: "Bütçeni ve borçlarını aynı yerde yönet",
      step3Body:
        "Çekilen her USDC doğrudan öğrencinin kategori bazlı bütçe takibine ve düzenli borç listesine akar; ev arkadaşı borçları tek tıkla Stellar üzerinden ödenir.",
    },
    judges: {
      eyebrow: "Build Your Bridge · Jüri Değerlendirmesi",
      title: "For Judges",
      subtitle:
        "Üç Stellar ekosistem aracı ve doğrulanabilir Testnet işlemleriyle uçtan uca geliştirildi.",
      bizTitle: "İş Modeli",
      bizBody:
        "Temel aile-öğrenci harçlık köprüsü haneler için ücretsizdir. Gelir modeli yerel off-ramp/anchor iş ortaklıkları ve üniversite/burs kurumları için B2B toplu dağıtım panelleriyle ölçeklenir.",
      techTitle: "Stellar Üzerinde (3× Araç)",
      techBody:
        "Trustless Work saklamasız çoklu-dilim escrow kasalarını; Cavos tohum kelimesiz Passkey G... cüzdan girişini; Reflector SEP-40 canlı fiat kur akışını sağlar. Faz 2: Gaian yerel QR ve banka çıkışı.",
      teamTitle: "Mimari ve Teslimat",
      teamBody:
        "Özel bankacılık estetiğinde, sıfır karmaşa ile tasarlandı: canlı Soroban oracle okumaları, build-sign-submit escrow akışı, P2P Horizon ödemeleri ve Stellar Expert doğrulamalı /ledger şeffaflık sayfası.",
    },
    faq: {
      eyebrow: "Sorular ve Demo",
      title: "Sıkça Sorulan Sorular",
      subtitle: "İlgili klasöre tıklayarak soruları görüntüleyin.",
      folders: [
        "Harçlık & Güvenlik",
        "Cüzdan & Canlı Kurlar",
        "Ödemeler & Denetim",
      ],
      demoTitle: "2.5 Dakikalık Demo Akışı",
      demoSubtitle: "Ebeveyn Kasa Açılışı → Öğrenci Passkey Çekimi → Bütçe & Borç Ödeme → /ledger doğrulaması.",
      demoPlaceholder: "Son teslimden önce FaqSection.tsx içine YouTube demo linkinizi ekleyin",
      items: [
        {
          q: "Harçlığı tek seferde göndermek yerine neden haftalık dilimlere bölüyoruz?",
          a: "Yurt dışındaki öğrenciler SWIFT ile aylık toplu transfer aldığında hem $30–$45 masraf öder hem de ay başında bütçe kontrolünü kaybedebilir. Aşamalı dilimler harcamayı dengeler, kira gibi yüksek kalemlerde kanıt onayı sağlar.",
        },
        {
          q: "Öğrencinin kripto bilmesi veya tohum kelimesi saklaması gerekiyor mu?",
          a: "Hayır. NestPay, Cavos Passkey yaklaşımıyla cihaz biyometrisi üzerinden saniyeler içinde G... Stellar adresi oluşturur; isteyenler Freighter eklentisiyle de bağlanabilir.",
        },
        {
          q: "Escrow kasaları merkezi bir cüzdanda mı tutuluyor?",
          a: "Hayır. Tüm harçlık kasaları Trustless Work çoklu-dilim Soroban escrow akışı etrafında kurgulanır; fonlar yalnızca dilim kuralları ve onay imzalarıyla hareket eder.",
        },
        {
          q: "TRY, EUR ve CLP kurları nereden geliyor?",
          a: "Kurlar sunucu tarafında Stellar Testnet üzerindeki Reflector SEP-40 Fiat Oracle kontratından salt-okunur Soroban simülasyonu ile çekilir; geçici ağ kesintisinde güvenli yedek mekanizma devreye girer.",
        },
        {
          q: "Tek tıkla borç ödeme nasıl çalışır?",
          a: "Öğrenci ev arkadaşı fatura payını veya kişisel borcunu opsiyonel bir G... adresiyle kaydeder. 'Stellar ile Öde' butonuna bastığında gerçek Testnet transferi imzalanır ve txHash Stellar Expert'te doğrulanır.",
        },
        {
          q: "Cüzdan bağlamadan protokolü incelemek mümkün mü?",
          a: "Evet. /ledger sayfası herkese açıktır; canlı Reflector kur grafiği, kilitli/serbest bırakılan USDC toplamları ve Stellar Expert linkleri giriş yapmadan görüntülenebilir.",
        },
      ],
    },
    app: {
      title: "Harçlık Köprüsü Çalışma Alanı",
      subtitle: "Ebeveyn (gönderen) ve Öğrenci (alıcı) görünümleri arasında tek tıkla geçiş yapın.",
      roleParent: "Ebeveyn (Gönderen)",
      roleStudent: "Öğrenci (Alıcı)",
      tabVault: "Harçlık Kasam",
      tabBudget: "Harcamalar & Bütçe",
      tabDebts: "Borçlar & Ödemeler",
      currencyLabel: "Para Birimi",
      parent: {
        createTitle: "Yeni Harçlık Kasası Oluştur",
        createSubtitle: "USDC'yi Trustless Work çoklu-dilim escrow kontratına tek seferde kilitleyin.",
        vaultTitle: "Kasa Başlığı",
        vaultTitlePlaceholder: "örn. Berlin Güz Dönemi — Kasım",
        studentAddr: "Öğrenci Stellar Adresi (G...)",
        totalUsdc: "Toplam Harçlık (USDC)",
        templates: "Hızlı Şablonlar",
        tplRoutine: "4 Haftalık Rutin",
        tplRent: "3 Hafta + 1 Kanıtlı Kira",
        milestonesLabel: "Dilim Planı",
        kindRoutine: "Rutin",
        kindProof: "Kanıtlı",
        deployBtn: "Kasayı Testnet'te Oluştur & Kilitle",
        deploying: "İmzalanıyor & Oluşturuluyor...",
        activeVaults: "Aktif Harçlık Kasaları",
        locked: "Kilitli",
        released: "Serbest Bırakılan",
        approveRelease: "Onayla & Serbest Bırak",
        approving: "İşleniyor...",
        evidenceSubmitted: "Öğrenci Kanıt Notu",
        viewExplorer: "Stellar Expert",
        statusLocked: "Kilitli",
        statusPending: "Onay Bekliyor",
        statusApproved: "Onaylandı",
        statusReleased: "Serbest Bırakıldı",
      },
      vault: {
        lockedTotal: "Kilitli Toplam USDC",
        claimableNow: "Çekilebilir Tutar",
        releasedTotal: "Çekilen Toplam",
        tranchesTitle: "Harçlık Dilimleri",
        claimRoutine: "Dilimi Çek (3–5 sn)",
        claiming: "Çekiliyor...",
        submitProof: "Fatura / Kanıt Notu Gönder",
        proofPlaceholder: "örn. Kasım yurt kirası ödendi — Makbuz #TR-2026-114",
        sendProofBtn: "Kanıt Gönder",
        waitingParent: "Ebeveyn Onayı Bekleniyor",
        claimedOn: "Stellar Testnet'te serbest bırakıldı",
        noVaults: "Henüz aktif kasa yok. Yeni kasa açmak için Ebeveyn görünümüne geçin.",
      },
      budget: {
        claimedAllowance: "Çekilen Harçlık",
        totalSpent: "Toplam Harcama",
        remainingBalance: "Kalan Bakiye",
        categoryTitle: "Aylık Kategori Limitleri",
        addExpense: "Harcama Ekle",
        expenseTitle: "Açıklama",
        expensePlaceholder: "örn. Haftalık market alışverişi",
        amountUsdc: "Tutar (USDC)",
        category: "Kategori",
        date: "Tarih",
        note: "Not (opsiyonel)",
        saveExpense: "Harcamayı Kaydet",
        recentExpenses: "Harcama Geçmişi",
        noExpenses: "Henüz harcama kaydı yok.",
        categories: {
          rent: "Kira",
          food: "Market & Yemek",
          transport: "Ulaşım",
          books: "Kitap & Eğitim",
          savings: "Birikim",
          other: "Diğer",
        },
      },
      debts: {
        addTitle: "Borç veya Düzenli Ödeme Ekle",
        creditor: "Alacaklı / Kurum",
        creditorPlaceholder: "örn. Lukas (Ev Arkadaşı)",
        itemTitle: "Açıklama",
        itemPlaceholder: "örn. Kasım elektrik faturası payı",
        amountUsdc: "Tutar (USDC)",
        dueDate: "Son Tarih",
        stellarAddr: "Stellar Adresi (G..., tek tık ödeme için opsiyonel)",
        recurring: "Her ay tekrarlayan ödeme",
        addBtn: "Borç / Hatırlatıcı Ekle",
        listTitle: "Borçlarım & Düzenli Ödemeler",
        openTotal: "Açık Borç Toplamı",
        paidCount: "Ödenen",
        markPaid: "Ödendi İşaretle",
        payStellar: "Stellar ile Öde",
        paying: "Testnet'te Gönderiliyor...",
        paidBadge: "Ödendi",
        recurringBadge: "Düzenli",
        overdueBadge: "Yaklaşan",
      },
    },
    ledger: {
      eyebrow: "Herkese Açık Zincir Denetimi · Giriş Gerekmez",
      title: "NestPay Canlı Şeffaflık Defteri",
      subtitle:
        "Kilitli harçlık likiditesini, Reflector SEP-40 oracle kur akışlarını ve doğrulanabilir Stellar Testnet escrow işlemlerini anlık olarak inceleyin.",
      kpiLocked: "Kilitli Toplam USDC",
      kpiReleased: "Serbest Bırakılan USDC",
      kpiVaults: "Aktif Kasa",
      kpiFinality: "Ağ Kesinleşme",
      kpiFinalityVal: "~4 sn · $0.00001",
      chartTitle: "Reflector Oracle Kur Geçmişi",
      chartSubtitle: "Stellar Testnet SEP-40 kontratından sorgulanan canlı USD referans kurları",
      rulesTitle: "Protokol Kuralları",
      ruleNetwork: "Ağ",
      ruleEscrow: "Escrow Motoru",
      ruleWallet: "Cüzdan Katmanı",
      ruleOracle: "Kur Oracle'ı",
      tableTitle: "Kasalar ve Serbest Bırakılan Dilimler",
      colDate: "Tarih",
      colVault: "Kasa / Dilim",
      colAmount: "Tutar (USDC)",
      colType: "Tür",
      colStatus: "Durum",
      colTx: "Doğrulama",
      checkTitle: "Zincir Üzerinde Doğrula",
      checkSubtitle:
        "NestPay'in Stellar Testnet kontratlarını ve açık RPC uç noktalarını doğrudan Stellar Expert üzerinde kontrol edin.",
      reflectorContract: "Reflector Fiat Oracle Kontratı",
      rpcEndpoint: "Soroban Testnet RPC",
      horizonEndpoint: "Horizon Testnet API",
    },
    footer: {
      tagline: "NestPay (nestpay-bridge) · Stellar Testnet Üzerinde Sınır Ötesi Öğrenci Harçlık Köprüsü",
      rights: "Build Your Bridge Hackathon 2026 için geliştirildi",
    },
  },
} as const;

export type Dictionary = (typeof dictionaries)[Locale];

interface LanguageContextValue {
  locale: Locale;
  setLocale: (next: Locale) => void;
  t: Dictionary;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("en");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === "en" || saved === "tr") {
        setLocaleState(saved);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const setLocale = (next: Locale) => {
    setLocaleState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // ignore storage errors
    }
  };

  return React.createElement(
    LanguageContext.Provider,
    {
      value: {
        locale,
        setLocale,
        t: dictionaries[locale],
      },
    },
    children
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }
  return ctx;
}
