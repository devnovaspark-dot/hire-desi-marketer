import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight, CheckCircle2, Clock, ShieldCheck, Sparkles, Star } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import {
  DMExampleSetupsSection,
  DMFaqSection,
  DMHeroSection,
  DMIndustriesSection,
  DMNext90DaysSection,
  DMPillarsSection,
  DMProcessSection,
  DMServicesTabsSection,
  DMToolsSection,
  DMVendorComparisonSection,
} from "@/components/digital-marketing/DigitalMarketingSections";
import { WebDesignLeadForm } from "@/components/web-design/WebDesignLeadForm";
import { DM_FAQS } from "@/data/digital-marketing-outsourcing";

export const metadata: Metadata = {
  title: "Digital Marketing Outsourcing Partner in India | Hire Desi Marketer",
  description:
    "Your digital marketing outsourcing partner in India. One in-house team for SEO, paid ads, content, social media, and CRM automation serving USA, Canada, UK & Australia.",
  keywords: [
    "digital marketing outsourcing partner in india",
    "digital marketing agency partner",
    "outsource digital marketing services",
    "white label marketing partner india",
    "dedicated marketing squad india",
  ],
  alternates: {
    canonical: "https://www.hiredesimarketer.com/digital-marketing-outsourcing-partner-in-india",
  },
  openGraph: {
    title: "Digital Marketing Outsourcing Partner in India | Hire Desi Marketer",
    description:
      "SEO, Ads, Content and Social for Agencies and Growing Brands. In-house marketers in Bhubaneswar working your hours.",
    url: "https://www.hiredesimarketer.com/digital-marketing-outsourcing-partner-in-india",
    siteName: "Hire Desi Marketer",
    locale: "en_US",
    type: "website",
  },
};

