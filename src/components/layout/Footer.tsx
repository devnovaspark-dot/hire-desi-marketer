"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  ArrowUp,
  Mail,
  MapPin,
  Phone,
  MessageSquare,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Copy,
  Check,
  Clock,
  Globe,
  ExternalLink,
  Zap,
} from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { cn } from "@/lib/utils";
import StarBorder from "@/components/ui/StarBorder";
import { trackAndRedirectToThankYou } from "@/lib/gtm";

function WhatsAppIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.652-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

type TimezoneKey = "IST" | "EST" | "PST" | "GMT";

interface TimezoneConfig {
  label: string;
  city: string;
  timeZone: string;
  shiftName: string;
  shiftStatus: string;
  coverage: string;
}

const TIMEZONES: Record<TimezoneKey, TimezoneConfig> = {
  IST: {
    label: "IST (HQ)",
    city: "Bhubaneswar",
    timeZone: "Asia/Kolkata",
    shiftName: "Main Office & Execution",
    shiftStatus: "Day Core Shift Active",
    coverage: "100% Staff On-Premises",
  },
  EST: {
    label: "EST (US East)",
    city: "New York",
    timeZone: "America/New_York",
    shiftName: "North America Live Sync",
    shiftStatus: "Live Client Comms Active",
    coverage: "9 AM - 6 PM EST Realtime",
  },
  PST: {
    label: "PST (US West)",
    city: "San Francisco",
    timeZone: "America/Los_Angeles",
    shiftName: "Pacific Coast Shift",
    shiftStatus: "Afternoon Handoff Active",
    coverage: "Full West Coast Coverage",
  },
  GMT: {
    label: "GMT (UK / EU)",
    city: "London",
    timeZone: "Europe/London",
    shiftName: "Europe & Middle East",
    shiftStatus: "EMEA Overlap Active",
    coverage: "Direct Slack / Teams Sync",
  },
};

