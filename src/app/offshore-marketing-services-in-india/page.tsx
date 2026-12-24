import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight, CheckCircle2, Clock, ShieldCheck, Sparkles, Star } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import {
  OffshoreComparisonSection,
  OffshoreExampleSetupsSection,
  OffshoreFaqSection,
  OffshoreHeroSection,
  OffshoreIndustriesSection,
  OffshorePillarsSection,
  OffshoreProcessSection,
  OffshoreReadyCtaSection,
  OffshoreRolesSection,
  OffshoreTouchToolsSection,
} from "@/components/offshore/OffshoreMarketingSections";
import { WebDesignLeadForm } from "@/components/web-design/WebDesignLeadForm";
import { OFFSHORE_FAQS } from "@/data/offshore-marketing";

export const metadata: Metadata = {
  title: "Offshore Marketing Services in India | Hire Desi Marketer",
  description:
    "Offshore marketing services in India. Full-time marketers in Bhubaneswar who share part of your workday, join your chat, and stay on your account from $2,400/mo.",
  keywords: [
    "offshore marketing services in india",
    "offshore digital marketing team india",
    "hire offshore marketers india",
    "dedicated offshore marketing squad",
  ],
  alternates: {
    canonical: "https://www.hiredesimarketer.com/offshore-marketing-services-in-india",
  },
  openGraph: {
    title: "Offshore Marketing Services in India | Hire Desi Marketer",
    description:
      "Your Hours, Your Team, Lower Cost. Full-time marketers in Bhubaneswar working as part of your company.",
    url: "https://www.hiredesimarketer.com/offshore-marketing-services-in-india",
    siteName: "Hire Desi Marketer",
    locale: "en_US",
    type: "website",
  },
};

