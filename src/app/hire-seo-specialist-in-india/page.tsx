import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight, CheckCircle2, Clock, ShieldCheck, Sparkles, Star } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import {
  SeoComparisonSection,
  SeoExamplePlansSection,
  SeoFaqSection,
  SeoHeroSection,
  SeoIndustriesSection,
  SeoProcessSection,
  SeoRulesSection,
  SeoSkillsSection,
  SeoToolsSection,
} from "@/components/seo/HireSeoSections";
import { WebDesignLeadForm } from "@/components/web-design/WebDesignLeadForm";
import { SEO_FAQS } from "@/data/hire-seo-specialist";

export const metadata: Metadata = {
  title: "Hire SEO Specialist in India | Technical, Local & AI Search | Hire Desi Marketer",
  description:
    "Hire an SEO specialist in India from $8/hr. Technical SEO, on-page optimization, local SEO, e-commerce SEO, and AI search visibility for US, Canada, UK & Australia.",
  keywords: [
    "hire seo specialist in india",
    "outsource seo services to india",
    "dedicated offshore seo team india",
    "hourly seo specialist india",
  ],
  alternates: {
    canonical: "https://www.hiredesimarketer.com/hire-seo-specialist-in-india",
  },
  openGraph: {
    title: "Hire SEO Specialist in India | Hire Desi Marketer",
    description:
      "Get Found by People Ready to Buy. Technical, Local, Content and AI Search Help from $8 an Hour.",
    url: "https://www.hiredesimarketer.com/hire-seo-specialist-in-india",
    siteName: "Hire Desi Marketer",
    locale: "en_US",
    type: "website",
  },
};