export function Footer() {
  const [selectedTz, setSelectedTz] = useState<TimezoneKey>("IST");
  const [currentTime, setCurrentTime] = useState<string>("");
  const [currentDate, setCurrentDate] = useState<string>("");
  const [mounted, setMounted] = useState(false);

  // Quick Plan Form
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Copy feedback states
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

  useEffect(() => {
    setMounted(true);

    const updateClock = () => {
      const config = TIMEZONES[selectedTz];
      try {
        const now = new Date();
        const timeStr = new Intl.DateTimeFormat("en-US", {
          timeZone: config.timeZone,
          hour: "numeric",
          minute: "2-digit",
          second: "2-digit",
          hour12: true,
        }).format(now);

        const dateStr = new Intl.DateTimeFormat("en-US", {
          timeZone: config.timeZone,
          weekday: "short",
          month: "short",
          day: "numeric",
        }).format(now);

        setCurrentTime(timeStr);
        setCurrentDate(dateStr);
      } catch {
        setCurrentTime("Active");
      }
    };

    updateClock();
    const interval = setInterval(updateClock, 1000);
    return () => clearInterval(interval);
  }, [selectedTz]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleQuickSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes("@")) return;

    setIsSubmitting(true);
    try {
      let delivered = false;
      const res = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: "Footer Lead",
          email: email.trim(),
          serviceInterest: "Free 90-Day Strategy Plan",
          message: "Lead requested custom 90-day strategy plan from Footer quick terminal",
          source: "Footer Quick Form",
        }),
      });

      if (res.ok) {
        delivered = true;
      } else {
        // Direct FormSubmit fallback
        const fallbackRes = await fetch("https://formsubmit.co/ajax/novasdmagency@gmail.com", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            _subject: `New Lead (Footer): ${email.trim()} - Free Strategy Plan`,
            _template: "table",
            _captcha: "false",
            "Work Email": email.trim(),
            "Source": "Footer Quick Form",
            "Submitted At": new Date().toISOString(),
          }),
        });
        delivered = fallbackRes.ok;
      }

      if (delivered) {
        setSubmitted(true);
        await trackAndRedirectToThankYou({
          fullName: "Footer Lead",
          email: email.trim(),
          serviceInterest: "Free 90-Day Strategy Plan",
          source: "Footer Quick Form",
        });
      }
    } catch (err) {
      console.error("Footer quick form error:", err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const copyToClipboard = (text: string, type: "email" | "phone") => {
    if (navigator?.clipboard) {
      navigator.clipboard.writeText(text);
      if (type === "email") {
        setCopiedEmail(true);
        setTimeout(() => setCopiedEmail(false), 2500);
      } else {
        setCopiedPhone(true);
        setTimeout(() => setCopiedPhone(false), 2500);
      }
    }
  };

  const handleSmoothNav = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith("#")) {
      const targetId = href.replace("#", "");
      const element = document.getElementById(targetId);
      if (element) {
        e.preventDefault();
        const headerOffset = 75;
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
        window.scrollTo({
          top: offsetPosition,
          behavior: "smooth",
        });
      } else {
        // Not on homepage: let browser navigate to root section
        window.location.href = `/${href}`;
      }
    }
  };

  const activeConfig = TIMEZONES[selectedTz];

  return (
    <footer className="bg-[#030712] text-white border-t border-white/10 pt-10 pb-8 relative overflow-hidden select-none">
      {/* Specular top rim */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#FFB020]/60 to-transparent" />

      {/* Animated ambient mesh lighting - clearly visible through translucent cards */}
      <div
        className="absolute -top-20 left-1/4 w-[550px] h-[320px] bg-gradient-to-r from-[#FFB020]/25 via-blue-600/25 to-purple-600/20 rounded-full blur-[100px] pointer-events-none animate-pulse"
        style={{ animationDuration: "5s" }}
      />
      <div
        className="absolute top-10 right-1/4 w-[480px] h-[280px] bg-gradient-to-r from-cyan-500/20 via-blue-500/20 to-[#FFB020]/20 rounded-full blur-[90px] pointer-events-none animate-pulse"
        style={{ animationDuration: "7s", animationDelay: "1.5s" }}
      />
      <div className="absolute inset-0 bg-[radial-gradient(#ffffff0a_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none opacity-40" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col gap-7">
        
        {/* ============================================================== */}
        {/* SIMPLE, SLEEK & TRANSLUCENT 24-HOUR GROWTH PLAN CARD           */}
        {/* ============================================================== */}
        <div className="p-6 sm:p-7 rounded-3xl bg-white/[0.04] backdrop-blur-2xl border border-white/20 shadow-[0_20px_50px_rgba(0,0,0,0.5),inset_0_1px_1px_rgba(255,255,255,0.2)] hover:border-[#FFB020]/40 transition-colors flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative overflow-hidden group">
          {/* Subtle top rim glow inside card */}
          <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent" />

          <div className="flex flex-col gap-1.5 max-w-xl">
            <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-[#FFB020]">
              <Sparkles className="w-3.5 h-3.5 animate-pulse" />
              <span>TURN YOUR MARKETING INTO A GROWTH ENGINE</span>
            </div>
            <h3 className="font-display font-black text-xl sm:text-2xl text-white">
              What Could Your Business Achieve in the Next 90 Days?
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Discover the right channels, skilled marketing talent, and a practical action plan to turn your growth goals into measurable progress.
            </p>
          </div>

          <form
            action="https://formsubmit.co/novasdmagency@gmail.com"
            method="POST"
            onSubmit={handleQuickSubmit}
            className="flex flex-col gap-2 w-full lg:w-auto"
          >
            <input type="hidden" name="_captcha" value="false" />
            <input type="hidden" name="_template" value="table" />
            <input
              type="hidden"
              name="_subject"
              value="New 90-Day Strategy Plan Request (Footer)"
            />
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
              <div className="relative w-full sm:w-72">
                <input
                  type="email"
                  name="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your work email..."
                  className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/20 text-white placeholder-slate-400 text-xs focus:outline-none focus:border-[#FFB020] focus:ring-1 focus:ring-[#FFB020] shadow-inner backdrop-blur-md transition-colors"
                />
              </div>
              <StarBorder
                as="button"
                type="submit"
                disabled={isSubmitting}
                className="w-full sm:w-auto px-5 py-3 rounded-xl text-xs font-black uppercase tracking-wider text-[#060B22] flex items-center justify-center gap-2 cursor-pointer shadow-lg whitespace-nowrap active:scale-95 transition-transform disabled:opacity-50"
                radius={12}
                color="#FFF8E7"
                trailColor="#FFB020"
                backgroundColor="#FFB020"
                textColor="#060B22"
                borderColor="rgba(255, 176, 32, 0.6)"
                sparkle={true}
                glow={0.8}
              >
                <span>
                  {isSubmitting
                    ? "Sending..."
                    : submitted
                    ? "Plan Requested!"
                    : "Get My Free Plan"}
                </span>
                {submitted ? (
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-900" />
                ) : (
                  <ArrowRight className="w-3.5 h-3.5" />
                )}
              </StarBorder>
            </div>
            {submitted && (
              <p className="text-xs text-emerald-400 font-bold flex items-center gap-1.5 animate-in fade-in">
                <CheckCircle2 className="w-3.5 h-3.5" />
                Thank you! Your request has been dispatched to our team.
              </p>
            )}
          </form>
        </div>

        {/* ============================================================== */}
        {/* INTERACTIVE OPERATIONAL DESK & TIMEZONE CONSOLE                */}
        {/* ============================================================== */}
        <div className="p-4 sm:p-5 rounded-2xl bg-white/[0.03] backdrop-blur-xl border border-white/10 shadow-lg flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-black uppercase tracking-wider">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping inline-block" />
              <span>Operational Desk</span>
            </div>

            {/* Timezone Switcher Buttons */}
            <div className="flex items-center gap-1.5 p-1 rounded-xl bg-black/40 border border-white/10">
              {(Object.keys(TIMEZONES) as TimezoneKey[]).map((tz) => (
                <button
                  key={tz}
                  type="button"
                  onClick={() => setSelectedTz(tz)}
                  className={cn(
                    "px-3 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer",
                    selectedTz === tz
                      ? "bg-[#0B1430] text-[#FFB020] border border-[#FFB020]/40 shadow-inner font-black"
                      : "text-slate-400 hover:text-white"
                  )}
                >
                  {tz}
                </button>
              ))}
            </div>
          </div>

          {/* Active Timezone Details */}
          <div className="flex flex-wrap items-center gap-4 text-xs">
            <div className="flex items-center gap-1.5 text-slate-300">
              <Globe className="w-3.5 h-3.5 text-[#FFB020]" />
              <span className="font-bold text-white">{activeConfig.city}</span>
              <span className="text-slate-400">({activeConfig.shiftName})</span>
            </div>

            <div className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white/5 border border-white/10 text-slate-200">
              <Clock className="w-3.5 h-3.5 text-emerald-400" />
              <span className="font-mono font-bold text-emerald-300">
                {mounted ? currentTime : "Syncing..."}
              </span>
              {mounted && currentDate && (
                <span className="text-slate-400 hidden sm:inline">· {currentDate}</span>
              )}
            </div>

            <div className="text-[11px] text-[#FFB020] font-medium hidden lg:inline">
              ⚡ {activeConfig.coverage}
            </div>
          </div>
        </div>

        {/* ============================================================== */}
        {/* MAIN NAVIGATION & CONTACT GRID                                */}
        {/* ============================================================== */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10 pb-8 border-b border-white/10">
          
          {/* Brand Info & Core Badges (4 cols) */}
          <div className="lg:col-span-4 flex flex-col gap-4">
            <Link href="/" className="flex items-center group">
              <BrandLogo size="lg" />
            </Link>

            <p className="text-xs sm:text-sm text-slate-300 max-w-sm leading-relaxed">
              Vetted, accountable digital marketing specialists, media buyers, SEO leads, and creators in India working your business hours. Zero freelancing chaos, zero agency markup.
            </p>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              <span className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-[11px] font-bold text-slate-300 flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                <span>100% NDA Protected</span>
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-[11px] font-bold text-slate-300 flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                <span>Zero Lock-in</span>
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-[11px] font-bold text-slate-300 flex items-center gap-1.5">
                <Zap className="w-3.5 h-3.5 text-[#FFB020]" />
                <span>48h Fast Onboarding</span>
              </span>
            </div>

            {/* Social Media Links */}
            <div className="flex items-center gap-2.5 pt-2">
              <span className="text-[11px] font-black uppercase tracking-wider text-slate-400 mr-1">
                Follow Us:
              </span>
              <a
                href="https://www.linkedin.com/posts/hire-desi-marketer_your-marketing-team-can-work-from-anywhere-activity-7540390570968473600-DPNI?utm_source=share&utm_medium=member_android&rcm=ACoAAGBFeTIBrAZUa8qeaiuds2aXzz4ji-Y1Jms"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Hire Desi Marketer on LinkedIn"
                title="LinkedIn"
                className="w-9 h-9 rounded-xl bg-white/[0.05] border border-white/10 text-slate-300 hover:text-[#0A66C2] hover:bg-white/10 hover:border-[#0A66C2]/50 flex items-center justify-center transition-all"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
              </a>
              <a
                href="https://youtube.com/@hiredesimarketer?si=YSTtOJdUGi9BiYvA"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Hire Desi Marketer on YouTube"
                title="YouTube"
                className="w-9 h-9 rounded-xl bg-white/[0.05] border border-white/10 text-slate-300 hover:text-[#FF0000] hover:bg-white/10 hover:border-[#FF0000]/50 flex items-center justify-center transition-all"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
              </a>
              <a
                href="https://www.facebook.com/share/1SEykFQaA5/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Hire Desi Marketer on Facebook"
                title="Facebook"
                className="w-9 h-9 rounded-xl bg-white/[0.05] border border-white/10 text-slate-300 hover:text-[#1877F2] hover:bg-white/10 hover:border-[#1877F2]/50 flex items-center justify-center transition-all"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </a>
              <a
                href="https://www.instagram.com/hiredesimarketer/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Hire Desi Marketer on Instagram"
                title="Instagram"
                className="w-9 h-9 rounded-xl bg-white/[0.05] border border-white/10 text-slate-300 hover:text-[#E4405F] hover:bg-white/10 hover:border-[#E4405F]/50 flex items-center justify-center transition-all"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Column 2: Engagement Models (2 cols) */}
          <div className="lg:col-span-2 flex flex-col gap-3">
            <h4 className="text-xs font-black uppercase tracking-widest text-[#FFB020]">
              Engagement Models
            </h4>
            <ul className="flex flex-col gap-2.5 text-xs sm:text-sm text-slate-300">
              <li>
                <a
                  href="#calculator"
                  onClick={(e) => handleSmoothNav(e, "#calculator")}
                  className="hover:text-white transition-colors flex items-center gap-1.5 group"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-600 group-hover:bg-[#FFB020] transition-colors" />
                  <span>Hourly Talent ($8/hr)</span>
                </a>
              </li>
              <li>
                <a
                  href="#pricing"
                  onClick={(e) => handleSmoothNav(e, "#pricing")}
                  className="hover:text-white transition-colors flex items-center gap-1.5 group"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-600 group-hover:bg-[#FFB020] transition-colors" />
                  <span>Growth Bundle ($999/mo)</span>
                </a>
              </li>
              <li>
                <Link
                  href="/web-design-and-development-services"
                  className="hover:text-white transition-colors flex items-center gap-1.5 group"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#FFB020] shadow-[0_0_6px_#FFB020]" />
                  <span className="text-[#FFB020] font-bold">Web Design &amp; Development</span>
                </Link>
              </li>
              <li>
                <a
                  href="#teams"
                  onClick={(e) => handleSmoothNav(e, "#teams")}
                  className="hover:text-white transition-colors flex items-center gap-1.5 group"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-600 group-hover:bg-[#FFB020] transition-colors" />
                  <span>Dedicated Squads (3, 5, 7)</span>
                </a>
              </li>
              <li>
                <a
                  href="#work"
                  onClick={(e) => handleSmoothNav(e, "#work")}
                  className="hover:text-white transition-colors flex items-center gap-1.5 group"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-600 group-hover:bg-[#FFB020] transition-colors" />
                  <span>Client Case Studies &amp; Proof</span>
                </a>
              </li>
              <li>
                <Link
                  href="/get-a-quote"
                  className="hover:text-white transition-colors flex items-center gap-1.5 group"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-600 group-hover:bg-[#FFB020] transition-colors" />
                  <span>Custom Squad Builder</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/blog"
                  className="hover:text-white transition-colors flex items-center gap-1.5 group"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#FFB020] shadow-[0_0_6px_#FFB020]" />
                  <span className="text-[#FFB020] font-bold">Growth Blog &amp; Insights</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: 2026 Core Pillars (2 cols) */}
          <div className="lg:col-span-2 flex flex-col gap-3">
            <h4 className="text-xs font-black uppercase tracking-widest text-[#FFB020]">
              Marketing Pillars
            </h4>
            <ul className="flex flex-col gap-2.5 text-xs sm:text-sm text-slate-300">
              <li>
                <a
                  href="#stack"
                  onClick={(e) => handleSmoothNav(e, "#stack")}
                  className="hover:text-white transition-colors flex items-center gap-1.5 group"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-600 group-hover:bg-[#FFB020] transition-colors" />
                  <span>Paid Media &amp; Ads</span>
                </a>
              </li>
              <li>
                <a
                  href="#stack"
                  onClick={(e) => handleSmoothNav(e, "#stack")}
                  className="hover:text-white transition-colors flex items-center gap-1.5 group"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-600 group-hover:bg-[#FFB020] transition-colors" />
                  <span>SEO &amp; Map-Pack</span>
                </a>
              </li>
              <li>
                <a
                  href="#stack"
                  onClick={(e) => handleSmoothNav(e, "#stack")}
                  className="hover:text-white transition-colors flex items-center gap-1.5 group"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-600 group-hover:bg-[#FFB020] transition-colors" />
                  <span>Short-Form Video &amp; Reels</span>
                </a>
              </li>
              <li>
                <a
                  href="#stack"
                  onClick={(e) => handleSmoothNav(e, "#stack")}
                  className="hover:text-white transition-colors flex items-center gap-1.5 group"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-600 group-hover:bg-[#FFB020] transition-colors" />
                  <span>Conversion Landing Pages</span>
                </a>
              </li>
              <li>
                <a
                  href="#stack"
                  onClick={(e) => handleSmoothNav(e, "#stack")}
                  className="hover:text-white transition-colors flex items-center gap-1.5 group"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-600 group-hover:bg-[#FFB020] transition-colors" />
                  <span>Marketing Automation &amp; CRM</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: India Headquarters & Interactive Direct Contact (4 cols) */}
          <div className="lg:col-span-4 flex flex-col gap-3.5">
            <h4 className="text-xs font-black uppercase tracking-widest text-[#FFB020]">
              Headquarters &amp; Direct
            </h4>
            
            <div className="flex flex-col gap-2.5 text-xs text-slate-300">
              {/* Address with Office Pin */}
              <a
                href="#office"
                onClick={(e) => handleSmoothNav(e, "#office")}
                className="flex items-start gap-2.5 text-xs text-slate-300 hover:text-white transition-colors group cursor-pointer leading-relaxed"
              >
                <div className="w-6 h-6 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center shrink-0 mt-0.5 group-hover:border-[#FFB020]/40 group-hover:bg-[#FFB020]/10 transition-colors">
                  <MapPin className="w-3.5 h-3.5 text-[#FFB020] shrink-0 group-hover:scale-110 transition-transform" />
                </div>
                <span className="leading-snug">
                  Mallick Complex, Unit 3, Kharvela Nagar, Bhubaneswar, Odisha 751001, India
                </span>
              </a>

              {/* Full Email with Copy Button - Zero Truncation */}
              <div className="flex items-center justify-between px-3 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 hover:border-[#FFB020]/50 transition-colors group">
                <a
                  href="mailto:hello@hiredesimarketer.com"
                  className="flex items-center gap-2.5 min-w-0"
                  title="Send email to hello@hiredesimarketer.com"
                >
                  <div className="w-7 h-7 rounded-lg bg-[#FFB020]/15 text-[#FFB020] flex items-center justify-center shrink-0">
                    <Mail className="w-3.5 h-3.5" />
                  </div>
                  <span className="font-mono text-xs text-slate-100 hover:text-white transition-colors whitespace-nowrap">
                    hello@hiredesimarketer.com
                  </span>
                </a>
                <button
                  type="button"
                  onClick={() => copyToClipboard("hello@hiredesimarketer.com", "email")}
                  title="Copy email to clipboard"
                  className="px-2 py-1 rounded-md text-[11px] font-bold text-slate-400 hover:text-[#FFB020] hover:bg-white/10 transition-colors cursor-pointer flex items-center gap-1 shrink-0 ml-2"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-3 h-3 text-emerald-400" />
                      <span className="text-emerald-400">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* Direct Phone Call Card (Real Phone Branding, Single-Line Number) */}
              <div className="flex items-center justify-between px-3 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 hover:border-blue-400/50 transition-colors group">
                <a
                  href="tel:+918280788689"
                  className="flex items-center gap-2.5 min-w-0"
                  title="Call +91 8280788689"
                >
                  <div className="w-7 h-7 rounded-lg bg-blue-500/15 border border-blue-500/30 text-blue-400 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                    <Phone className="w-3.5 h-3.5" />
                  </div>
                  <div className="flex flex-col text-left">
                    <span className="text-[10px] font-black uppercase tracking-wider text-slate-400">
                      Direct Phone
                    </span>
                    <span className="text-xs sm:text-sm font-black text-white whitespace-nowrap font-mono tracking-tight">
                      +91 8280788689
                    </span>
                  </div>
                </a>

                <div className="flex items-center gap-1.5 shrink-0 ml-2">
                  <a
                    href="tel:+918280788689"
                    title="Click to call directly"
                    className="p-1.5 rounded-md text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                  >
                    <Phone className="w-3.5 h-3.5 text-blue-400" />
                  </a>
                  <button
                    type="button"
                    onClick={() => copyToClipboard("+918280788689", "phone")}
                    title="Copy phone number to clipboard"
                    className="p-1.5 rounded-md text-slate-400 hover:text-[#FFB020] hover:bg-white/10 transition-colors cursor-pointer"
                  >
                    {copiedPhone ? (
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>
              </div>

              {/* Dedicated Instant WhatsApp Card */}
              <a
                href="https://wa.me/918280788689?text=Hi%20Hire%20Desi%20Marketer,%20I'd%20like%20to%20hire%20a%20marketing%20specialist."
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between px-3 py-2.5 rounded-xl bg-[#25D366]/10 border border-[#25D366]/30 text-[#25D366] hover:bg-[#25D366]/20 hover:border-[#25D366]/50 transition-all font-bold cursor-pointer group shadow-[0_2px_12px_rgba(37,211,102,0.12)]"
              >
                <div className="flex items-center gap-2.5">
                  <div className="w-7 h-7 rounded-lg bg-[#25D366]/20 border border-[#25D366]/40 text-[#25D366] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                    <WhatsAppIcon className="w-4 h-4 fill-current" />
                  </div>
                  <div className="flex flex-col text-left">
                    <span className="text-[10px] font-black uppercase tracking-wider text-emerald-400/80">
                      WhatsApp Active
                    </span>
                    <span className="text-xs sm:text-sm font-black text-white">
                      Instant WhatsApp Chat
                    </span>
                  </div>
                </div>
                <ExternalLink className="w-4 h-4 text-[#25D366] group-hover:translate-x-0.5 transition-transform shrink-0" />
              </a>
            </div>
          </div>
        </div>

        {/* ============================================================== */}
        {/* BOTTOM BAR & 3D TACTILE BACK-TO-TOP BUTTON                     */}
        {/* ============================================================== */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400 pt-4">
          <p className="text-center sm:text-left">
            © 2026 Hire Desi Marketer. All rights reserved. Zero lock-in contracts · Transparent weekly billing · Odisha HQ.
          </p>

          <div className="flex items-center gap-4">
            <Link
              href="/get-a-quote"
              className="text-slate-300 hover:text-[#FFB020] transition-colors font-medium"
            >
              Request a Free Plan
            </Link>
            <span className="text-white/20">|</span>
            <button
              onClick={scrollToTop}
              className="px-4 py-2 rounded-full bg-[#070D1F] border border-white/20 text-white text-xs font-bold inline-flex items-center gap-2 cursor-pointer transition-all hover:bg-white/10 hover:border-[#FFB020]/50 shadow-[0_4px_10px_rgba(0,0,0,0.5),inset_0_1px_1px_rgba(255,255,255,0.15)] active:translate-y-0.5 active:shadow-inner"
              aria-label="Back to top"
            >
              <span>Back to top</span>
              <ArrowUp className="w-3.5 h-3.5 text-[#FFB020]" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}