export default function OffshoreMarketingServicesPage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: OFFSHORE_FAQS.map((f) => ({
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
        <OffshoreHeroSection />
        <OffshoreRolesSection />
        <OffshoreComparisonSection />
        <OffshoreTouchToolsSection />
        <OffshoreIndustriesSection />
        <OffshoreProcessSection />

        {/* 05 · Pricing */}
        <section className="py-12 sm:py-16 lg:py-20 bg-[#060B22] text-white border-b border-white/10">
          <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            <div className="text-center max-w-3xl mx-auto space-y-3">
              <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/10 text-[#FFB020] text-xs font-black uppercase tracking-wider border border-[#FFB020]/30">
                <span>05 · Pricing</span>
              </div>
              <h2 className="font-display font-black text-2xl sm:text-3xl lg:text-4xl text-white tracking-tight">
                What an Offshore Marketing Team in India Costs.
              </h2>
              <p className="text-xs sm:text-base text-slate-300 max-w-2xl mx-auto">
                Three ways to hire, with prices you can see up front. Ad spend is always separate.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
              {/* Card 1: Growth Bundle */}
              <div className="h-full rounded-3xl bg-white/[0.04] hover:bg-white/[0.06] border border-white/15 p-6 sm:p-8 flex flex-col justify-between space-y-6 transition-colors">
                <div className="space-y-4 flex-1">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-black uppercase tracking-wider text-slate-400">
                      Work Done for You
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-white/10 text-slate-200 text-[10px] font-black uppercase">
                      Flat Fee
                    </span>
                  </div>
                  <h3 className="font-display font-black text-2xl text-white lg:min-h-[40px] flex items-center">Growth Bundle</h3>
                  <div>
                    <div className="text-4xl font-display font-black text-[#FFB020]">$999/mo</div>
                    <div className="text-xs text-slate-400 mt-1">
                      Set monthly work • Starts in 48 hours
                    </div>
                  </div>
                  <p className="text-sm text-slate-300 leading-relaxed lg:min-h-[72px]">
                    You want the work done but don&apos;t need people of your own. Our shared team
                    delivers a set list every month.
                  </p>
                  <div className="space-y-2 pt-2">
                    <div className="text-xs font-black uppercase tracking-wider text-slate-400">
                      Every month you get
                    </div>
                    <ul className="space-y-2 text-xs sm:text-sm text-slate-200">
                      {[
                        "SEO fixes",
                        "Google and Meta ads management",
                        "Social graphics and Reels",
                        "Four SEO articles and a results dashboard",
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
                    <strong className="text-white">Team:</strong> Shared offshore team
                  </div>
                  <div className="text-[11px] font-bold text-emerald-400">
                    Choose this for: steady basics | No lock-in
                  </div>
                  <a
                    href="#offshore-quote"
                    className="w-full justify-center px-5 py-3 rounded-full bg-white/10 hover:bg-[#FFB020] hover:text-[#060B22] text-white text-xs font-black uppercase tracking-wider inline-flex items-center gap-2 transition-colors"
                  >
                    <span>Get the Monthly Bundle</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              {/* Card 2: Offshore Squad (Highlighted) */}
              <div className="h-full rounded-3xl bg-gradient-to-b from-[#0E1944] to-[#060B22] border-2 border-[#FFB020] p-6 sm:p-8 flex flex-col justify-between space-y-6 shadow-[0_20px_60px_rgba(255,176,32,0.18)] relative">
                <div className="space-y-4 flex-1">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-black uppercase tracking-wider text-[#FFB020]">
                      Your Own Full-Time Team
                    </span>
                    <span className="px-3 py-1 rounded-full bg-[#FFB020] text-[#060B22] text-[10px] font-black uppercase tracking-wider inline-flex items-center gap-1">
                      <Star className="w-3 h-3 fill-current" />
                      <span>Most Popular</span>
                    </span>
                  </div>
                  <h3 className="font-display font-black text-2xl text-white lg:min-h-[40px] flex items-center">Offshore Squad</h3>
                  <div>
                    <div className="text-4xl font-display font-black text-[#FFB020]">
                      From $2,400/mo
                    </div>
                    <div className="text-xs text-slate-300 mt-1">
                      3, 5 or 7 full-time people • Ready in 7 days
                    </div>
                  </div>
                  <p className="text-sm text-slate-200 leading-relaxed lg:min-h-[72px]">
                    The closest thing to having your own marketing office in India. The team works
                    on your account only, with hours that overlap with yours.
                  </p>
                  <div className="space-y-2 pt-2">
                    <div className="text-xs font-black uppercase tracking-wider text-[#FFB020]">
                      Choose your size
                    </div>
                    <ul className="space-y-2 text-xs sm:text-sm text-white">
                      {[
                        "3 people, $2,400/mo: SEO specialist, performance marketer, social media marketer",
                        "5 people, $3,999/mo: marketing manager, senior SEO, media buyer, social media marketer, content writer",
                        "7 people, $5,499/mo: project manager, SEO lead, media buyer, social media strategist, copywriter, designer and web developer",
                        "Weekly call and a shared chat channel with every size",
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
                    <strong className="text-[#FFB020]">Team:</strong> 3, 5 or 7 in-house specialists
                  </div>
                  <div className="text-[11px] font-bold text-emerald-400">
                    Choose this for: ongoing growth | No lock-in
                  </div>
                  <a
                    href="#offshore-quote"
                    className="btn-luxury-gold btn-shimmer w-full justify-center px-5 py-3.5 rounded-full text-xs font-black uppercase tracking-wider inline-flex items-center gap-2 shadow-lg"
                  >
                    <span>Build an Offshore Squad</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              {/* Card 3: Hourly Marketer */}
              <div className="h-full rounded-3xl bg-white/[0.04] hover:bg-white/[0.06] border border-white/15 p-6 sm:p-8 flex flex-col justify-between space-y-6 transition-colors">
                <div className="space-y-4 flex-1">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-black uppercase tracking-wider text-slate-400">
                      One Person, Flexible Hours
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-white/10 text-slate-200 text-[10px] font-black uppercase">
                      Pay per Hour
                    </span>
                  </div>
                  <h3 className="font-display font-black text-2xl text-white lg:min-h-[40px] flex items-center">Hourly Marketer</h3>
                  <div>
                    <div className="text-4xl font-display font-black text-[#FFB020]">$8/hr</div>
                    <div className="text-xs text-slate-400 mt-1">
                      No minimum • Invoiced weekly
                    </div>
                  </div>
                  <p className="text-sm text-slate-300 leading-relaxed lg:min-h-[72px]">
                    Test the offshore model with one real task. If it works for you, add hours or
                    move up to a squad.
                  </p>
                  <div className="space-y-2 pt-2">
                    <div className="text-xs font-black uppercase tracking-wider text-slate-400">
                      How it works
                    </div>
                    <ul className="space-y-2 text-xs sm:text-sm text-slate-200">
                      {[
                        "Pick the skill you need",
                        "Pay only for hours worked",
                        "Check time logs and screenshots",
                        "Stop or add hours when you like",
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
                    <strong className="text-white">Team:</strong> One specialist for the job
                  </div>
                  <div className="text-[11px] font-bold text-emerald-400">
                    Choose this for: a first test | No lock-in
                  </div>
                  <a
                    href="#offshore-quote"
                    className="w-full justify-center px-5 py-3 rounded-full bg-white/10 hover:bg-[#FFB020] hover:text-[#060B22] text-white text-xs font-black uppercase tracking-wider inline-flex items-center gap-2 transition-colors"
                  >
                    <span>Try One Task</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <OffshoreExampleSetupsSection />
        <OffshorePillarsSection />

        {/* Who Runs the Team */}
        <section className="py-12 sm:py-16 lg:py-20 bg-[#FAF8F5] text-slate-900 border-b border-[#E2DBD0]">
          <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="rounded-3xl skeuo-card-dark no-lift p-6 sm:p-10 text-white grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-6 space-y-3">
                <div className="relative aspect-[6/5] rounded-2xl overflow-hidden border border-white/15">
                  <Image
                    src="/images/1200_1000px.webp"
                    alt="Our Office in Bhubaneswar"
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 600px"
                  />
                  <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#060B22]/90 border border-[#FFB020]/40 text-[#FFB020] text-[10px] font-black uppercase tracking-wider">
                    Our Office in Bhubaneswar
                  </div>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-300">
                  <span className="font-bold text-white">Bhubaneswar HQ · Odisha, India</span>
                  <span className="text-[#FFB020] font-bold">240+ In-House Specialists</span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  This is where your team works every day: one office, full-time staff and managers
                  in the same building.
                </p>
              </div>

              <div className="lg:col-span-6 space-y-6">
                <div className="space-y-2">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFB020]/15 border border-[#FFB020]/40 text-[#FFB020] text-[10px] font-black uppercase tracking-wider">
                    Who Runs the Team
                  </span>
                  <h2 className="font-display font-black text-2xl sm:text-3xl text-white">
                    Know Who&apos;s in Charge on the Other Side of the World.
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    Hiring overseas feels safer when you know the people responsible. Our founder
                    and COO look after the team in person, and you can reach them if something
                    needs fixing.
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
                      <span>Hours We Share With You</span>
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

        {/* Get a Quote */}
        <section
          id="offshore-quote"
          className="py-12 sm:py-16 lg:py-20 bg-[#060B22] text-white border-b border-white/10"
        >
          <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-5 space-y-6">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/10 border border-[#FFB020]/30 text-[#FFB020] text-xs font-black uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Get a Quote</span>
              </span>
              <h2 className="font-display font-black text-2xl sm:text-3xl lg:text-4xl text-white tracking-tight">
                Get a Quote for Offshore Marketing Services in India.
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed">
                Tell us the roles or tasks you have in mind and where you&apos;re based. We&apos;ll
                reply with a team size, a price, and the hours we&apos;d share.
              </p>

              <div className="p-5 rounded-2xl bg-white/[0.04] border border-white/10 space-y-3">
                <div className="font-display font-bold text-base text-[#FFB020]">
                  Speak With Our Founder or COO
                </div>
                <p className="text-xs text-slate-300">Free roadmap and team suggestion</p>
                <div className="flex flex-wrap gap-2 pt-1">
                  {["Reply Within 24 Hours", "Squads Ready in 7 Days", "NDA on Request"].map((tp) => (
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
                formId="offshore-marketing-lead-form"
                sourceTag="Offshore Marketing Services Page"
                title="Plan Your Offshore Team"
                subtitle="It takes a minute or two. Rough answers are fine."
                variant="light"
                descriptionPlaceholder="Tell us the roles or tasks you have in mind and where you're based..."
              />
            </div>
          </div>
        </section>

        <OffshoreFaqSection />
        <OffshoreReadyCtaSection />
      </main>

      <Footer />
    </div>
  );
}
