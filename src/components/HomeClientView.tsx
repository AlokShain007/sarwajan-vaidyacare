"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Activity,
  ArrowRight,
  BadgeCheck,
  CalendarPlus,
  HeartHandshake,
  Leaf,
  MapPin,
  PhoneCall,
  ShieldCheck,
  Siren,
  Stethoscope,
} from "lucide-react";
import { assetPath } from "@/lib/assets";
import type { SeedCategory, SeedContentBlock, SeedService } from "@/lib/seed-data";
import { ServiceCard } from "./ServiceCard";
import { useLanguage } from "./LanguageProvider";

export function HomeClientView({
  categoriesCount,
  featuredServices,
  launchNotice,
  coverageBlock,
}: {
  categoriesCount: number;
  featuredServices: (SeedService & { category: SeedCategory })[];
  launchNotice?: SeedContentBlock;
  coverageBlock?: SeedContentBlock;
}) {
  const { lang, t } = useLanguage();

  const modules =
    lang === "hi"
      ? [
          {
            href: "/home-healthcare",
            title: "होम हेल्थकेयर",
            desc: "घर पर निर्धारित इंजेक्शन, ड्रेसिंग, नेबुलाइजेशन, ECG और नर्सिंग देखभाल।",
            icon: Activity,
            badge: "ड्राफ्ट – सत्यापन लंबित",
          },
          {
            href: "/doctor-consultation",
            title: "डॉक्टर परामर्श",
            desc: "टेली-परामर्श एवं नर्स-सहायक होम डॉक्टर मूल्यांकन।",
            icon: Stethoscope,
            badge: "टेलीमेडिसिन दिशानिर्देश",
          },
          {
            href: "/ayurvedic-wellness",
            title: "आयुर्वेद एवं स्वास्थ्य",
            desc: "BAMS चिकित्सकों द्वारा प्रकृति, जीवनशैली एवं निवारक परामर्श।",
            icon: Leaf,
            badge: "BAMS ऑनबोर्डिंग जारी",
          },
          {
            href: "/elderly-care",
            title: "वैद्य 24 वरिष्ठ सेवा",
            desc: "बिहार में बुजुर्गों के लिए नियमित वाइटल्स जांच एवं दवा सहायता।",
            icon: HeartHandshake,
            badge: "वैद्य 24 पहचान",
          },
          {
            href: "/emergency-assistance",
            title: "वैद्य 24 आपातकाल",
            desc: "24×7 ट्रायेज समन्वय और तत्काल 108 / 112 सहायता मार्गदर्शन।",
            icon: Siren,
            badge: "वैद्य 24 पहचान",
          },
        ]
      : [
          {
            href: "/home-healthcare",
            title: "Home Healthcare",
            desc: "Prescribed injections, wound dressing, nebulisation, ECG & nursing care at home.",
            icon: Activity,
            badge: "Draft – Pending Verification",
          },
          {
            href: "/doctor-consultation",
            title: "Doctor Consultation",
            desc: "Tele-consultation & nurse-assisted home physician evaluations.",
            icon: Stethoscope,
            badge: "Telemedicine Guidelines Aligned",
          },
          {
            href: "/ayurvedic-wellness",
            title: "Ayurvedic & Wellness",
            desc: "BAMS physician-guided Prakriti, lifestyle, and preventive wellness care.",
            icon: Leaf,
            badge: "Pending BAMS Onboarding",
          },
          {
            href: "/elderly-care",
            title: "Vaidya 24 Elderly Care",
            desc: "Routine senior vitals, medicine adherence & family health updates in Bihar.",
            icon: HeartHandshake,
            badge: "वैद्य 24 Identity",
          },
          {
            href: "/emergency-assistance",
            title: "Vaidya 24 Emergency",
            desc: "24×7 triage coordination and immediate 108 / 112 escalation guidance.",
            icon: Siren,
            badge: "वैद्य 24 Identity",
          },
        ];

  const safetyItems =
    lang === "hi"
      ? [
          {
            title: "प्रमाणीकरण और पहचान सत्यापन",
            body: "नियुक्ति से पहले नर्सों एवं चिकित्सकों का राज्य काउंसिल पंजीकरण, आधार KYC और पुलिस सत्यापन।",
          },
          {
            title: "एकल-उपयोग स्टराइल किट",
            body: "सभी प्रक्रिया किट सीलबंद होते हैं और रोगी के सामने खोले जाते हैं, साथ ही बायो-हेज़ार्ड निपटान होता है।",
          },
          {
            title: "पर्ची-आधारित दवा नियम",
            body: "इंजेक्शन और IV प्रक्रियाएं केवल पंजीकृत चिकित्सक के वैध पर्चे के आधार पर ही की जाती हैं।",
          },
        ]
      : [
          {
            title: "Credential & Identity Verification",
            body: "Nurses and clinicians undergo state council registration verification, Aadhaar KYC, and police verification before assignment.",
          },
          {
            title: "Single-Use Sterile Consumables",
            body: "All procedure kits are sealed, tamper-evident, and opened in front of the patient with proper biohazard sharps disposal.",
          },
          {
            title: "Prescription-First Medication Rule",
            body: "Injections, infusions, and prescription therapies are administered strictly against valid registered medical practitioner orders.",
          },
        ];

  const stepItems =
    lang === "hi"
      ? [
          {
            step: "01",
            title: "सेवा और समय चुनें",
            body: "सेवा या पैकेज चुनें, रोगी का विवरण, पटना का पता और पसंदीदा समय स्लॉट दर्ज करें।",
          },
          {
            step: "02",
            title: "बुकिंग आईडी प्राप्त करें",
            body: "तुरंत बुकिंग आईडी (SVC-...) प्राप्त करें और 'बुकिंग' पेज पर स्थिति ट्रैक करें।",
          },
          {
            step: "03",
            title: "सुरक्षित सेवा एवं डिजिटल सारांश",
            body: "सत्यापित स्टाफ समय पर पहुंचता है या ऑनलाइन जुड़ता है, और पारदर्शी डिजिटल सारांश मिलता है।",
          },
        ]
      : [
          {
            step: "01",
            title: "Select Service & Slot",
            body: "Choose a healthcare service or package, enter patient details, address in Patna, and preferred appointment window.",
          },
          {
            step: "02",
            title: "Receive Booking ID & Confirmation",
            body: "Get an instant Booking ID (SVC-...) and track coordinator confirmation & status updates inside My Bookings.",
          },
          {
            step: "03",
            title: "Care Delivery & Digital Summary",
            body: "Verified clinician arrives or connects remotely as scheduled, followed by structured visit records and transparent billing.",
          },
        ];

  const showcaseItems =
    lang === "hi"
      ? [
          {
            href: "/home-healthcare",
            img: "/images/real-home-nursing.jpg",
            title: "होम नर्सिंग एवं वरिष्ठ जांच",
            caption: "बीपी जांच, ड्रेसिंग, इंजेक्शन और बुजुर्गों की देखभाल के लिए सम्मानजनक घरेलू सेवा।",
          },
          {
            href: "/doctor-consultation",
            img: "/images/real-doctor-consult.jpg",
            title: "डॉक्टर टेली-परामर्श एवं होम समीक्षा",
            caption: "घर पर नर्स द्वारा वाइटल्स जांच के साथ पंजीकृत डॉक्टर से वीडियो परामर्श।",
          },
          {
            href: "/ayurvedic-wellness",
            img: "/images/real-ayurveda.jpg",
            title: "पारंपरिक आयुर्वेदिक एवं प्रकृति देखभाल",
            caption: "योग्य BAMS चिकित्सकों के मार्गदर्शन में निवारक जीवनशैली एवं स्वास्थ्य योजना।",
          },
        ]
      : [
          {
            href: "/home-healthcare",
            img: "/images/real-home-nursing.jpg",
            title: "Home Nursing & Senior Vitals",
            caption:
              "Respectful doorstep nursing support for BP checks, wound dressing, injections, and elderly monitoring.",
          },
          {
            href: "/doctor-consultation",
            img: "/images/real-doctor-consult.jpg",
            title: "Doctor Tele-Consultation & Home Review",
            caption:
              "Connect with registered physicians remotely or with nurse-assisted home diagnostic capture.",
          },
          {
            href: "/ayurvedic-wellness",
            img: "/images/real-ayurveda.jpg",
            title: "Traditional Ayurvedic & Prakriti Wellness",
            caption:
              "Preventive lifestyle guidance and restorative wellness routines led by qualified BAMS practitioners.",
          },
        ];

  return (
    <div className="space-y-12 pb-10">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-brand-green-dark via-brand-green to-brand-teal text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 border border-white/20 text-xs font-semibold">
              <MapPin className="w-3.5 h-3.5 text-teal-200" />
              <span>{t.home.locationBadge}</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
              {t.home.heroTitleStart} <span className="text-teal-200">Vaidya 24</span>{" "}
              {t.home.heroTitleEnd}
            </h1>

            <p className="text-base sm:text-lg text-emerald-50/90 leading-relaxed max-w-2xl">
              {t.home.heroSubtitle}
            </p>

            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                href="/book"
                className="hero-cta-white inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white text-brand-green-dark font-extrabold text-sm hover:bg-emerald-50 transition-colors shadow-md"
              >
                <CalendarPlus className="w-4 h-4" />
                {t.home.bookService}
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/10 border border-white/30 text-white font-bold text-sm hover:bg-white/20 transition-colors"
              >
                {t.home.exploreServices}
              </Link>
            </div>

            <div className="grid grid-cols-3 gap-3 pt-3 max-w-lg text-xs">
              <div className="bg-white/10 rounded-xl p-3 border border-white/15">
                <p className="font-extrabold text-sm">{t.home.stat1Title}</p>
                <p className="text-emerald-100 mt-0.5">{t.home.stat1Sub}</p>
              </div>
              <div className="bg-white/10 rounded-xl p-3 border border-white/15">
                <p className="font-extrabold text-sm">{t.home.stat2Title}</p>
                <p className="text-emerald-100 mt-0.5">{t.home.stat2Sub}</p>
              </div>
              <div className="bg-white/10 rounded-xl p-3 border border-white/15">
                <p className="font-extrabold text-sm">{t.home.stat3Title}</p>
                <p className="text-emerald-100 mt-0.5">{t.home.stat3Sub}</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="bg-white rounded-3xl p-4 sm:p-5 shadow-xl border border-white/30 text-brand-ink space-y-4">
              <div className="relative overflow-hidden rounded-2xl aspect-[16/10] bg-brand-surface">
                <Image
                  src={assetPath("/images/real-home-nursing.jpg")}
                  alt="Certified nurse checking patient blood pressure at home in Bihar"
                  fill
                  priority
                  className="object-cover"
                />
              </div>
              <div className="flex items-center justify-between gap-3 pt-1">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-brand-teal">
                    {t.home.careIdentityLabel}
                  </p>
                  <p className="text-sm font-bold text-brand-ink">{t.home.careIdentitySub}</p>
                </div>
                <div className="logo-surface rounded-xl p-1.5 shrink-0">
                  <Image
                    src={assetPath("/images/vaidya24-logo-vertical.png")}
                    alt="वैद्य 24 — Emergency Response | Elder Care | Bihar"
                    width={120}
                    height={140}
                    className="h-14 w-auto object-contain shrink-0"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Launch Verification Banner */}
      {launchNotice && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 -mt-6">
          <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 sm:p-5 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div className="text-sm text-amber-950">
              <p className="font-extrabold">{launchNotice.title}</p>
              <p className="mt-0.5 text-amber-900">{launchNotice.content}</p>
            </div>
            <Link
              href="/pricing"
              className="shrink-0 px-4 py-2 rounded-xl bg-amber-900 text-white text-xs font-bold hover:bg-amber-950 text-center"
            >
              {t.home.reviewRates}
            </Link>
          </div>
        </section>
      )}

      {/* 5 Core Care Modules */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-brand-teal">
              {t.home.modulesEyebrow}
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-brand-ink mt-1">
              {t.home.modulesHeading}
            </h2>
          </div>
          <Link href="/services" className="text-sm font-bold text-brand-green hover:underline">
            {t.home.viewAllCategories.replace("{count}", String(categoriesCount))}
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {modules.map((mod) => {
            const Icon = mod.icon;
            return (
              <Link
                key={mod.href}
                href={mod.href}
                className="group bg-white rounded-2xl border border-brand-border p-5 flex flex-col justify-between hover:border-brand-green hover:shadow-md transition-all"
              >
                <div className="space-y-3">
                  <div className="w-11 h-11 rounded-xl bg-brand-green-light text-brand-green flex items-center justify-center group-hover:bg-brand-green group-hover:text-white transition-colors">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-extrabold text-brand-ink">{mod.title}</h3>
                  <p className="text-xs text-brand-muted leading-relaxed">{mod.desc}</p>
                </div>
                <div className="pt-4 mt-4 border-t border-brand-border/60 flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase tracking-wide text-brand-teal">
                    {mod.badge}
                  </span>
                  <ArrowRight className="w-4 h-4 text-brand-green" />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Featured Services */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-brand-teal">
              {t.home.catalogueEyebrow}
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-brand-ink mt-1">
              {t.home.catalogueHeading}
            </h2>
            <p className="text-sm text-brand-muted mt-1">{t.home.catalogueSub}</p>
          </div>
          <Link href="/pricing" className="text-sm font-bold text-brand-green hover:underline">
            {t.home.fullPricingTable}
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {featuredServices.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </section>

      {/* Real-World Care Visual Showcase */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-brand-teal">
              {t.home.showcaseEyebrow}
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-brand-ink mt-1">
              {t.home.showcaseHeading}
            </h2>
          </div>
          <Link href="/book" className="text-sm font-bold text-brand-green hover:underline">
            {t.home.scheduleVisit}
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {showcaseItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group bg-white rounded-2xl border border-brand-border overflow-hidden shadow-sm hover:shadow-md transition-all"
            >
              <div className="relative aspect-[16/10] bg-brand-surface overflow-hidden">
                <Image
                  src={assetPath(item.img)}
                  alt={item.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-5 space-y-1.5">
                <h3 className="text-base font-extrabold text-brand-ink group-hover:text-brand-green">
                  {item.title}
                </h3>
                <p className="text-xs text-brand-muted leading-relaxed">{item.caption}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Vaidya 24 Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="bg-white rounded-3xl border border-brand-border p-6 sm:p-10 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-4 flex justify-center logo-surface rounded-2xl p-6 border border-brand-border">
            <Image
              src={assetPath("/images/vaidya24-logo-vertical.png")}
              alt="वैद्य 24 — Emergency Response | Elder Care | Bihar"
              width={260}
              height={300}
              className="h-52 w-auto object-contain"
            />
          </div>
          <div className="lg:col-span-8 space-y-4">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-vaidya-blue bg-blue-50 px-3 py-1 rounded-full">
              {t.home.vaidyaBadge}
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-brand-ink">
              {t.home.vaidyaHeading}
            </h2>
            <p className="text-sm sm:text-base text-brand-muted leading-relaxed">
              {t.home.vaidyaBody}
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                href="/elderly-care"
                className="px-5 py-3 rounded-xl bg-brand-green text-white text-sm font-bold hover:bg-brand-green-dark"
              >
                {t.home.exploreElder}
              </Link>
              <Link
                href="/emergency-assistance"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-red-200 bg-red-50 text-red-800 text-sm font-bold hover:bg-red-100"
              >
                <PhoneCall className="w-4 h-4" />
                {t.home.emergencyProtocol}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Clinical Standards & Simple 3-Step Workflow */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-3xl border border-brand-border p-6 sm:p-8 space-y-5">
          <div className="flex items-center gap-2 text-brand-green">
            <ShieldCheck className="w-6 h-6" />
            <h2 className="text-xl font-extrabold text-brand-ink">{t.home.safetyHeading}</h2>
          </div>
          <div className="space-y-4">
            {safetyItems.map((item) => (
              <div key={item.title} className="flex items-start gap-3">
                <BadgeCheck className="w-5 h-5 text-brand-teal shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-sm font-bold text-brand-ink">{item.title}</h3>
                  <p className="text-xs text-brand-muted mt-0.5 leading-relaxed">{item.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-3xl border border-brand-border p-6 sm:p-8 space-y-5">
          <h2 className="text-xl font-extrabold text-brand-ink">{t.home.howItWorksHeading}</h2>
          <ol className="space-y-4">
            {stepItems.map((s) => (
              <li key={s.step} className="flex items-start gap-3">
                <span className="w-8 h-8 rounded-lg bg-brand-green-light text-brand-green font-extrabold text-xs flex items-center justify-center shrink-0">
                  {s.step}
                </span>
                <div>
                  <h3 className="text-sm font-bold text-brand-ink">{s.title}</h3>
                  <p className="text-xs text-brand-muted mt-0.5 leading-relaxed">{s.body}</p>
                </div>
              </li>
            ))}
          </ol>
          {coverageBlock && (
            <div className="bg-brand-surface border border-brand-border rounded-xl p-3.5 text-xs text-brand-muted">
              <strong className="text-brand-ink">{coverageBlock.title}:</strong>{" "}
              {coverageBlock.content}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