export default function HireSeoSpecialistPage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: SEO_FAQS.map((f) => ({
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
        <SeoHeroSection />
        <SeoSkillsSection />
        <SeoComparisonSection />
        <SeoToolsSection />
        <SeoIndustriesSection />
        <SeoProcessSection />

        {/* 05 · SEO Pricing */}
        <section className="py-12 sm:py-16 lg:py-20 bg-[#060B22] text-white border-b border-white/10">
          <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            <div className="text-center max-w-3xl mx-auto space-y-3">
              <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/10 text-[#FFB020] text-xs font-black uppercase tracking-wider border border-[#FFB020]/30">
                <span>05 · SEO Pricing</span>
              </div>
              <h2 className="font-display font-black text-2xl sm:text-3xl lg:text-4xl text-white tracking-tight">
                Outsource SEO Services to India at a Price You Can Plan For.
              </h2>
              <p className="text-xs sm:text-base text-slate-300 max-w-2xl mx-auto">
                Hire one specialist by the hour, get SEO in a monthly bundle or build a team.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
              {/* Card 1: SEO in the Growth Bundle */}
              <div className="h-full rounded-3xl bg-white/[0.04] hover:bg-white/[0.06] border border-white/15 p-6 sm:p-8 flex flex-col justify-between space-y-6 transition-colors">
                <div className="space-y-4 flex-1">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-black uppercase tracking-wider text-slate-400">
                      SEO Plus Other Channels
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-white/10 text-slate-200 text-[10px] font-black uppercase">
                      Monthly Fee
                    </span>
                  </div>
                  <h3 className="font-display font-black text-2xl text-white lg:min-h-[64px] flex items-center">Growth Bundle</h3>
                  <div>
                    <div className="text-4xl font-display font-black text-[#FFB020]">$999/mo</div>
                    <div className="text-xs text-slate-400 mt-1">
                      SEO, ads and social • Starts in 48 hours
                    </div>
                  </div>
                  <p className="text-sm text-slate-300 leading-relaxed lg:min-h-[72px]">
                    Pick this if SEO is only one of the things you need help with. Ads and social
                    posts are covered in the same fee.
                  </p>
                  <div className="space-y-2 pt-2">
                    <div className="text-xs font-black uppercase tracking-wider text-slate-400">
                      SEO work each month
                    </div>
                    <ul className="space-y-2 text-xs sm:text-sm text-slate-200">
                      {[
                        "Technical and on-page fixes",
                        "Four articles on searches that lead to sales",
                        "Live results dashboard",
                        "Google and Meta ads and social graphics as well",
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
                    <strong className="text-white">Team:</strong> Shared team with an SEO specialist
                  </div>
                  <div className="text-[11px] font-bold text-emerald-400">
                    Good for: small businesses | No lock-in
                  </div>
                  <a
                    href="#seo-quote"
                    className="w-full justify-center px-5 py-3 rounded-full bg-white/10 hover:bg-[#FFB020] hover:text-[#060B22] text-white text-xs font-black uppercase tracking-wider inline-flex items-center gap-2 transition-colors"
                  >
                    <span>Get the SEO Bundle</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              {/* Card 2: Hourly SEO Specialist (Highlighted) */}
              <div className="h-full rounded-3xl bg-gradient-to-b from-[#0E1944] to-[#060B22] border-2 border-[#FFB020] p-6 sm:p-8 flex flex-col justify-between space-y-6 shadow-[0_20px_60px_rgba(255,176,32,0.18)] relative">
                <div className="space-y-4 flex-1">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-black uppercase tracking-wider text-[#FFB020]">
                      One SEO Person, Your Tasks
                    </span>
                    <span className="px-3 py-1 rounded-full bg-[#FFB020] text-[#060B22] text-[10px] font-black uppercase tracking-wider inline-flex items-center gap-1">
                      <Star className="w-3 h-3 fill-current" />
                      <span>Best Place to Start</span>
                    </span>
                  </div>
                  <h3 className="font-display font-black text-2xl text-white lg:min-h-[64px] flex items-center">SEO Specialist</h3>
                  <div>
                    <div className="text-4xl font-display font-black text-[#FFB020]">$8/hr</div>
                    <div className="text-xs text-slate-300 mt-1">
                      No minimum hours • Billed weekly
                    </div>
                  </div>
                  <p className="text-sm text-slate-200 leading-relaxed lg:min-h-[72px]">
                    Use a few hours for an audit or book enough for full-time support. You give the
                    tasks and see the time spent on each one.
                  </p>
                  <div className="space-y-2 pt-2">
                    <div className="text-xs font-black uppercase tracking-wider text-[#FFB020]">
                      What you can ask for
                    </div>
                    <ul className="space-y-2 text-xs sm:text-sm text-white">
                      {[
                        "Site audits and speed fixes",
                        "Keyword research and page updates",
                        "Local listings and Google Business Profile",
                        "Time logs with screenshots for every invoice",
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
                    <strong className="text-[#FFB020]">Team:</strong> One in-house SEO specialist
                  </div>
                  <div className="text-[11px] font-bold text-emerald-400">
                    Good for: audits, fixes and steady SEO | No lock-in
                  </div>
                  <a
                    href="#seo-quote"
                    className="btn-luxury-gold btn-shimmer w-full justify-center px-5 py-3.5 rounded-full text-xs font-black uppercase tracking-wider inline-flex items-center gap-2 shadow-lg"
                  >
                    <span>Book SEO Hours</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              {/* Card 3: Dedicated SEO Team */}
              <div className="h-full rounded-3xl bg-white/[0.04] hover:bg-white/[0.06] border border-white/15 p-6 sm:p-8 flex flex-col justify-between space-y-6 transition-colors">
                <div className="space-y-4 flex-1">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-black uppercase tracking-wider text-slate-400">
                      Custom Squad
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-white/10 text-slate-200 text-[10px] font-black uppercase">
                      Full Time
                    </span>
                  </div>
                  <h3 className="font-display font-black text-2xl text-white lg:min-h-[64px] flex items-center">
                    Dedicated Offshore SEO Team India
                  </h3>
                  <div>
                    <div className="text-4xl font-display font-black text-[#FFB020]">
                      From $2,400/mo
                    </div>
                    <div className="text-xs text-slate-400 mt-1">
                      Custom roles • Full-time people
                    </div>
                  </div>
                  <p className="text-sm text-slate-300 leading-relaxed lg:min-h-[72px]">
                    For large sites, busy agencies and companies in several markets. Tell us the
                    SEO roles you want, and we&apos;ll put the team and quote together.
                  </p>
                  <div className="space-y-2 pt-2">
                    <div className="text-xs font-black uppercase tracking-wider text-slate-400">
                      Roles you can combine
                    </div>
                    <ul className="space-y-2 text-xs sm:text-sm text-slate-200">
                      {[
                        "SEO lead and SEO specialists",
                        "Content writer",
                        "Web developer for site fixes",
                        "Marketing manager to run the work",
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
                    <strong className="text-white">Team:</strong> Built around your roles
                  </div>
                  <div className="text-[11px] font-bold text-emerald-400">
                    Good for: large or multi-country sites | No lock-in
                  </div>
                  <a
                    href="#seo-quote"
                    className="w-full justify-center px-5 py-3 rounded-full bg-white/10 hover:bg-[#FFB020] hover:text-[#060B22] text-white text-xs font-black uppercase tracking-wider inline-flex items-center gap-2 transition-colors"
                  >
                    <span>Build an SEO Team</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <SeoExamplePlansSection />
        <SeoRulesSection />

        {/* Leadership & Office */}
        <section className="py-12 sm:py-16 lg:py-20 bg-[#FAF8F5] text-slate-900 border-b border-[#E2DBD0]">
          <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="rounded-3xl skeuo-card-dark no-lift p-6 sm:p-10 text-white grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-6 space-y-3">
                <div className="relative aspect-[6/5] rounded-2xl overflow-hidden border border-white/15">
                  <Image
                    src="/images/1200_1000px.webp"
                    alt="SEO Team in Bhubaneswar"
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 600px"
                  />
                  <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#060B22]/90 border border-[#FFB020]/40 text-[#FFB020] text-[10px] font-black uppercase tracking-wider">
                    SEO Team in Bhubaneswar
                  </div>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-300">
                  <span className="font-bold text-white">Bhubaneswar HQ · Odisha, India</span>
                  <span className="text-[#FFB020] font-bold">240+ In-House Specialists</span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Your SEO specialist works from this office beside writers, designers and
                  developers. When a page needs any of them, help is close by.
                </p>
              </div>

              <div className="lg:col-span-6 space-y-6">
                <div className="space-y-2">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFB020]/15 border border-[#FFB020]/40 text-[#FFB020] text-[10px] font-black uppercase tracking-wider">
                    Behind Your SEO Specialist
                  </span>
                  <h2 className="font-display font-black text-2xl sm:text-3xl text-white">
                    You Hire One Person and Get a Company Behind Them.
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    A freelancer who falls sick can leave you stuck. Here, senior people know your
                    account, and you can go to them if work slows down.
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
                      <span>When You Can Reach Your Specialist</span>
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

        {/* Free SEO Review */}
        <section
          id="seo-quote"
          className="py-12 sm:py-16 lg:py-20 bg-[#060B22] text-white border-b border-white/10"
        >
          <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-5 space-y-6">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/10 border border-[#FFB020]/30 text-[#FFB020] text-xs font-black uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Free SEO Review</span>
              </span>
              <h2 className="font-display font-black text-2xl sm:text-3xl lg:text-4xl text-white tracking-tight">
                Ready to Hire an SEO Specialist in India?
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed">
                Send us your website and one search you&apos;d love to show up for. We&apos;ll look
                at both and tell you what stands in the way.
              </p>

              <div className="p-5 rounded-2xl bg-white/[0.04] border border-white/10 space-y-3">
                <div className="font-display font-bold text-base text-[#FFB020]">
                  Get a Real Look at Your Site
                </div>
                <p className="text-xs text-slate-300">Free first review and hours estimate</p>
                <div className="flex flex-wrap gap-2 pt-1">
                  {["Reply Within 24 Hours", "No Minimum Hours", "NDA on Request"].map((tp) => (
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
                formId="hire-seo-specialist-lead-form"
                sourceTag="Hire SEO Specialist Page"
                title="Tell Us About Your Site"
                subtitle="The more you share, the better our first answer will be."
                variant="light"
                descriptionPlaceholder="Share your website URL and one search you'd love to show up for..."
              />
            </div>
          </div>
        </section>

        <SeoFaqSection />
      </main>

      <Footer />
    </div>
  );
}
