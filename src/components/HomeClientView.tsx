"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Activity,
  ArrowRight,
  BadgeCheck,
  Bandage,
  CalendarPlus,
  Clock,
  Droplets,
  HeartHandshake,
  HeartPulse,
  Leaf,
  MapPin,
  PhoneCall,
  ShieldCheck,
  Siren,
  Stethoscope,
  Syringe,
  Wind,
  Zap,
} from "lucide-react";
import { assetPath } from "@/lib/assets";
import { COMPANY_INFO } from "@/lib/company";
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

  const quickNursingActions =
    lang === "hi"
      ? [
          {
            title: "इंजेक्शन सहायता",
            price: "₹249+ से",
            eta: "20–30 मिनट",
            href: "/services?category=injections",
            bookHref: "/book?service=vitamin-b12-injection&urgent=1",
            icon: Syringe,
          },
          {
            title: "IV ड्रिप / इन्फ्यूजन",
            price: "₹449+ से",
            eta: "30–150 मिनट",
            href: "/services?category=iv-drips-and-infusions",
            bookHref: "/book?service=iv-hydration-drip&urgent=1",
            icon: Droplets,
          },
          {
            title: "घाव व ड्रेसिंग केयर",
            price: "₹348+ से",
            eta: "20–45 मिनट",
            href: "/services?category=wound-care",
            bookHref: "/book?service=wound-dressing&urgent=1",
            icon: Bandage,
          },
          {
            title: "कैथेटर व ट्यूब केयर",
            price: "₹648+ से",
            eta: "20–45 मिनट",
            href: "/services?category=catheter-and-tube-care",
            bookHref: "/book?service=catheter-maintenance&urgent=1",
            icon: HeartPulse,
          },
          {
            title: "होम नेबुलाइजेशन",
            price: "₹199+ से",
            eta: "30 मिनट",
            href: "/services?category=respiratory-care",
            bookHref: "/book?service=home-nebulisation&urgent=1",
            icon: Wind,
          },
          {
            title: "टीकाकरण (वैक्सीन)",
            price: "₹249+ से",
            eta: "20 मिनट",
            href: "/services?category=vaccinations",
            bookHref: "/book?service=tetanus-shot&urgent=1",
            icon: ShieldCheck,
          },
          {
            title: "12-लीड ECG व ब्लड टेस्ट",
            price: "₹229+ से",
            eta: "15–30 मिनट",
            href: "/services?category=home-diagnostics",
            bookHref: "/book?service=ecg-at-home-12-lead&urgent=1",
            icon: Activity,
          },
          {
            title: "परामर्श एवं रिन्यूअल",
            price: "₹149 से",
            eta: "15–40 मिनट",
            href: "/services?category=doctor-consultation",
            bookHref: "/book?service=at-home-consultation&urgent=1",
            icon: Stethoscope,
          },
        ]
      : [
          {
            title: "Injections at Home",
            price: "From ₹249+",
            eta: "20–30 min",
            href: "/services?category=injections",
            bookHref: "/book?service=vitamin-b12-injection&urgent=1",
            icon: Syringe,
          },
          {
            title: "IV Drips & Infusions",
            price: "From ₹449+",
            eta: "30–150 min",
            href: "/services?category=iv-drips-and-infusions",
            bookHref: "/book?service=iv-hydration-drip&urgent=1",
            icon: Droplets,
          },
          {
            title: "Wound & Stitch Care",
            price: "From ₹348+",
            eta: "20–45 min",
            href: "/services?category=wound-care",
            bookHref: "/book?service=wound-dressing&urgent=1",
            icon: Bandage,
          },
          {
            title: "Catheter & NG Tube",
            price: "From ₹648+",
            eta: "20–45 min",
            href: "/services?category=catheter-and-tube-care",
            bookHref: "/book?service=catheter-maintenance&urgent=1",
            icon: HeartPulse,
          },
          {
            title: "Home Nebulisation",
            price: "From ₹199+",
            eta: "30 min",
            href: "/services?category=respiratory-care",
            bookHref: "/book?service=home-nebulisation&urgent=1",
            icon: Wind,
          },
          {
            title: "Home Vaccinations",
            price: "From ₹249+",
            eta: "20 min",
            href: "/services?category=vaccinations",
            bookHref: "/book?service=tetanus-shot&urgent=1",
            icon: ShieldCheck,
          },
          {
            title: "Home ECG & Blood Tests",
            price: "From ₹229+",
            eta: "15–30 min",
            href: "/services?category=home-diagnostics",
            bookHref: "/book?service=ecg-at-home-12-lead&urgent=1",
            icon: Activity,
          },
          {
            title: "At-Home Consultation",
            price: "From ₹149",
            eta: "15–40 min",
            href: "/services?category=doctor-consultation",
            bookHref: "/book?service=at-home-consultation&urgent=1",
            icon: Stethoscope,
          },
        ];

  const modules =
    lang === "hi"
      ? [
          {
            href: "/home-healthcare",
            title: "त्वरित होम नर्सिंग",
            desc: "इंजेक्शन, IV ड्रिप, घाव ड्रेसिंग, कैथेटर केयर, नेबुलाइजेशन और टीकाकरण।",
            icon: Syringe,
            badge: "त्वरित नर्स सहायता",
          },
          {
            href: "/services?category=home-diagnostics",
            title: "होम ECG और ब्लड टेस्ट",
            desc: "घर पर 12-लीड ECG, CBC, शुगर, HbA1c, थायरॉयड, LFT, KFT और यूरिन सैंपल।",
            icon: Activity,
            badge: "डोरस्टेप डायग्नोस्टिक्स",
          },
          {
            href: "/elderly-care",
            title: "वैद्य 24 वरिष्ठ नर्सिंग",
            desc: "बिहार में बुजुर्गों के लिए नियमित वाइटल्स जांच, बेडसोर केयर और दवा सहायता।",
            icon: HeartHandshake,
            badge: "वैद्य 24 पहचान",
          },
          {
            href: "/emergency-assistance",
            title: "वैद्य 24 त्वरित सहायता",
            desc: "24×7 ट्रायेज समन्वय और तत्काल 108 / 112 एम्बुलेंस सहायता मार्गदर्शन।",
            icon: Siren,
            badge: "वैद्य 24 पहचान",
          },
          {
            href: "/ayurvedic-wellness",
            title: "आयुर्वेद एवं रिहैब",
            desc: "फिजियोथेरेपी सहायता एवं BAMS चिकित्सकों द्वारा निवारक स्वास्थ्य मार्गदर्शन।",
            icon: Leaf,
            badge: "सहायक देखभाल",
          },
        ]
      : [
          {
            href: "/home-healthcare",
            title: "Quick Home Nursing",
            desc: "Injections, IV drips, wound dressing, catheter care, nebulisation & vaccines.",
            icon: Syringe,
            badge: "Immediate Dispatch",
          },
          {
            href: "/services?category=home-diagnostics",
            title: "Home ECG & Blood Tests",
            desc: "12-lead ECG, CBC, blood glucose, HbA1c, thyroid, kidney & liver sample collection.",
            icon: Activity,
            badge: "Doorstep Lab Support",
          },
          {
            href: "/elderly-care",
            title: "Vaidya 24 Senior Nursing",
            desc: "Regular vitals checks, bedsore care, tube maintenance & daily caregiver updates.",
            icon: HeartHandshake,
            badge: "वैद्य 24 Identity",
          },
          {
            href: "/emergency-assistance",
            title: "Vaidya 24 Urgent Help",
            desc: "24×7 rapid triage coordination and immediate 108 / 112 escalation support.",
            icon: Siren,
            badge: "वैद्य 24 Identity",
          },
          {
            href: "/ayurvedic-wellness",
            title: "Rehab & Wellness",
            desc: "Post-op physiotherapy mobility support and preventive Ayurvedic wellness guidance.",
            icon: Leaf,
            badge: "Supportive Care",
          },
        ];

  const safetyItems =
    lang === "hi"
      ? [
          {
            title: "प्रमाणीकरण और पहचान सत्यापन",
            body: "नियुक्ति से पहले नर्सों का राज्य नर्सिंग काउंसिल पंजीकरण, आधार KYC और पुलिस सत्यापन।",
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
            title: "Verified GNM / BSc Nursing Staff",
            body: "Every nurse undergoes state nursing council registration check, Aadhaar KYC, and background verification before assignment.",
          },
          {
            title: "Sealed Single-Use Sterile Kits",
            body: "Every nursing visit uses tamper-evident sterile consumables opened in front of the patient with safe sharps disposal.",
          },
          {
            title: "Prescription-First Safety Protocol",
            body: "Injections, infusions, nebulisation, and catheter insertions strictly follow valid physician prescriptions.",
          },
        ];

  const stepItems =
    lang === "hi"
      ? [
          {
            step: "01",
            title: "नर्सिंग सेवा चुनें",
            body: "इंजेक्शन, IV ड्रिप, ड्रेसिंग, कैथेटर या ब्लड टेस्ट चुनें और रोगी का विवरण दर्ज करें।",
          },
          {
            step: "02",
            title: "पता और तुरंत स्लॉट चुनें",
            body: "पटना का पता और 'नेक्स्ट अवेलेबल / अर्जेंट' या पसंदीदा समय स्लॉट चुनें।",
          },
          {
            step: "03",
            title: "नर्स आगमन व पारदर्शी भुगतान",
            body: "प्रमाणित नर्स स्टराइल किट के साथ घर पहुंचती हैं; विज़िट के बाद UPI/कैश या ऑनलाइन भुगतान करें।",
          },
        ]
      : [
          {
            step: "01",
            title: "1. Service & 2. Patient",
            body: "Pick the immediate nursing procedure (injection, IV drip, wound care, catheter, ECG) and select patient details.",
          },
          {
            step: "02",
            title: "3. Address & Urgent Slot",
            body: "Enter your Patna address and select 'Next Available / Urgent' or a preferred 2-hour visit window.",
          },
          {
            step: "03",
            title: "4. Payment & Nurse Arrival",
            body: "Get instant Booking ID (SVC-...). A certified nurse arrives with a sterile kit; pay on visit or online.",
          },
        ];

  const showcaseItems =
    lang === "hi"
      ? [
          {
            href: "/home-healthcare",
            img: "/images/real-home-nursing.jpg",
            title: "बेडसाइड नर्सिंग, इंजेक्शन एवं IV ड्रिप",
            caption: "अस्पताल जाए बिना घर पर सुरक्षित इंजेक्शन, IV ड्रिप, ड्रेसिंग और वाइटल्स जांच।",
          },
          {
            href: "/services?category=wound-care",
            img: "/images/svc-wound-care.jpg",
            title: "पोस्ट-सर्जरी, ड्रेसिंग व कैथेटर केयर",
            caption: "बेडरोगियों और वरिष्ठ नागरिकों के लिए प्रशिक्षित नर्सों द्वारा संवेदनशील बेडसाइड देखभाल।",
          },
          {
            href: "/services?category=home-diagnostics",
            img: "/images/svc-blood-test.jpg",
            title: "होम ECG एवं डोरस्टेप ब्लड सैंपल",
            caption: "सुबह घर से ही 12-लीड ECG, शुगर, CBC, थायरॉयड और किडनी/लिवर टेस्ट सैंपल कलेक्शन।",
          },
        ]
      : [
          {
            href: "/home-healthcare",
            img: "/images/real-home-nursing.jpg",
            title: "Immediate Bedside Nursing & IV Support",
            caption:
              "Fast, sterile home administration for injections, IV drips, nebulisation, and post-op wound dressing.",
          },
          {
            href: "/services?category=wound-care",
            img: "/images/svc-wound-care.jpg",
            title: "Wound, Catheter & Post-Discharge Care",
            caption:
              "Dignified, infection-safe wound dressing, stitch removal, catheter, and NG tube support at home.",
          },
          {
            href: "/services?category=home-diagnostics",
            img: "/images/svc-blood-test.jpg",
            title: "Home ECG & Doorstep Lab Collection",
            caption:
              "Portable 12-lead ECG and painless home blood/urine sample collection without waiting in lab queues.",
          },
        ];

  return (
    <div className="space-y-12 pb-10">
      {/* Immediate Nursing Hero Section */}
      <section className="bg-gradient-to-br from-brand-green-dark via-brand-green to-brand-teal text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 border border-white/25 text-xs font-bold">
              <Zap className="w-3.5 h-3.5 text-amber-300" />
              <span>{t.home.locationBadge}</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
              {t.home.heroTitleStart}{" "}
              <span className="text-teal-200">{t.home.heroTitleEnd}</span>
            </h1>

            <p className="text-base sm:text-lg text-emerald-50/95 leading-relaxed max-w-2xl">
              {t.home.heroSubtitle}
            </p>

            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                href="/book?urgent=1"
                className="hero-cta-white inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white text-brand-green-dark font-extrabold text-sm hover:bg-emerald-50 transition-colors shadow-md"
              >
                <CalendarPlus className="w-4 h-4" />
                {t.home.bookService}
              </Link>
              <a
                href={`tel:${COMPANY_INFO.supportPhoneTel}`}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-amber-400 text-brand-ink font-extrabold text-sm hover:bg-amber-300 transition-colors shadow-md"
              >
                <PhoneCall className="w-4 h-4" />
                {t.home.callDesk} ({COMPANY_INFO.supportPhone})
              </a>
              <Link
                href="/services"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-white/10 border border-white/30 text-white font-bold text-sm hover:bg-white/20 transition-colors"
              >
                {t.home.exploreServices}
              </Link>
            </div>

            <div className="grid grid-cols-3 gap-3 pt-2 max-w-xl text-xs">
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

          {/* Right Panel: Quick Immediate Nursing Request Card */}
          <div className="lg:col-span-5">
            <div className="bg-white rounded-3xl p-4 sm:p-5 shadow-xl border border-white/30 text-brand-ink space-y-4">
              <div className="relative overflow-hidden rounded-2xl aspect-[16/9] bg-brand-surface">
                <Image
                  src={assetPath("/images/real-home-nursing.jpg")}
                  alt="Certified nurse providing immediate bedside care at home in Patna"
                  fill
                  priority
                  className="object-cover"
                />
                <div className="absolute bottom-2.5 left-2.5 right-2.5 bg-brand-ink/85 backdrop-blur text-white rounded-xl px-3 py-2 flex items-center justify-between gap-2 text-xs">
                  <span className="inline-flex items-center gap-1.5 font-bold">
                    <MapPin className="w-3.5 h-3.5 text-teal-300" />
                    Patna Nursing Dispatch Active
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-emerald-500 text-white font-extrabold text-[10px]">
                    Sterile Kit Included
                  </span>
                </div>
              </div>

              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-brand-teal">
                      {t.home.careIdentityLabel}
                    </p>
                    <p className="text-sm font-bold text-brand-ink">{t.home.careIdentitySub}</p>
                  </div>
                  <div className="logo-surface rounded-xl p-1 shrink-0">
                    <Image
                      src={assetPath("/images/vaidya24-logo-vertical.png")}
                      alt="वैद्य 24 — Emergency Response | Elder Care | Bihar"
                      width={96}
                      height={112}
                      className="h-11 w-auto object-contain shrink-0"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 pt-1">
                  {quickNursingActions.slice(0, 4).map((item) => {
                    const Icon = item.icon;
                    return (
                      <Link
                        key={item.title}
                        href={item.bookHref}
                        className="flex items-center gap-2 rounded-xl bg-brand-surface hover:bg-brand-green-light border border-brand-border px-2.5 py-2 transition-colors"
                      >
                        <Icon className="w-4 h-4 text-brand-green shrink-0" />
                        <div className="min-w-0">
                          <p className="text-xs font-bold text-brand-ink truncate">{item.title}</p>
                          <p className="text-[10px] font-semibold text-brand-teal">{item.price}</p>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* One-Tap Immediate Nursing Support Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 -mt-6 space-y-5">
        <div className="bg-white rounded-3xl border border-brand-border p-5 sm:p-7 shadow-sm space-y-5">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-3">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-widest text-brand-teal inline-flex items-center gap-1.5">
                <Zap className="w-3.5 h-3.5 text-amber-600" />
                {t.home.quickHelpEyebrow}
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-brand-ink mt-1">
                {t.home.quickHelpHeading}
              </h2>
              <p className="text-sm text-brand-muted mt-1">{t.home.quickHelpSub}</p>
            </div>
            <Link
              href="/book?urgent=1"
              className="shrink-0 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-brand-green text-white text-xs font-extrabold hover:bg-brand-green-dark"
            >
              <Zap className="w-3.5 h-3.5" />
              {t.home.scheduleVisit}
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {quickNursingActions.map((cat) => {
              const Icon = cat.icon;
              return (
                <div
                  key={cat.title}
                  className="rounded-2xl border border-brand-border bg-brand-surface p-4 flex flex-col justify-between gap-3 hover:border-brand-green transition-colors"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="w-10 h-10 rounded-xl bg-brand-green-light text-brand-green flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-brand-muted bg-white px-2 py-0.5 rounded-full border border-brand-border">
                      <Clock className="w-3 h-3 text-brand-teal" />
                      {cat.eta}
                    </span>
                  </div>
                  <div>
                    <h3 className="text-sm font-extrabold text-brand-ink">{cat.title}</h3>
                    <p className="text-xs font-bold text-brand-green mt-0.5">{cat.price}</p>
                  </div>
                  <div className="flex items-center gap-2 pt-1">
                    <Link
                      href={cat.href}
                      className="flex-1 text-center py-1.5 rounded-lg border border-brand-border bg-white text-[11px] font-bold text-brand-ink hover:bg-brand-green-light"
                    >
                      View Options
                    </Link>
                    <Link
                      href={cat.bookHref}
                      className="flex-1 text-center py-1.5 rounded-lg bg-brand-green text-white text-[11px] font-bold hover:bg-brand-green-dark"
                    >
                      Quick Book
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Launch Verification Banner */}
      {launchNotice && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6">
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

      {/* Featured Nursing Procedures */}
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

      {/* 5 Care Modules (Nursing-first) */}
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

      {/* Real-World Nursing Visual Showcase */}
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
          <Link href="/book?urgent=1" className="text-sm font-bold text-brand-green hover:underline">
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

      {/* Clinical Standards & 4-Step Quick Workflow */}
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
