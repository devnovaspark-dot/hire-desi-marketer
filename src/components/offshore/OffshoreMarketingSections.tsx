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
  OFFSHORE_COMPARISON,
  OFFSHORE_EXAMPLE_SETUPS,
  OFFSHORE_FAQS,
  OFFSHORE_HERO_CHIPS,
  OFFSHORE_INDUSTRIES,
  OFFSHORE_PILLARS,
  OFFSHORE_PROCESS_STEPS,
  OFFSHORE_ROLES,
  OFFSHORE_TOUCH_TOOLS,
} from "@/data/offshore-marketing";

export function OffshoreHeroSection() {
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
              Offshore Digital Marketing Services
            </span>
            <span className="text-white/20 hidden sm:inline">|</span>
            <span className="text-[10.5px] font-semibold text-slate-300 hidden sm:inline">
              Serving USA · Canada · UK · Australia
            </span>
          </div>

          <h1 className="font-display font-black text-3xl sm:text-5xl lg:text-[54px] text-white tracking-tight leading-[1.08]">
            Offshore Marketing Services in India.{" "}
            <span className="bg-gradient-to-r from-[#FFB020] via-[#FFE082] to-[#E68A00] bg-clip-text text-transparent block sm:inline">
              Your Hours, Your Team, Lower Cost.
            </span>
          </h1>

          <div className="space-y-1.5 max-w-2xl mx-auto pt-1">
            <p className="font-bold text-slate-200 text-sm sm:text-base">
              Full-Time Marketers in Bhubaneswar Who Work as Part of Your Company
            </p>
            <p className="text-slate-300 text-xs sm:text-sm leading-relaxed font-normal">
              Hiring marketers at home is slow and expensive. We give you trained people in India who
              share part of your workday, join your chat and stay on your account. Three full-time
              marketers cost $2,400 a month.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3.5 pt-4">
            <StarBorder
              as="a"
              href="#offshore-quote"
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
              <span>Build My Offshore Team</span>
              <ArrowRight className="w-4 h-4" />
            </StarBorder>

            <a
              href="#offshore-roles"
              className="px-6 sm:px-7 py-3.5 rounded-full bg-white/10 hover:bg-white/15 border border-white/20 text-white font-bold text-xs sm:text-sm transition-all inline-flex items-center gap-2"
            >
              <span>See the Roles</span>
            </a>
          </div>

          <p className="text-[11px] sm:text-xs font-bold text-slate-300 pt-2">
            240+ In-House Marketers · Clients in 8+ Countries · Squads Ready in 7 Days · No Lock-In
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 max-w-4xl mx-auto pt-2">
          {OFFSHORE_HERO_CHIPS.map((chip) => (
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

export function OffshoreRolesSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = OFFSHORE_ROLES[activeIndex];
  const counterText = `Role ${String(activeIndex + 1).padStart(2, "0")} of ${String(
    OFFSHORE_ROLES.length
  ).padStart(2, "0")}`;

  return (
    <section
      id="offshore-roles"
      className="py-12 sm:py-16 lg:py-20 bg-[#FAF8F5] text-slate-900 border-b border-[#E2DBD0]"
    >
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#060B22] text-[#FFB020] text-xs font-black uppercase tracking-wider border border-[#FFB020]/30">
            <Sparkles className="w-3.5 h-3.5" />
            <span>01 · Roles You Can Hire</span>
          </div>
          <h2 className="font-display font-black text-2xl sm:text-3xl lg:text-4xl text-[#0B1B3A] tracking-tight">
            Build Your Offshore Digital Marketing Team in India.
          </h2>
          <p className="text-xs sm:text-base text-slate-600 max-w-2xl mx-auto">
            Choose the people you&apos;re missing. Start with one role for a few hours, or put
            three, five or seven together as a squad.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-4 flex flex-col gap-2.5">
            <div className="flex items-center justify-between px-1">
              <span className="text-xs font-black uppercase tracking-wider text-slate-500">
                Choose a role:
              </span>
              <span className="text-xs font-black text-[#B87A00]">{counterText}</span>
            </div>
            <div className="flex-1 flex flex-col gap-2.5">
              {OFFSHORE_ROLES.map((item, idx) => {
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
                What they handle:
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
                href="#offshore-quote"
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

export function OffshoreComparisonSection() {
  const local = OFFSHORE_COMPARISON.local;
  const squad = OFFSHORE_COMPARISON.squad;

  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-white text-slate-900 border-b border-[#E2DBD0]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#060B22] text-[#FFB020] text-xs font-black uppercase tracking-wider border border-[#FFB020]/30">
            <span>Local Hire vs. Offshore Squad</span>
          </div>
          <h2 className="font-display font-black text-2xl sm:text-3xl lg:text-4xl text-[#0B1B3A] tracking-tight">
            The Same Budget Goes a Lot Further Offshore.
          </h2>
          <p className="text-xs sm:text-base text-slate-600 max-w-2xl mx-auto">
            Compare one marketing manager in the US with a three-person squad in India side by side.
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
                      {local.topBadge}
                    </span>
                    <div className="font-display font-black text-lg text-[#0B1B3A]">
                      {local.cardLabel}
                    </div>
                    <div className="text-xs font-semibold text-slate-500">
                      {local.channelLine}
                    </div>
                  </div>
                </th>
                <th className="w-[39%] p-5 bg-[#060B22] text-white border-l border-[#E2DBD0] align-top">
                  <div className="space-y-1">
                    <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#FFB020] text-[#060B22] text-[10px] font-black uppercase tracking-wider">
                      {squad.topBadge}
                    </span>
                    <div className="font-display font-black text-lg text-white">
                      {squad.cardLabel}
                    </div>
                    <div className="text-xs font-semibold text-slate-300">
                      {squad.channelLine}
                    </div>
                  </div>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2DBD0] text-sm">
              {local.boxes.map((lBox, idx) => {
                const sBox = squad.boxes[idx];
                return (
                  <tr key={lBox.title}>
                    <td className="p-4 sm:px-5 font-display font-bold text-[#0B1B3A] bg-[#FAF8F5]/60">
                      {lBox.title}
                    </td>
                    <td className="p-4 sm:px-5 border-l border-[#E2DBD0]">
                      <div className="flex items-start gap-2.5">
                        <X className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                        <div>
                          <span className="font-bold text-[#0B1B3A]">{lBox.line1}</span>
                          <span className="text-slate-600"> — {lBox.line2}</span>
                        </div>
                      </div>
                    </td>
                    <td className="p-4 sm:px-5 border-l border-[#E2DBD0] bg-[#FAF8F5]/40">
                      <div className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <div>
                          <span className="font-bold text-[#0B1B3A]">{sBox.line1}</span>
                          <span className="text-slate-600"> — {sBox.line2}</span>
                        </div>
                      </div>
                    </td>
                  </tr>
                );
              })}

              <tr>
                <td className="p-4 sm:px-5 font-display font-bold text-[#0B1B3A] bg-[#FAF8F5]/60">
                  Team Structure
                </td>
                <td className="p-4 sm:px-5 border-l border-[#E2DBD0]">
                  <div className="flex items-start gap-2.5">
                    <X className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                    <div>
                      <div className="font-bold text-[#0B1B3A]">{local.centre}</div>
                      <div className="text-xs text-slate-600 mt-0.5">{local.statusLine}</div>
                    </div>
                  </div>
                </td>
                <td className="p-4 sm:px-5 border-l border-[#E2DBD0] bg-[#FAF8F5]/40">
                  <div className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <div>
                      <div className="font-bold text-[#0B1B3A]">{squad.centre}</div>
                      <div className="text-xs text-emerald-700 font-semibold mt-0.5">
                        {squad.statusLine}
                      </div>
                    </div>
                  </div>
                </td>
              </tr>

              <tr>
                <td className="p-4 sm:px-5 font-display font-bold text-[#0B1B3A] bg-[#FAF8F5]/60">
                  Daily Output
                </td>
                <td className="p-4 sm:px-5 border-l border-[#E2DBD0]">
                  <div className="flex items-start gap-2.5 text-slate-700">
                    <X className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                    <span>{local.message}</span>
                  </div>
                </td>
                <td className="p-4 sm:px-5 border-l border-[#E2DBD0] bg-[#FAF8F5]/40">
                  <div className="flex items-start gap-2.5 text-[#0B1B3A] font-medium">
                    <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{squad.message}</span>
                  </div>
                </td>
              </tr>

              {local.stats.map((lStat, idx) => {
                const sStat = squad.stats[idx];
                return (
                  <tr key={lStat.label}>
                    <td className="p-4 sm:px-5 font-display font-bold text-[#0B1B3A] bg-[#FAF8F5]/60">
                      {lStat.label}
                    </td>
                    <td className="p-4 sm:px-5 border-l border-[#E2DBD0]">
                      <div className="flex items-center gap-2.5">
                        <X className="w-4 h-4 text-rose-600 shrink-0" />
                        <div>
                          <span className="font-display font-black text-lg text-rose-600 tabular-nums mr-2">
                            {lStat.value}
                          </span>
                          <span className="text-xs text-slate-600">{lStat.note}</span>
                        </div>
                      </div>
                    </td>
                    <td className="p-4 sm:px-5 border-l border-[#E2DBD0] bg-[#FAF8F5]/40">
                      <div className="flex items-center gap-2.5">
                        <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                        <div>
                          <span className="font-display font-black text-lg text-[#0B1B3A] tabular-nums mr-2">
                            {sStat.value}
                          </span>
                          <span className="text-xs text-slate-600">{sStat.note}</span>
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
                    <p className="text-xs text-slate-600">{local.bottomText}</p>
                    <a
                      href="#offshore-quote"
                      className="px-5 py-2.5 rounded-full bg-[#0B1B3A] text-white text-xs font-black uppercase tracking-wider inline-flex items-center gap-1.5"
                    >
                      <span>{local.buttonText}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </td>
                <td className="p-5 border-l border-[#E2DBD0] align-bottom">
                  <div className="space-y-3">
                    <p className="text-xs text-slate-600">{squad.bottomText}</p>
                    <a
                      href="#offshore-quote"
                      className="btn-luxury-gold btn-shimmer px-5 py-2.5 rounded-full text-xs font-black uppercase tracking-wider inline-flex items-center gap-1.5"
                    >
                      <span>{squad.buttonText}</span>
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

export function OffshoreTouchToolsSection() {
  return (
    <section className="py-12 sm:py-16 bg-[#060B22] text-white border-b border-white/10">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/10 text-[#FFB020] text-xs font-black uppercase tracking-wider border border-[#FFB020]/30">
            <span>02 · How We Stay in Touch</span>
          </div>
          <h2 className="font-display font-black text-2xl sm:text-3xl lg:text-4xl text-white tracking-tight">
            Your Offshore Team Is One Message Away.
          </h2>
          <p className="text-xs sm:text-base text-slate-300">
            Distance only becomes a problem when you can&apos;t see the work. These are the tools
            we use to keep it in front of you.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
          {OFFSHORE_TOUCH_TOOLS.map((tool) => (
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

export function OffshoreIndustriesSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const current = OFFSHORE_INDUSTRIES[activeIdx];
  const counterText = `Industry ${String(activeIdx + 1).padStart(2, "0")} of ${String(
    OFFSHORE_INDUSTRIES.length
  ).padStart(2, "0")}`;

  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-[#FAF8F5] text-slate-900 border-b border-[#E2DBD0]">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#060B22] text-[#FFB020] text-xs font-black uppercase tracking-wider border border-[#FFB020]/30">
            <span>03 · Industries</span>
          </div>
          <h2 className="font-display font-black text-2xl sm:text-3xl lg:text-4xl text-[#0B1B3A] tracking-tight">
            Offshore Digital Marketing Services for Your Kind of Business.
          </h2>
          <p className="text-xs sm:text-base text-slate-600 max-w-2xl mx-auto">
            The first roles you need depend on how your customers buy. Here&apos;s who we&apos;d
            bring in first for each industry.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2">
          {OFFSHORE_INDUSTRIES.map((ind, idx) => (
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
              <span className="px-2.5 py-1 rounded-md bg-white/10 text-emerald-300 border border-emerald-400/30 text-[10px] font-black uppercase tracking-wider">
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
              First jobs for your team:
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
                href="#offshore-quote"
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

export function OffshoreProcessSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const step = OFFSHORE_PROCESS_STEPS[activeIdx];

  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-white text-slate-900 border-b border-[#E2DBD0]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#060B22] text-[#FFB020] text-xs font-black uppercase tracking-wider border border-[#FFB020]/30">
            <Clock className="w-3.5 h-3.5" />
            <span>04 · Getting Started</span>
          </div>
          <h2 className="font-display font-black text-2xl sm:text-3xl lg:text-4xl text-[#0B1B3A] tracking-tight">
            Your Offshore Marketing Team, Up and Running in 7 Days.
          </h2>
          <p className="text-xs sm:text-base text-slate-600 max-w-2xl mx-auto">
            You don&apos;t have to set up a company in India or handle payroll there. We employ the
            team, and you direct the work.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2">
          {OFFSHORE_PROCESS_STEPS.map((s, idx) => (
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
                  What you get:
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
                  href="#offshore-quote"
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
                Your Offshore Team · Step {String(activeIdx + 1).padStart(2, "0")} Active · Ready in 7 days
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

export function OffshoreExampleSetupsSection() {
  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-[#FAF8F5] text-slate-900 border-b border-[#E2DBD0]">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#060B22] text-[#FFB020] text-xs font-black uppercase tracking-wider border border-[#FFB020]/30">
            <Users className="w-3.5 h-3.5" />
            <span>06 · Example Setups</span>
          </div>
          <h2 className="font-display font-black text-2xl sm:text-3xl lg:text-4xl text-[#0B1B3A] tracking-tight">
            What an Offshore Marketing Team Looks Like in Your Country.
          </h2>
          <p className="text-xs sm:text-base text-slate-600 max-w-2xl mx-auto">
            Four sample setups for four countries we serve. Use them as a starting point for your
            own.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          {OFFSHORE_EXAMPLE_SETUPS.map((setup) => (
            <div
              key={setup.id}
              className="h-full rounded-3xl skeuo-card-light no-lift p-6 sm:p-7 flex flex-col justify-between space-y-5 border-t-4 border-t-[#FFB020]"
            >
              <div className="space-y-4 flex-1 flex flex-col">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded bg-[#060B22] text-[#FFB020] text-[10px] font-black uppercase tracking-wider">
                      {setup.cardLabel}
                    </span>
                    <span className="text-xs font-bold text-slate-500">{setup.cardLine}</span>
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full bg-amber-100 text-[#0B1B3A] text-[10px] font-black uppercase tracking-wider">
                    {setup.cardBadge}
                  </span>
                </div>

                <div className="flex-1">
                  <h3 className="font-display font-black text-xl text-[#0B1B3A]">{setup.h3}</h3>
                  <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">{setup.text}</p>
                </div>

                <div className="grid grid-cols-3 gap-2.5 pt-2">
                  {setup.tiles.map((tile) => (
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
                    Roles in this setup:
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {setup.roles.map((role) => (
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
                  href="#offshore-quote"
                  className="btn-luxury-gold btn-shimmer px-5 py-2.5 rounded-full text-xs font-black uppercase tracking-wider inline-flex items-center gap-1.5"
                >
                  <span>{setup.buttonText}</span>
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

export function OffshorePillarsSection() {
  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-white text-slate-900 border-b border-[#E2DBD0]">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#060B22] text-[#FFB020] text-xs font-black uppercase tracking-wider border border-[#FFB020]/30">
            <Zap className="w-3.5 h-3.5" />
            <span>The 4 Things Clients Worry About</span>
          </div>
          <h2 className="font-display font-black text-2xl sm:text-3xl lg:text-4xl text-[#0B1B3A] tracking-tight">
            We&apos;ve Planned for the Hard Parts of Going Offshore.
          </h2>
          <p className="text-xs sm:text-base text-slate-600 max-w-2xl mx-auto">
            Time zones, quality, safety and hidden costs. Here&apos;s how we deal with each one.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
          {OFFSHORE_PILLARS.map((pillar) => (
            <div
              key={pillar.id}
              className="h-full rounded-3xl skeuo-card-light no-lift p-6 flex flex-col justify-between space-y-5 border-t-4 border-t-[#FFB020]"
            >
              <div className="space-y-3 flex-1 flex flex-col">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-black uppercase tracking-wider text-[#B87A00]">
                    {pillar.panelLabel}
                  </span>
                  <span className="px-2 py-0.5 rounded bg-[#060B22] text-[#FFB020] text-[10px] font-black shrink-0">
                    {pillar.tag}
                  </span>
                </div>
                <h3 className="font-display font-black text-lg text-[#0B1B3A]">{pillar.title}</h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed flex-1">
                  {pillar.panelText}
                </p>
                <div className="space-y-1.5 pt-2 mt-auto">
                  {pillar.facts.map((f) => (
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
                href="#offshore-quote"
                className="w-full justify-center px-4 py-2.5 rounded-full bg-[#060B22] text-[#FFB020] hover:bg-[#0B1B3A] text-xs font-black uppercase tracking-wider inline-flex items-center gap-1.5 transition-colors mt-auto"
              >
                <span>{pillar.buttonText}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function OffshoreFaqSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-[#FAF8F5] text-slate-900 border-b border-[#E2DBD0]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-4 space-y-5 lg:sticky lg:top-28">
            <div className="space-y-2.5">
              <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#060B22] text-[#FFB020] text-xs font-black uppercase tracking-wider border border-[#FFB020]/30">
                <span>Before You Hire</span>
              </div>
              <h2 className="font-display font-black text-2xl sm:text-3xl text-[#0B1B3A] tracking-tight">
                Frequently Asked Questions
              </h2>
              <p className="text-xs sm:text-sm text-slate-600">
                Questions we hear from business owners who are thinking about hiring in India.
              </p>
            </div>

            <div className="rounded-3xl skeuo-card-dark no-lift p-6 text-white space-y-4">
              <h3 className="font-display font-bold text-lg text-[#FFB020]">
                Not sure offshore is right for you?
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Describe your situation, and we&apos;ll give you a straight answer. If a local hire
                makes more sense, we&apos;ll tell you.
              </p>
              <ul className="space-y-2 text-xs text-slate-200">
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Speak to someone who runs client work</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Meet the team before you decide</span>
                </li>
              </ul>
              <a
                href="#offshore-quote"
                className="btn-luxury-gold btn-shimmer w-full justify-center px-5 py-2.5 rounded-full text-xs font-black uppercase tracking-wider inline-flex items-center gap-2"
              >
                <span>Ask Us First</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-8 space-y-3">
            {OFFSHORE_FAQS.map((faq, idx) => {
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

export function OffshoreReadyCtaSection() {
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || submitting) return;
    setSubmitting(true);
    try {
      await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: email.trim(),
          source: "Offshore Marketing Services - Ready When You Are",
        }),
      });
    } catch {
      // Proceed to thank-you even if background webhook fails
    } finally {
      window.location.href = "/thank-you-get-a-quote";
    }
  };

  return (
    <section className="py-12 sm:py-16 bg-white border-b border-[#E2DBD0]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl skeuo-card-dark no-lift p-8 sm:p-12 border border-[#FFB020]/30 text-center space-y-5 text-white shadow-2xl">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/10 border border-[#FFB020]/30 text-[#FFB020] text-xs font-black uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Ready When You Are</span>
          </span>
          <h2 className="font-display font-black text-2xl sm:text-3xl lg:text-4xl text-white tracking-tight">
            Which Marketing Jobs Would You Hand Over First?
          </h2>
          <p className="text-xs sm:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Leave your email, and we&apos;ll send a free 90-day plan showing the roles, tasks, and
            monthly cost for your business.
          </p>

          <form
            onSubmit={handleSubmit}
            className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 max-w-xl mx-auto pt-2"
          >
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your work email"
              className="flex-1 px-5 py-3.5 rounded-full bg-white/10 border border-white/20 text-white placeholder-slate-400 text-sm focus:outline-none focus:border-[#FFB020] focus:ring-1 focus:ring-[#FFB020]"
            />
            <button
              type="submit"
              disabled={submitting}
              className="btn-luxury-gold btn-shimmer px-7 py-3.5 rounded-full text-xs font-black uppercase tracking-wider inline-flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap disabled:opacity-60"
            >
              <span>{submitting ? "Sending..." : "Send My Offshore Plan"}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
