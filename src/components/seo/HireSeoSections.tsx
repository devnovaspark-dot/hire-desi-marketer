"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock,
  Layers,
  ShieldCheck,
  Sparkles,
  Users,
  X,
  Zap,
} from "lucide-react";
import { cn } from "@/lib/utils";
import GhostFibers from "@/components/ui/GhostFibers";
import StarBorder from "@/components/ui/StarBorder";
import {
  SEO_COMPARISON,
  SEO_EXAMPLE_PLANS,
  SEO_FAQS,
  SEO_HERO_CHIPS,
  SEO_INDUSTRIES,
  SEO_PROCESS_STEPS,
  SEO_RULES,
  SEO_SKILLS,
  SEO_TOOLS,
} from "@/data/hire-seo-specialist";

export function SeoHeroSection() {
  return (
    <section className="relative overflow-hidden w-full pt-28 sm:pt-36 lg:pt-40 pb-16 sm:pb-20 lg:pb-24 bg-[#060B22] text-white border-b border-[#FFB020]/20 select-none">
      <GhostFibers
        glowColor="#FFB020"
        lineColor="#FFE082"
        secondaryColor="#E68A00"
        speed={0.4}
        scale={1.05}
        rotation={16}
        rollSpeed={0.12}
        layers={3}
        threads={80}
        density={1.1}
        thickness={1.1}
        flow={0.35}
        particles={0.8}
        sparkle={0.8}
        glow={1.15}
        brightness={1.05}
        vignette={0.3}
        grain={0.05}
        mouseInteraction={true}
        hoverEffect="focus"
        mouseStrength={1}
        pulseOnClick={true}
        className="absolute inset-0 w-full h-full opacity-90 pointer-events-none md:pointer-events-auto"
      />

      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[850px] h-[380px] bg-[#FFB020]/8 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-6 sm:space-y-8">
        <div className="space-y-4 max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-[#FFB020]/30 shadow-2xs">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <span className="text-[10.5px] sm:text-[11px] font-black text-[#FFB020] uppercase tracking-wider">
              Outsource SEO Services to India
            </span>
            <span className="text-white/20 hidden sm:inline">|</span>
            <span className="text-[10.5px] font-semibold text-slate-300 hidden sm:inline">
              Serving USA · Canada · UK · Australia
            </span>
          </div>

          <h1 className="font-display font-black text-3xl sm:text-5xl lg:text-[54px] text-white tracking-tight leading-[1.08]">
            Hire SEO Specialist in India.{" "}
            <span className="bg-gradient-to-r from-[#FFB020] via-[#FFE082] to-[#E68A00] bg-clip-text text-transparent block sm:inline">
              Get Found by People Ready to Buy.
            </span>
          </h1>

          <div className="space-y-1.5 max-w-2xl mx-auto pt-1">
            <p className="font-bold text-slate-200 text-sm sm:text-base">
              Technical, Local, Content and AI Search Help from $8 an Hour
            </p>
            <p className="text-slate-300 text-xs sm:text-sm leading-relaxed font-normal">
              Your customers search on Google before they call. If a competitor shows up first, they
              get that call. Our SEO specialists find what&apos;s holding your pages back, fix it
              and show you every change they make.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3.5 pt-4">
            <StarBorder
              as="a"
              href="#seo-quote"
              radius={9999}
              color="#FFF8E7"
              trailColor="#FFB020"
              backgroundColor="#FFB020"
              textColor="#060B22"
              borderColor="rgba(255, 176, 32, 0.7)"
              sparkle={true}
              glow={1}
              className="px-6 sm:px-8 py-3.5 rounded-full font-black text-xs sm:text-sm uppercase tracking-wider inline-flex items-center gap-2 shadow-xl hover:scale-[1.02] transition-transform"
            >
              <span>Hire an SEO Specialist</span>
              <ArrowRight className="w-4 h-4" />
            </StarBorder>

            <a
              href="#seo-skills"
              className="px-6 sm:px-7 py-3.5 rounded-full bg-white/10 hover:bg-white/15 border border-white/20 text-white font-bold text-xs sm:text-sm transition-all inline-flex items-center gap-2"
            >
              <span>See SEO Skills</span>
            </a>
          </div>

          <p className="text-[11px] sm:text-xs font-bold text-slate-300 pt-2">
            From $8/hr · No Minimum Hours · Tracked Time · No Lock-In
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 max-w-4xl mx-auto pt-2">
          {SEO_HERO_CHIPS.map((chip) => (
            <div
              key={chip.label}
              className="h-full px-4 py-3.5 rounded-2xl bg-white/[0.06] border border-white/15 border-t-2 border-t-[#FFB020]/70 backdrop-blur-md text-left shadow-[0_8px_24px_rgba(0,0,0,0.25)] flex flex-col justify-between"
            >
              <div className="text-[10px] font-black uppercase tracking-wider text-slate-400">
                {chip.label}
              </div>
              <div className="text-sm sm:text-base font-display font-black text-[#FFB020] mt-1">
                {chip.value}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function SeoSkillsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = SEO_SKILLS[activeIndex];
  const counterText = `Skill ${String(activeIndex + 1).padStart(2, "0")} of ${String(
    SEO_SKILLS.length
  ).padStart(2, "0")}`;

  return (
    <section
      id="seo-skills"
      className="py-12 sm:py-16 lg:py-20 bg-[#FAF8F5] text-slate-900 border-b border-[#E2DBD0]"
    >
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#060B22] text-[#FFB020] text-xs font-black uppercase tracking-wider border border-[#FFB020]/30">
            <Sparkles className="w-3.5 h-3.5" />
            <span>01 · What Your SEO Specialist Does</span>
          </div>
          <h2 className="font-display font-black text-2xl sm:text-3xl lg:text-4xl text-[#0B1B3A] tracking-tight">
            Outsource SEO Services by the Skill You Need.
          </h2>
          <p className="text-xs sm:text-base text-slate-600 max-w-2xl mx-auto">
            SEO is several jobs in one. Pick the part your site needs most, or ask one specialist
            to look at everything.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-4 flex flex-col gap-2.5">
            <div className="flex items-center justify-between px-1">
              <span className="text-xs font-black uppercase tracking-wider text-slate-500">
                Choose an SEO skill:
              </span>
              <span className="text-xs font-black text-[#B87A00]">{counterText}</span>
            </div>
            <div className="flex-1 flex flex-col gap-2.5">
              {SEO_SKILLS.map((item, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className={cn(
                      "w-full flex-1 text-left p-3.5 rounded-2xl border cursor-pointer flex items-center justify-between gap-3",
                      isActive
                        ? "bg-[#060B22] text-white border-[#FFB020]/60 shadow-lg"
                        : "bg-white text-[#0B1B3A] border-[#E2DBD0]"
                    )}
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className={cn(
                          "w-7 h-7 rounded-lg text-[11px] font-black flex items-center justify-center shrink-0 border",
                          isActive
                            ? "bg-[#FFB020] text-[#060B22] border-[#FFB020]"
                            : "bg-[#FAF8F5] text-slate-500 border-[#E2DBD0]"
                        )}
                      >
                        0{idx + 1}
                      </span>
                      <div>
                        <div
                          className={cn(
                            "text-[10px] font-black uppercase tracking-wider",
                            isActive ? "text-[#FFB020]" : "text-slate-400"
                          )}
                        >
                          {item.tag}
                        </div>
                        <div className="font-display font-bold text-sm sm:text-base">
                          {item.tabLabel}
                        </div>
                      </div>
                    </div>
                    <ArrowRight
                      className={cn(
                        "w-4 h-4 shrink-0 transition-transform",
                        isActive ? "text-[#FFB020] translate-x-0.5" : "text-slate-400"
                      )}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-8 h-full rounded-3xl skeuo-card-light no-lift p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-200">
              <div>
                <span className="px-2.5 py-1 rounded-md bg-[#060B22] text-[#FFB020] text-[10px] font-black uppercase tracking-wider">
                  {current.tag}
                </span>
                <div className="text-lg font-display font-black text-[#0B1B3A] mt-1.5">
                  {current.tabTitle}
                </div>
              </div>
              <div className="px-3 py-1.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-[11px] font-bold">
                {current.statusLine}
              </div>
            </div>

            <div className="rounded-2xl bg-[#060B22] bg-[radial-gradient(#ffffff14_1px,transparent_1px)] [background-size:16px_16px] p-5 sm:p-6 text-white space-y-4 border border-[#FFB020]/20 shadow-inner relative overflow-hidden">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 relative z-10">
                {current.diagramBoxes.map((box, bIdx) => (
                  <div
                    key={box.title}
                    className="p-3.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.1] border border-white/15 text-center transition-colors shadow-sm"
                  >
                    <div className="text-[9px] font-black text-slate-400 mb-1">
                      0{bIdx + 1}
                    </div>
                    <div className="text-xs font-black text-[#FFB020]">{box.title}</div>
                    <div className="text-[11px] text-slate-300 mt-0.5">{box.subtitle}</div>
                  </div>
                ))}
              </div>
              <div className="text-center pt-1 relative z-10">
                <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#FFB020]/20 border border-[#FFB020]/50 text-xs font-black text-[#FFB020] shadow-[0_0_24px_rgba(255,176,32,0.25)]">
                  <Layers className="w-3.5 h-3.5" />
                  <span>{current.diagramCentre}</span>
                </span>
              </div>
            </div>

            <div className="space-y-3">
              <h3 className="font-display font-black text-xl sm:text-2xl text-[#0B1B3A]">
                {current.h3}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">{current.text}</p>
            </div>

            <div className="space-y-2">
              <div className="text-xs font-black uppercase tracking-wider text-slate-500">
                Work included:
              </div>
              <ul className="space-y-2">
                {current.bullets.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-2.5 text-sm text-[#0B1B3A]">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
              <a
                href="#seo-quote"
                className="btn-luxury-gold btn-shimmer px-6 py-3 rounded-full text-xs font-black uppercase tracking-wider inline-flex items-center gap-2 shadow-md"
              >
                <span>{current.buttonText}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
              <span className="text-xs font-semibold text-slate-500">{current.smallText}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function SeoComparisonSection() {
  const usHire = SEO_COMPARISON.usHire;
  const hdm = SEO_COMPARISON.hdmSpecialist;

  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-white text-slate-900 border-b border-[#E2DBD0]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#060B22] text-[#FFB020] text-xs font-black uppercase tracking-wider border border-[#FFB020]/30">
            <span>Local Salary vs. Hourly SEO</span>
          </div>
          <h2 className="font-display font-black text-2xl sm:text-3xl lg:text-4xl text-[#0B1B3A] tracking-tight">
            One Full-Time SEO Salary or Only the Hours You Use?
          </h2>
          <p className="text-xs sm:text-base text-slate-600 max-w-2xl mx-auto">
            See what full-time SEO help costs in the US and what the same number of hours costs with
            us side by side.
          </p>
        </div>

        {/* Clean Comparison Table with Cross (✗) & Check (✓) Icons */}
        <div className="rounded-3xl border border-[#E2DBD0] bg-white overflow-hidden shadow-lg overflow-x-auto">
          <table className="w-full min-w-[760px] text-left border-collapse">
            <thead>
              <tr className="border-b border-[#E2DBD0]">
                <th className="w-[22%] p-5 bg-[#FAF8F5] text-xs font-black uppercase tracking-wider text-slate-500 align-bottom">
                  Comparison Area
                </th>
                <th className="w-[39%] p-5 bg-rose-50/60 border-l border-[#E2DBD0] align-top">
                  <div className="space-y-1">
                    <span className="inline-block px-2.5 py-0.5 rounded-full bg-rose-100 text-rose-700 text-[10px] font-black uppercase tracking-wider">
                      {usHire.topBadge}
                    </span>
                    <div className="font-display font-black text-lg text-[#0B1B3A]">
                      {usHire.cardLabel}
                    </div>
                    <div className="text-xs font-semibold text-slate-500">
                      {usHire.channelLine}
                    </div>
                  </div>
                </th>
                <th className="w-[39%] p-5 bg-[#060B22] text-white border-l border-[#E2DBD0] align-top">
                  <div className="space-y-1">
                    <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#FFB020] text-[#060B22] text-[10px] font-black uppercase tracking-wider">
                      {hdm.topBadge}
                    </span>
                    <div className="font-display font-black text-lg text-white">
                      {hdm.cardLabel}
                    </div>
                    <div className="text-xs font-semibold text-slate-300">
                      {hdm.channelLine}
                    </div>
                  </div>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2DBD0] text-sm">
              {usHire.boxes.map((uBox, idx) => {
                const hBox = hdm.boxes[idx];
                return (
                  <tr key={uBox.title}>
                    <td className="p-4 sm:px-5 font-display font-bold text-[#0B1B3A] bg-[#FAF8F5]/60">
                      {uBox.title}
                    </td>
                    <td className="p-4 sm:px-5 border-l border-[#E2DBD0]">
                      <div className="flex items-start gap-2.5">
                        <X className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                        <div>
                          <span className="font-bold text-[#0B1B3A]">{uBox.line1}</span>
                          <span className="text-slate-600"> — {uBox.line2}</span>
                        </div>
                      </div>
                    </td>
                    <td className="p-4 sm:px-5 border-l border-[#E2DBD0] bg-[#FAF8F5]/40">
                      <div className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <div>
                          <span className="font-bold text-[#0B1B3A]">{hBox.line1}</span>
                          <span className="text-slate-600"> — {hBox.line2}</span>
                        </div>
                      </div>
                    </td>
                  </tr>
                );
              })}

              <tr>
                <td className="p-4 sm:px-5 font-display font-bold text-[#0B1B3A] bg-[#FAF8F5]/60">
                  Cost Flexibility
                </td>
                <td className="p-4 sm:px-5 border-l border-[#E2DBD0]">
                  <div className="flex items-start gap-2.5">
                    <X className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                    <div>
                      <div className="font-bold text-[#0B1B3A]">{usHire.centre}</div>
                      <div className="text-xs text-slate-600 mt-0.5">{usHire.statusLine}</div>
                    </div>
                  </div>
                </td>
                <td className="p-4 sm:px-5 border-l border-[#E2DBD0] bg-[#FAF8F5]/40">
                  <div className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <div>
                      <div className="font-bold text-[#0B1B3A]">{hdm.centre}</div>
                      <div className="text-xs text-emerald-700 font-semibold mt-0.5">
                        {hdm.statusLine}
                      </div>
                    </div>
                  </div>
                </td>
              </tr>

              <tr>
                <td className="p-4 sm:px-5 font-display font-bold text-[#0B1B3A] bg-[#FAF8F5]/60">
                  Best Fit
                </td>
                <td className="p-4 sm:px-5 border-l border-[#E2DBD0]">
                  <div className="flex items-start gap-2.5 text-slate-700">
                    <X className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                    <span>{usHire.message}</span>
                  </div>
                </td>
                <td className="p-4 sm:px-5 border-l border-[#E2DBD0] bg-[#FAF8F5]/40">
                  <div className="flex items-start gap-2.5 text-[#0B1B3A] font-medium">
                    <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{hdm.message}</span>
                  </div>
                </td>
              </tr>

              {usHire.stats.map((uStat, idx) => {
                const hStat = hdm.stats[idx];
                return (
                  <tr key={uStat.label}>
                    <td className="p-4 sm:px-5 font-display font-bold text-[#0B1B3A] bg-[#FAF8F5]/60">
                      {uStat.label}
                    </td>
                    <td className="p-4 sm:px-5 border-l border-[#E2DBD0]">
                      <div className="flex items-center gap-2.5">
                        <X className="w-4 h-4 text-rose-600 shrink-0" />
                        <div>
                          <span className="font-display font-black text-lg text-rose-600 tabular-nums mr-2">
                            {uStat.value}
                          </span>
                          <span className="text-xs text-slate-600">{uStat.note}</span>
                        </div>
                      </div>
                    </td>
                    <td className="p-4 sm:px-5 border-l border-[#E2DBD0] bg-[#FAF8F5]/40">
                      <div className="flex items-center gap-2.5">
                        <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                        <div>
                          <span className="font-display font-black text-lg text-[#0B1B3A] tabular-nums mr-2">
                            {hStat.value}
                          </span>
                          <span className="text-xs text-slate-600">{hStat.note}</span>
                        </div>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
            <tfoot>
              <tr className="border-t border-[#E2DBD0] bg-[#FAF8F5]">
                <td className="p-5" />
                <td className="p-5 border-l border-[#E2DBD0] align-bottom">
                  <div className="space-y-3">
                    <p className="text-xs text-slate-600">{usHire.bottomText}</p>
                    <a
                      href="#seo-quote"
                      className="px-5 py-2.5 rounded-full bg-[#0B1B3A] text-white text-xs font-black uppercase tracking-wider inline-flex items-center gap-1.5"
                    >
                      <span>{usHire.buttonText}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </td>
                <td className="p-5 border-l border-[#E2DBD0] align-bottom">
                  <div className="space-y-3">
                    <p className="text-xs text-slate-600">{hdm.bottomText}</p>
                    <a
                      href="#seo-quote"
                      className="btn-luxury-gold btn-shimmer px-5 py-2.5 rounded-full text-xs font-black uppercase tracking-wider inline-flex items-center gap-1.5"
                    >
                      <span>{hdm.buttonText}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    </section>
  );
}

export function SeoToolsSection() {
  return (
    <section className="py-12 sm:py-16 bg-[#060B22] text-white border-b border-white/10">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/10 text-[#FFB020] text-xs font-black uppercase tracking-wider border border-[#FFB020]/30">
            <span>02 · SEO Tools</span>
          </div>
          <h2 className="font-display font-black text-2xl sm:text-3xl lg:text-4xl text-white tracking-tight">
            The Tools Your SEO Specialist Works With.
          </h2>
          <p className="text-xs sm:text-base text-slate-300">
            Tools show where the problems are. A person still has to decide what to fix first and
            do the work.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          {SEO_TOOLS.map((tool) => (
            <div
              key={tool.name}
              className="h-full p-4 sm:p-5 rounded-2xl bg-gradient-to-b from-white/[0.07] to-white/[0.02] hover:from-white/[0.11] hover:to-white/[0.04] border border-white/15 hover:border-[#FFB020]/50 transition-all shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] flex flex-col justify-between gap-2"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-[10px] font-black uppercase tracking-wider text-[#FFB020]">
                  {tool.category}
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0" />
              </div>
              <div className="text-sm sm:text-base font-display font-bold text-white">
                {tool.name}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function SeoIndustriesSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const current = SEO_INDUSTRIES[activeIdx];
  const counterText = `Industry ${String(activeIdx + 1).padStart(2, "0")} of ${String(
    SEO_INDUSTRIES.length
  ).padStart(2, "0")}`;

  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-[#FAF8F5] text-slate-900 border-b border-[#E2DBD0]">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#060B22] text-[#FFB020] text-xs font-black uppercase tracking-wider border border-[#FFB020]/30">
            <span>03 · SEO by Industry</span>
          </div>
          <h2 className="font-display font-black text-2xl sm:text-3xl lg:text-4xl text-[#0B1B3A] tracking-tight">
            Know What Your Customers Type Into Google.
          </h2>
          <p className="text-xs sm:text-base text-slate-600 max-w-2xl mx-auto">
            Good SEO starts with the right search. Here&apos;s an example for each industry and the
            pages we&apos;d build around it.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2">
          {SEO_INDUSTRIES.map((ind, idx) => (
            <button
              key={ind.id}
              type="button"
              onClick={() => {
                setActiveIdx(idx);
                setExpanded(false);
              }}
              className={cn(
                "px-3.5 py-2 rounded-full text-xs font-extrabold transition-all cursor-pointer border",
                idx === activeIdx
                  ? "bg-[#060B22] text-[#FFB020] border-[#FFB020]/60 shadow-sm"
                  : "bg-white text-slate-700 border-[#E2DBD0] hover:border-[#FFB020]/50"
              )}
            >
              {ind.tabLabel}
            </button>
          ))}
        </div>

        <div className="max-w-5xl mx-auto rounded-3xl skeuo-card-light no-lift p-6 sm:p-8 space-y-6 border-t-4 border-t-[#FFB020]">
          <div className="flex flex-wrap items-center justify-between gap-2 p-4 rounded-2xl bg-[#060B22] text-white">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-2.5 py-1 rounded-md bg-[#FFB020] text-[#060B22] text-[10px] font-black uppercase tracking-wider">
                {current.tag}
              </span>
              <span className="px-2.5 py-1 rounded-md bg-white/10 text-emerald-300 border border-emerald-400/30 text-[10px] font-black">
                {current.badge}
              </span>
            </div>
            <span className="text-xs font-black text-[#FFB020]">{counterText}</span>
          </div>

          <div className="space-y-2.5">
            <h3 className="font-display font-black text-xl sm:text-2xl text-[#0B1B3A]">
              {current.h3}
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">{current.text}</p>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700">
              <ShieldCheck className="w-4 h-4" />
              <span>{current.trustLine}</span>
            </div>
          </div>

          <div className="space-y-3">
            <div className="text-xs font-black uppercase tracking-wider text-slate-500">
              SEO work to start with:
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {current.items.map((item) => (
                <div
                  key={item}
                  className="p-3.5 rounded-2xl bg-white border border-[#E2DBD0] text-xs font-bold text-[#0B1B3A] flex items-start gap-2"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#FFB020] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </div>
              ))}
              {expanded &&
                current.moreItems.map((item) => (
                  <div
                    key={item}
                    className="p-3.5 rounded-2xl bg-white border border-[#E2DBD0] text-xs font-bold text-[#0B1B3A] flex items-start gap-2"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <button
                type="button"
                onClick={() => setExpanded((v) => !v)}
                className="text-xs font-black text-[#B87A00] hover:text-[#0B1B3A] cursor-pointer"
              >
                {expanded ? "Show Less" : "See More (+3)"}
              </button>
              <a
                href="#seo-quote"
                className="btn-luxury-gold btn-shimmer px-6 py-2.5 rounded-full text-xs font-black uppercase tracking-wider inline-flex items-center gap-2"
              >
                <span>{current.buttonText}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function SeoProcessSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const step = SEO_PROCESS_STEPS[activeIdx];

  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-white text-slate-900 border-b border-[#E2DBD0]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#060B22] text-[#FFB020] text-xs font-black uppercase tracking-wider border border-[#FFB020]/30">
            <Clock className="w-3.5 h-3.5" />
            <span>04 · How SEO Work Runs</span>
          </div>
          <h2 className="font-display font-black text-2xl sm:text-3xl lg:text-4xl text-[#0B1B3A] tracking-tight">
            How Your SEO Specialist Works, Step by Step.
          </h2>
          <p className="text-xs sm:text-base text-slate-600 max-w-2xl mx-auto">
            SEO shouldn&apos;t feel like a mystery. You see the plan, the changes and the reasons
            behind them.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2">
          {SEO_PROCESS_STEPS.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setActiveIdx(idx)}
              className={cn(
                "px-4 py-2 rounded-full text-xs font-extrabold transition-all cursor-pointer border",
                idx === activeIdx
                  ? "bg-[#060B22] text-[#FFB020] border-[#FFB020]/60 shadow-sm"
                  : "bg-[#FAF8F5] text-slate-700 border-[#E2DBD0] hover:border-[#FFB020]/50"
              )}
            >
              {String(idx + 1).padStart(2, "0")}. {s.tabLabel}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-7 h-full rounded-3xl skeuo-card-light no-lift p-6 sm:p-8 flex flex-col justify-between space-y-5">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="px-3 py-1 rounded-full bg-[#060B22] text-[#FFB020] text-xs font-black uppercase tracking-wider">
                  {step.stepLabel}
                </span>
                <span className="text-xs font-black text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full">
                  {step.duration} · {step.cardLine}
                </span>
              </div>
              <h3 className="font-display font-black text-xl sm:text-2xl text-[#0B1B3A]">
                {step.h3}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">{step.text}</p>
              <div className="space-y-2 pt-1">
                <div className="text-xs font-black uppercase tracking-wider text-slate-500">
                  What happens:
                </div>
                <ul className="space-y-2">
                  {step.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2 text-sm text-[#0B1B3A]">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="space-y-3 pt-4 border-t border-slate-200">
              <div className="text-xs font-bold text-[#B87A00]">{step.highlightBar}</div>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <a
                  href="#seo-quote"
                  className="btn-luxury-gold btn-shimmer px-6 py-2.5 rounded-full text-xs font-black uppercase tracking-wider inline-flex items-center gap-2"
                >
                  <span>{step.buttonText}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
                <span className="text-xs text-slate-500">{step.smallText}</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-3xl bg-gradient-to-b from-[#0E1944] to-[#060B22] border border-[#FFB020]/30 p-6 sm:p-8 text-white flex flex-col justify-between space-y-5 shadow-xl">
            <div className="space-y-1">
              <div className="text-[11px] font-black uppercase tracking-wider text-[#FFB020]">
                Your SEO Specialist · Step {String(activeIdx + 1).padStart(2, "0")} Active · Work you can see
              </div>
              <h4 className="font-display font-bold text-xl text-white">
                {step.sidePanelTitle}
              </h4>
            </div>

            <div className="space-y-3 flex-1 flex flex-col justify-center">
              {step.sidePanelBoxes.map((box, bIdx) => (
                <div
                  key={box.title}
                  className="p-3.5 rounded-2xl bg-white/[0.06] border border-white/15 flex items-center justify-between gap-3"
                >
                  <span className="font-display font-bold text-sm text-[#FFB020] inline-flex items-center gap-2">
                    <span className="w-5 h-5 rounded-md bg-[#FFB020]/15 border border-[#FFB020]/30 text-[10px] font-black flex items-center justify-center">
                      0{bIdx + 1}
                    </span>
                    <span>{box.title}</span>
                  </span>
                  <span className="text-xs text-slate-300">{box.subtitle}</span>
                </div>
              ))}
            </div>

            <div className="pt-3 border-t border-white/10 text-xs font-bold text-emerald-400 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>{step.sidePanelFooter}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function SeoExamplePlansSection() {
  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-[#FAF8F5] text-slate-900 border-b border-[#E2DBD0]">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#060B22] text-[#FFB020] text-xs font-black uppercase tracking-wider border border-[#FFB020]/30">
            <Users className="w-3.5 h-3.5" />
            <span>06 · Example Plans</span>
          </div>
          <h2 className="font-display font-black text-2xl sm:text-3xl lg:text-4xl text-[#0B1B3A] tracking-tight">
            Where Would an SEO Specialist Start on Your Site?
          </h2>
          <p className="text-xs sm:text-base text-slate-600 max-w-2xl mx-auto">
            It depends on the problem. These four sample plans show how the first weeks change from
            site to site.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          {SEO_EXAMPLE_PLANS.map((plan) => (
            <div
              key={plan.id}
              className="h-full rounded-3xl skeuo-card-light no-lift p-6 sm:p-7 flex flex-col justify-between space-y-5 border-t-4 border-t-[#FFB020]"
            >
              <div className="space-y-4 flex-1 flex flex-col">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded bg-[#060B22] text-[#FFB020] text-[10px] font-black uppercase tracking-wider">
                      {plan.cardLabel}
                    </span>
                    <span className="text-xs font-bold text-slate-500">{plan.cardLine}</span>
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full bg-amber-100 text-[#0B1B3A] text-[10px] font-black uppercase tracking-wider">
                    {plan.cardBadge}
                  </span>
                </div>

                <div className="flex-1">
                  <h3 className="font-display font-black text-xl text-[#0B1B3A]">{plan.h3}</h3>
                  <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">{plan.text}</p>
                </div>

                <div className="grid grid-cols-3 gap-2.5 pt-2">
                  {plan.tiles.map((tile) => (
                    <div
                      key={tile.label}
                      className="p-3 rounded-2xl bg-[#FAF8F5] border border-[#E2DBD0] text-center flex flex-col justify-center min-h-[64px]"
                    >
                      <div className="text-xs sm:text-sm font-display font-black text-[#0B1B3A]">
                        {tile.value}
                      </div>
                      <div className="text-[10px] font-semibold text-slate-500 mt-0.5">
                        {tile.label}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="space-y-1.5 pt-1 lg:min-h-[82px]">
                  <div className="text-[11px] font-black uppercase tracking-wider text-slate-500">
                    Skills in this plan:
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {plan.roles.map((role) => (
                      <span
                        key={role}
                        className="px-2.5 py-1 rounded-lg bg-white border border-[#E2DBD0] text-xs font-bold text-[#0B1B3A]"
                      >
                        {role}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-200 flex items-center justify-between gap-3 mt-auto">
                <a
                  href="#seo-quote"
                  className="btn-luxury-gold btn-shimmer px-5 py-2.5 rounded-full text-xs font-black uppercase tracking-wider inline-flex items-center gap-1.5"
                >
                  <span>{plan.buttonText}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
                <Link
                  href="/#work"
                  className="text-xs font-bold text-slate-500 hover:text-[#0B1B3A]"
                >
                  See Case Studies →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function SeoRulesSection() {
  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-white text-slate-900 border-b border-[#E2DBD0]">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#060B22] text-[#FFB020] text-xs font-black uppercase tracking-wider border border-[#FFB020]/30">
            <Zap className="w-3.5 h-3.5" />
            <span>Our 4 SEO Rules</span>
          </div>
          <h2 className="font-display font-black text-2xl sm:text-3xl lg:text-4xl text-[#0B1B3A] tracking-tight">
            SEO Work You Can Check for Yourself.
          </h2>
          <p className="text-xs sm:text-base text-slate-600 max-w-2xl mx-auto">
            Google says no one can guarantee a #1 ranking, and we agree. Here&apos;s what we do
            promise.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
          {SEO_RULES.map((rule) => (
            <div
              key={rule.id}
              className="h-full rounded-3xl skeuo-card-light no-lift p-6 flex flex-col justify-between space-y-5 border-t-4 border-t-[#FFB020]"
            >
              <div className="space-y-3 flex-1 flex flex-col">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-black uppercase tracking-wider text-[#B87A00]">
                    {rule.panelLabel}
                  </span>
                  <span className="px-2 py-0.5 rounded bg-[#060B22] text-[#FFB020] text-[10px] font-black shrink-0">
                    {rule.tag}
                  </span>
                </div>
                <h3 className="font-display font-black text-lg text-[#0B1B3A]">{rule.title}</h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed flex-1">
                  {rule.panelText}
                </p>
                <div className="space-y-1.5 pt-2 mt-auto">
                  {rule.facts.map((f) => (
                    <div
                      key={f.label}
                      className="flex items-center justify-between gap-2 text-xs px-3 py-2.5 rounded-xl bg-white border border-[#E2DBD0] min-h-[42px]"
                    >
                      <span className="text-slate-500 font-semibold shrink-0">{f.label}</span>
                      <span className="font-black text-[#0B1B3A] text-right leading-tight">{f.value}</span>
                    </div>
                  ))}
                </div>
              </div>

              <a
                href="#seo-quote"
                className="w-full justify-center px-4 py-2.5 rounded-full bg-[#060B22] text-[#FFB020] hover:bg-[#0B1B3A] text-xs font-black uppercase tracking-wider inline-flex items-center gap-1.5 transition-colors mt-auto"
              >
                <span>{rule.buttonText}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function SeoFaqSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-[#FAF8F5] text-slate-900 border-b border-[#E2DBD0]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-4 space-y-5 lg:sticky lg:top-28">
            <div className="space-y-2.5">
              <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#060B22] text-[#FFB020] text-xs font-black uppercase tracking-wider border border-[#FFB020]/30">
                <span>SEO Questions</span>
              </div>
              <h2 className="font-display font-black text-2xl sm:text-3xl text-[#0B1B3A] tracking-tight">
                Frequently Asked Questions
              </h2>
              <p className="text-xs sm:text-sm text-slate-600">
                What to know before you hire SEO help in India.
              </p>
            </div>

            <div className="rounded-3xl skeuo-card-dark no-lift p-6 text-white space-y-4">
              <h3 className="font-display font-bold text-lg text-[#FFB020]">
                Want an answer about your own site?
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                General advice only goes so far. Send us your URL and your question, and an SEO
                specialist will take a look.
              </p>
              <ul className="space-y-2 text-xs text-slate-200">
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Answered by someone who does SEO</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>No need to book a call</span>
                </li>
              </ul>
              <a
                href="#seo-quote"
                className="btn-luxury-gold btn-shimmer w-full justify-center px-5 py-2.5 rounded-full text-xs font-black uppercase tracking-wider inline-flex items-center gap-2"
              >
                <span>Send Us Your URL</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-8 space-y-3">
            {SEO_FAQS.map((faq, idx) => {
              const isOpen = openIdx === idx;
              return (
                <div
                  key={faq.question}
                  className={cn(
                    "rounded-2xl bg-white border overflow-hidden transition-all",
                    isOpen
                      ? "border-[#FFB020]/70 shadow-md"
                      : "border-[#E2DBD0] shadow-2xs hover:border-[#FFB020]/40"
                  )}
                >
                  <button
                    type="button"
                    onClick={() => setOpenIdx(isOpen ? null : idx)}
                    className="w-full text-left p-5 flex items-center justify-between gap-4 cursor-pointer hover:bg-[#FAF8F5] transition-colors"
                  >
                    <span className="font-display font-bold text-sm sm:text-base text-[#0B1B3A]">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={cn(
                        "w-4 h-4 text-[#B87A00] shrink-0 transition-transform duration-200",
                        isOpen && "rotate-180"
                      )}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
