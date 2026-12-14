"use client";

import React from "react";
import { HeroSection } from "@/components/landing/HeroSection";
import { HowItWorks } from "@/components/landing/HowItWorks";
import { ForJudges } from "@/components/landing/ForJudges";
import { FaqSection } from "@/components/landing/FaqSection";

export default function HomePage() {
  return (
    <div className="pb-12">
      <HeroSection />
      <HowItWorks />
      <ForJudges />
      <FaqSection />
    </div>
  );
}