export default function DigitalMarketingOutsourcingPartnerPage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: DM_FAQS.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.answer,
      },
    })),
  };

  return (
    <div
      suppressHydrationWarning
      className="flex flex-col min-h-screen bg-[#060B22] text-[#0B1B3A] w-full max-w-full overflow-x-clip"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <Header />

      <main className="flex-1 pt-0 w-full max-w-full overflow-x-clip">
        <DMHeroSection />
        <DMServicesTabsSection />
        <DMVendorComparisonSection />
        <DMToolsSection />
        <DMIndustriesSection />
        <DMProcessSection />

        {/* 05 · Ways to Work Together */}
        <section className="py-12 sm:py-16 lg:py-20 bg-[#060B22] text-white border-b border-white/10">
          <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            <div className="text-center max-w-3xl mx-auto space-y-3">
              <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/10 text-[#FFB020] text-xs font-black uppercase tracking-wider border border-[#FFB020]/30">
                <span>05 · Ways to Work Together</span>
              </div>
              <h2 className="font-display font-black text-2xl sm:text-3xl lg:text-4xl text-white tracking-tight">
                Pick a Digital Marketing Partnership That Fits Your Budget.
              </h2>
              <p className="text-xs sm:text-base text-slate-300 max-w-2xl mx-auto">
                Start small or bring in a full team. You can change models as you grow, with no
                long-term contract.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
              {/* Card 1: Growth Bundle */}
              <div className="h-full rounded-3xl bg-white/[0.04] hover:bg-white/[0.06] border border-white/15 p-6 sm:p-8 flex flex-col justify-between space-y-6 transition-colors">
                <div className="space-y-4 flex-1">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-black uppercase tracking-wider text-slate-400">
                      Fixed Monthly Package
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-white/10 text-slate-200 text-[10px] font-black uppercase">
                      Fixed Fee
                    </span>
                  </div>
                  <h3 className="font-display font-black text-2xl text-white lg:min-h-[40px] flex items-center">Growth Bundle</h3>
                  <div>
                    <div className="text-4xl font-display font-black text-[#FFB020]">$999/mo</div>
                    <div className="text-xs text-slate-400 mt-1">
                      One fee • Starts in 48 hours
                    </div>
                  </div>
                  <p className="text-sm text-slate-300 leading-relaxed lg:min-h-[72px]">
                    The basics handled each month for small businesses that need steady marketing
                    but aren&apos;t ready for a full team.
                  </p>
                  <div className="space-y-2 pt-2">
                    <div className="text-xs font-black uppercase tracking-wider text-slate-400">
                      What&apos;s included
                    </div>
                    <ul className="space-y-2 text-xs sm:text-sm text-slate-200">
                      {[
                        "SEO fixes on your site",
                        "Google and Meta ads management",
                        "Monthly social graphics and Reels",
                        "Four SEO articles and a live dashboard",
                      ].map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-[#FFB020] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className="space-y-3 pt-4 border-t border-white/10">
                  <div className="text-xs text-slate-300 lg:min-h-[36px]">
                    <strong className="text-white">Team:</strong> Shared team of SEO, ads, content
                    and design specialists
                  </div>
                  <div className="text-[11px] font-bold text-emerald-400">
                    Best for small businesses | No lock-in
                  </div>
                  <a
                    href="#dm-quote"
                    className="w-full justify-center px-5 py-3 rounded-full bg-white/10 hover:bg-[#FFB020] hover:text-[#060B22] text-white text-xs font-black uppercase tracking-wider inline-flex items-center gap-2 transition-colors"
                  >
                    <span>Start With the Bundle</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              {/* Card 2: Dedicated Squad (Highlighted) */}
              <div className="h-full rounded-3xl bg-gradient-to-b from-[#0E1944] to-[#060B22] border-2 border-[#FFB020] p-6 sm:p-8 flex flex-col justify-between space-y-6 shadow-[0_20px_60px_rgba(255,176,32,0.18)] relative">
                <div className="space-y-4 flex-1">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-black uppercase tracking-wider text-[#FFB020]">
                      Full-Time Specialists
                    </span>
                    <span className="px-3 py-1 rounded-full bg-[#FFB020] text-[#060B22] text-[10px] font-black uppercase tracking-wider inline-flex items-center gap-1">
                      <Star className="w-3 h-3 fill-current" />
                      <span>Most Popular</span>
                    </span>
                  </div>
                  <h3 className="font-display font-black text-2xl text-white lg:min-h-[40px] flex items-center">Dedicated Squad</h3>
                  <div>
                    <div className="text-4xl font-display font-black text-[#FFB020]">
                      From $2,400/mo
                    </div>
                    <div className="text-xs text-slate-300 mt-1">
                      3, 5 or 7 people • Ready in 7 days
                    </div>
                  </div>
                  <p className="text-sm text-slate-200 leading-relaxed lg:min-h-[72px]">
                    A full-time team that works only on your account, during hours that overlap with
                    yours. A strong fit for agencies with regular client work.
                  </p>
                  <div className="space-y-2 pt-2">
                    <div className="text-xs font-black uppercase tracking-wider text-[#FFB020]">
                      What&apos;s included
                    </div>
                    <ul className="space-y-2 text-xs sm:text-sm text-white">
                      {[
                        "3 people for $2,400/mo: SEO, paid ads and social",
                        "5 people for $3,999/mo: adds a marketing manager and content writer",
                        "7 people for $5,499/mo: adds a designer and web developer",
                        "Weekly review call and direct Slack access",
                      ].map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-[#FFB020] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className="space-y-3 pt-4 border-t border-white/15">
                  <div className="text-xs text-slate-200 lg:min-h-[36px]">
                    <strong className="text-[#FFB020]">Team:</strong> 3, 5 or 7 full-time marketers
                  </div>
                  <div className="text-[11px] font-bold text-emerald-400">
                    Best for agencies and growing brands | No lock-in
                  </div>
                  <a
                    href="#dm-quote"
                    className="btn-luxury-gold btn-shimmer w-full justify-center px-5 py-3.5 rounded-full text-xs font-black uppercase tracking-wider inline-flex items-center gap-2 shadow-lg"
                  >
                    <span>Build My Squad</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              {/* Card 3: Hourly Help */}
              <div className="h-full rounded-3xl bg-white/[0.04] hover:bg-white/[0.06] border border-white/15 p-6 sm:p-8 flex flex-col justify-between space-y-6 transition-colors">
                <div className="space-y-4 flex-1">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-black uppercase tracking-wider text-slate-400">
                      Pay as You Go
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-white/10 text-slate-200 text-[10px] font-black uppercase">
                      No Minimum
                    </span>
                  </div>
                  <h3 className="font-display font-black text-2xl text-white lg:min-h-[40px] flex items-center">Hourly Help</h3>
                  <div>
                    <div className="text-4xl font-display font-black text-[#FFB020]">$8/hr</div>
                    <div className="text-xs text-slate-400 mt-1">
                      Pay for hours worked • Billed weekly
                    </div>
                  </div>
                  <p className="text-sm text-slate-300 leading-relaxed lg:min-h-[72px]">
                    Good for one-off jobs, busy weeks or trying us out before you commit to more.
                  </p>
                  <div className="space-y-2 pt-2">
                    <div className="text-xs font-black uppercase tracking-wider text-slate-400">
                      What&apos;s included
                    </div>
                    <ul className="space-y-2 text-xs sm:text-sm text-slate-200">
                      {[
                        "Ads, SEO, social and landing page tasks",
                        "Time tracking with screenshots",
                        "A task report with every invoice",
                        "No minimum hours",
                      ].map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-[#FFB020] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className="space-y-3 pt-4 border-t border-white/10">
                  <div className="text-xs text-slate-300 lg:min-h-[36px]">
                    <strong className="text-white">Team:</strong> One specialist matched to your task
                  </div>
                  <div className="text-[11px] font-bold text-emerald-400">
                    Best for short projects | No lock-in
                  </div>
                  <a
                    href="#dm-quote"
                    className="w-full justify-center px-5 py-3 rounded-full bg-white/10 hover:bg-[#FFB020] hover:text-[#060B22] text-white text-xs font-black uppercase tracking-wider inline-flex items-center gap-2 transition-colors"
                  >
                    <span>Book a Few Hours</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <DMExampleSetupsSection />
        <DMPillarsSection />

        {/* Leadership & In-House Team Showcase */}
        <section className="py-12 sm:py-16 lg:py-20 bg-[#FAF8F5] text-slate-900 border-b border-[#E2DBD0]">
          <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="rounded-3xl skeuo-card-dark no-lift p-6 sm:p-10 text-white grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-6 space-y-3">
                <div className="relative aspect-[6/5] rounded-2xl overflow-hidden border border-white/15">
                  <Image
                    src="/images/1200_1000px.webp"
                    alt="Our In-House Marketing Team in Bhubaneswar"
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 600px"
                  />
                  <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#060B22]/90 border border-[#FFB020]/40 text-[#FFB020] text-[10px] font-black uppercase tracking-wider">
                    Our In-House Marketing Team
                  </div>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-300">
                  <span className="font-bold text-white">Bhubaneswar HQ · Odisha, India</span>
                  <span className="text-[#FFB020] font-bold">240+ In-House Specialists</span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Every campaign is planned and run by our own full-time team. We don&apos;t use
                  anonymous freelancers.
                </p>
              </div>

              <div className="lg:col-span-6 space-y-6">
                <div className="space-y-2">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFB020]/15 border border-[#FFB020]/40 text-[#FFB020] text-[10px] font-black uppercase tracking-wider">
                    Leadership
                  </span>
                  <h2 className="font-display font-black text-2xl sm:text-3xl text-white">
                    Senior People Stay Involved After You Sign.
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    Our founder and COO help set the plan and keep an eye on delivery. You&apos;ll
                    have a senior person to call if something slips.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-4 rounded-2xl bg-white/[0.06] border border-white/10">
                    <div className="font-display font-bold text-base text-white">
                      Sankarsan Nayak
                    </div>
                    <div className="text-xs font-bold text-[#FFB020]">
                      Founder &amp; CEO · Growth Strategy
                    </div>
                  </div>
                  <div className="p-4 rounded-2xl bg-white/[0.06] border border-white/10">
                    <div className="font-display font-bold text-base text-white">
                      Pranjal Sharma
                    </div>
                    <div className="text-xs font-bold text-[#FFB020]">
                      COO · Client Delivery
                    </div>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-black/30 border border-white/10 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-black uppercase tracking-wider text-slate-300 inline-flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-[#FFB020]" />
                      <span>Shared Working Hours</span>
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 text-[10px] font-black uppercase">
                      Live
                    </span>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                    {[
                      { city: "New York (EST)", hrs: "4-6h" },
                      { city: "London (GMT)", hrs: "5-7h" },
                      { city: "Sydney (AEST)", hrs: "6-8h" },
                      { city: "Toronto (EST)", hrs: "4-6h" },
                    ].map((tz) => (
                      <div
                        key={tz.city}
                        className="p-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-center"
                      >
                        <div className="text-[10px] text-slate-400">{tz.city}</div>
                        <div className="font-black text-[#FFB020] mt-0.5">{tz.hrs}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Start Here Lead Form */}
        <section
          id="dm-quote"
          className="py-12 sm:py-16 lg:py-20 bg-[#060B22] text-white border-b border-white/10"
        >
          <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-5 space-y-6">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/10 border border-[#FFB020]/30 text-[#FFB020] text-xs font-black uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Start Here</span>
              </span>
              <h2 className="font-display font-black text-2xl sm:text-3xl lg:text-4xl text-white tracking-tight">
                Looking for a Digital Marketing Outsourcing Partner in India?
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed">
                Tell us what you need help with, even if the plan is still rough. We&apos;ll suggest
                a team, a price, and the first things we&apos;d fix.
              </p>

              <div className="p-5 rounded-2xl bg-white/[0.04] border border-white/10 space-y-3">
                <div className="font-display font-bold text-base text-[#FFB020]">
                  Talk to the People Who Run Delivery
                </div>
                <p className="text-xs text-slate-300">Free 90-day plan and a clear quote</p>
                <div className="flex flex-wrap gap-2 pt-1">
                  {["Reply Within 24 Hours", "No Obligation", "NDA on Request"].map((tp) => (
                    <span
                      key={tp}
                      className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-[11px] font-bold text-emerald-300 inline-flex items-center gap-1"
                    >
                      <ShieldCheck className="w-3.5 h-3.5" />
                      <span>{tp}</span>
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <WebDesignLeadForm
                formId="dm-outsourcing-lead-form"
                sourceTag="Digital Marketing Outsourcing Partner Page"
                title="Get Your Free Marketing Plan"
                subtitle="Share a few details, and we'll come back with next steps."
                variant="light"
                descriptionPlaceholder="Tell us about your channels (SEO, Ads, Content, Social), goals, or current setup..."
              />
            </div>
          </div>
        </section>

        <DMFaqSection />
        <DMNext90DaysSection />
      </main>

      <Footer />
    </div>
  );
}
