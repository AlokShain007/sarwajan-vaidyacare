export type CareModuleType =
  | "HOME_HEALTHCARE"
  | "DOCTOR_CONSULTATION"
  | "AYURVEDIC_WELLNESS"
  | "ELDERLY_CARE"
  | "EMERGENCY_ASSISTANCE";

export type VerificationStatus =
  | "VERIFIED"
  | "DRAFT_PENDING_VERIFICATION"
  | "REQUIRES_LICENSING_CHECK";

export interface SeedCategory {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  moduleType: CareModuleType;
  iconName: string;
  isVaidya24Branded: boolean;
  displayOrder: number;
  isActive: boolean;
}

export interface SeedService {
  id: string;
  slug: string;
  name: string;
  categoryId: string;
  shortDescription: string;
  fullDescription: string;
  preparationNotes: string;
  durationMinutes: number;
  basePriceInr: number | null;
  pricingLabel: string;
  pricingSource: string;
  sourceCapturedAt: string;
  verificationStatus: VerificationStatus;
  requiresPrescription: boolean;
  isPublished: boolean;
  isFeatured: boolean;
  displayOrder: number;
}

export interface SeedPackage {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  moduleType: CareModuleType;
  sessionsCount: number;
  validityDays: number;
  priceInr: number | null;
  discountPercent: number;
  verificationStatus: VerificationStatus;
  isSubscription: boolean;
  billingCycle: string | null;
  isVaidya24Branded: boolean;
  isPublished: boolean;
}

export interface SeedDiscount {
  id: string;
  code: string;
  description: string;
  discountType: "PERCENT" | "FLAT";
  value: number;
  minOrderInr: number;
  maxDiscountInr: number | null;
  isActive: boolean;
  usageCount: number;
}

export interface SeedContentBlock {
  key: string;
  title: string;
  content: string;
}

export const SEED_CATEGORIES: SeedCategory[] = [
  {
    id: "cat_home_nursing",
    slug: "home-healthcare-nursing",
    name: "Home Nursing & Injections",
    tagline: "Qualified GNM/BSc nursing support at home",
    description:
      "Structured home nursing visits covering prescribed injections, wound dressing, IV infusion monitoring, catheter care, and nebulisation in Patna.",
    moduleType: "HOME_HEALTHCARE",
    iconName: "HeartPulse",
    isVaidya24Branded: false,
    displayOrder: 1,
    isActive: true,
  },
  {
    id: "cat_diagnostics",
    slug: "home-diagnostics",
    name: "Home Diagnostics & ECG",
    tagline: "Point-of-care monitoring at your residence",
    description:
      "Portable 12-lead ECG monitoring and vital-sign assessments coordinated at home with structured digital records.",
    moduleType: "HOME_HEALTHCARE",
    iconName: "Activity",
    isVaidya24Branded: false,
    displayOrder: 2,
    isActive: true,
  },
  {
    id: "cat_physio",
    slug: "physiotherapy-rehab",
    name: "Physiotherapy & Mobility",
    tagline: "Post-operative and musculoskeletal recovery",
    description:
      "Home-based physiotherapy guidance for post-surgery rehabilitation, joint stiffness, and mobility restoration.",
    moduleType: "HOME_HEALTHCARE",
    iconName: "Accessibility",
    isVaidya24Branded: false,
    displayOrder: 3,
    isActive: true,
  },
  {
    id: "cat_doctor",
    slug: "doctor-consultation",
    name: "Doctor Consultation",
    tagline: "Tele-consultation & home physician assessment",
    description:
      "Medical consultations aligned with Telemedicine Practice Guidelines (2020), including nurse-assisted home evaluations.",
    moduleType: "DOCTOR_CONSULTATION",
    iconName: "Stethoscope",
    isVaidya24Branded: false,
    displayOrder: 4,
    isActive: true,
  },
  {
    id: "cat_ayurveda",
    slug: "ayurvedic-wellness",
    name: "Ayurvedic & Wellness",
    tagline: "Traditional Prakriti-guided preventive care",
    description:
      "Preventive Ayurvedic guidance, lifestyle counselling, and restorative wellness consultations led by qualified BAMS practitioners.",
    moduleType: "AYURVEDIC_WELLNESS",
    iconName: "Leaf",
    isVaidya24Branded: false,
    displayOrder: 5,
    isActive: true,
  },
  {
    id: "cat_elderly",
    slug: "elderly-care",
    name: "Vaidya 24 Elderly Care",
    tagline: "Dedicated senior support under वैद्य 24",
    description:
      "Regular vitals tracking, medication schedule support, post-discharge recovery check-ins, and family updates for senior citizens in Bihar.",
    moduleType: "ELDERLY_CARE",
    iconName: "ShieldCheck",
    isVaidya24Branded: true,
    displayOrder: 6,
    isActive: true,
  },
  {
    id: "cat_emergency",
    slug: "emergency-assistance",
    name: "Vaidya 24 Emergency Response",
    tagline: "24×7 triage & hospital escalation coordination",
    description:
      "Urgent care coordination, immediate 108/112 ambulance escalation support, and rapid home nurse triage preparation.",
    moduleType: "EMERGENCY_ASSISTANCE",
    iconName: "Siren",
    isVaidya24Branded: true,
    displayOrder: 7,
    isActive: true,
  },
];

export const SEED_SERVICES: SeedService[] = [
  {
    id: "svc_home_base",
    slug: "home-nursing-visit-assessment",
    name: "Home Nursing Visit (Base Assessment)",
    categoryId: "cat_home_nursing",
    shortDescription:
      "Scheduled home visit by a verified nurse for vital-sign checks and baseline nursing care.",
    fullDescription:
      "An independently structured home nursing visit where an empanelled GNM/BSc qualified nurse records blood pressure, pulse, SpO2, temperature, and basic clinical observations at your residence.",
    preparationNotes: "Keep recent discharge summaries or doctor prescriptions ready.",
    durationMinutes: 30,
    basePriceInr: 299,
    pricingLabel: "From ₹299 (Draft – Pending Verification)",
    pricingSource: "Public Reference Archive (2026-11-25)",
    sourceCapturedAt: "2026-11-25",
    verificationStatus: "DRAFT_PENDING_VERIFICATION",
    requiresPrescription: false,
    isPublished: true,
    isFeatured: true,
    displayOrder: 1,
  },
  {
    id: "svc_ecg_12lead",
    slug: "12-lead-home-ecg-monitoring",
    name: "12-Lead Home ECG Monitoring",
    categoryId: "cat_diagnostics",
    shortDescription:
      "Portable 12-lead electrocardiogram recording performed safely in your home environment.",
    fullDescription:
      "Trained technician or nurse performs a resting 12-lead ECG at home using calibrated portable equipment and shares the digital tracing for physician review.",
    preparationNotes: "Avoid applying chest lotions or oils before the visit; wear loose clothing.",
    durationMinutes: 30,
    basePriceInr: 399,
    pricingLabel: "₹399+ (Draft – Pending Verification)",
    pricingSource: "Public Reference Archive (2026-11-25)",
    sourceCapturedAt: "2026-11-25",
    verificationStatus: "DRAFT_PENDING_VERIFICATION",
    requiresPrescription: false,
    isPublished: true,
    isFeatured: true,
    displayOrder: 2,
  },
  {
    id: "svc_nebulisation",
    slug: "assisted-home-nebulisation",
    name: "Assisted Home Nebulisation",
    categoryId: "cat_home_nursing",
    shortDescription:
      "Supervised respiratory nebulisation session at home with single-use sterile mask.",
    fullDescription:
      "Assisted nebulisation therapy administered according to your physician's prescription, including pre- and post-session oxygen saturation checks.",
    preparationNotes: "Valid doctor prescription required for bronchodilator/medication respules.",
    durationMinutes: 25,
    basePriceInr: 199,
    pricingLabel: "₹199+ (Draft – Pending Verification)",
    pricingSource: "Public Reference Archive (2026-11-25)",
    sourceCapturedAt: "2026-11-25",
    verificationStatus: "DRAFT_PENDING_VERIFICATION",
    requiresPrescription: true,
    isPublished: true,
    isFeatured: true,
    displayOrder: 3,
  },
  {
    id: "svc_tetanus",
    slug: "tetanus-toxoid-injection-home",
    name: "Tetanus Toxoid (TT) Injection at Home",
    categoryId: "cat_home_nursing",
    shortDescription:
      "Sterile intramuscular TT injection administered at home following safety checks.",
    fullDescription:
      "Single-use sterile syringe administration of physician-advised Tetanus Toxoid injection with post-injection observation and safe biohazard sharps disposal.",
    preparationNotes: "Requires valid medical advice/prescription and prior allergy confirmation.",
    durationMinutes: 20,
    basePriceInr: 249,
    pricingLabel: "₹249+ (Draft – Pending Verification)",
    pricingSource: "Public Reference Archive (2026-11-25)",
    sourceCapturedAt: "2026-11-25",
    verificationStatus: "DRAFT_PENDING_VERIFICATION",
    requiresPrescription: true,
    isPublished: true,
    isFeatured: true,
    displayOrder: 4,
  },
  {
    id: "svc_b12",
    slug: "vitamin-b12-injection-home",
    name: "Vitamin B12 Intramuscular Injection",
    categoryId: "cat_home_nursing",
    shortDescription:
      "Prescribed Vitamin B12 injection delivered at home using sealed single-use consumables.",
    fullDescription:
      "Convenient home administration of physician-prescribed Vitamin B12 / methylcobalamin injections with aseptic skin preparation and digital visit documentation.",
    preparationNotes: "Upload valid doctor prescription during booking.",
    durationMinutes: 20,
    basePriceInr: 249,
    pricingLabel: "₹249+ (Draft – Pending Verification)",
    pricingSource: "Public Reference Archive (2026-11-25)",
    sourceCapturedAt: "2026-11-25",
    verificationStatus: "DRAFT_PENDING_VERIFICATION",
    requiresPrescription: true,
    isPublished: true,
    isFeatured: true,
    displayOrder: 5,
  },
  {
    id: "svc_antibiotic_inj",
    slug: "prescribed-antibiotic-injection-home",
    name: "Prescribed Antibiotic Injection Administration",
    categoryId: "cat_home_nursing",
    shortDescription:
      "Supervised antibiotic injection administration strictly against a valid physician prescription.",
    fullDescription:
      "Senior-nurse supervised administration of prescribed antibiotic injections with mandatory allergy history verification and post-dose monitoring.",
    preparationNotes: "Valid written prescription dated within clinical validity window is mandatory.",
    durationMinutes: 30,
    basePriceInr: 298,
    pricingLabel: "₹298+ (Draft – Pending Verification)",
    pricingSource: "Public Reference Archive (2026-11-25)",
    sourceCapturedAt: "2026-11-25",
    verificationStatus: "DRAFT_PENDING_VERIFICATION",
    requiresPrescription: true,
    isPublished: true,
    isFeatured: true,
    displayOrder: 6,
  },
  {
    id: "svc_wound_dressing",
    slug: "sterile-post-op-wound-dressing",
    name: "Sterile Post-Op & Wound Dressing",
    categoryId: "cat_home_nursing",
    shortDescription:
      "Aseptic wound cleaning, suture inspection, and sterile dressing change at home.",
    fullDescription:
      "Performed by experienced nursing personnel using sterile dressing packs to support surgical recovery, diabetic foot care, or minor wound healing while minimizing hospital travel.",
    preparationNotes: "Share surgical discharge note or wound care instructions in advance.",
    durationMinutes: 40,
    basePriceInr: 498,
    pricingLabel: "₹498+ (Draft – Pending Verification)",
    pricingSource: "Public Reference Archive (2026-11-25)",
    sourceCapturedAt: "2026-11-25",
    verificationStatus: "DRAFT_PENDING_VERIFICATION",
    requiresPrescription: false,
    isPublished: true,
    isFeatured: true,
    displayOrder: 7,
  },
  {
    id: "svc_home_consult",
    slug: "nurse-assisted-tele-doctor-consultation",
    name: "Nurse-Assisted Home & Tele-Doctor Consultation",
    categoryId: "cat_doctor",
    shortDescription:
      "Home nurse vital assessment paired with a live registered medical practitioner tele-consultation.",
    fullDescription:
      "A nurse visits with diagnostic vitals tools (BP, pulse oximeter, thermometer, glucometer) and connects you via video with a registered doctor for clinical evaluation and digital prescription.",
    preparationNotes: "Keep past medical records and ongoing medications accessible.",
    durationMinutes: 35,
    basePriceInr: 499,
    pricingLabel: "₹499 (Draft – Pending Verification)",
    pricingSource: "Public Reference Archive (2026-11-25)",
    sourceCapturedAt: "2026-11-25",
    verificationStatus: "DRAFT_PENDING_VERIFICATION",
    requiresPrescription: false,
    isPublished: true,
    isFeatured: true,
    displayOrder: 8,
  },
  {
    id: "svc_physio",
    slug: "home-physiotherapy-session",
    name: "Home Physiotherapy Session",
    categoryId: "cat_physio",
    shortDescription:
      "One-on-one guided physiotherapy session at home for mobility, pain relief, and rehab.",
    fullDescription:
      "Individualized physical therapy session at your residence covering post-joint-replacement exercises, stroke rehabilitation support, and neck/back pain management.",
    preparationNotes: "Wear comfortable exercise attire and keep orthopaedic/X-ray notes ready.",
    durationMinutes: 45,
    basePriceInr: 999,
    pricingLabel: "From ₹999 (Draft – Pending Verification)",
    pricingSource: "Public Reference Archive (2026-11-25)",
    sourceCapturedAt: "2026-11-25",
    verificationStatus: "DRAFT_PENDING_VERIFICATION",
    requiresPrescription: false,
    isPublished: true,
    isFeatured: true,
    displayOrder: 9,
  },
  {
    id: "svc_iv_drip",
    slug: "iv-drip-infusion-monitoring",
    name: "IV Drip & Infusion Support at Home",
    categoryId: "cat_home_nursing",
    shortDescription:
      "Prescribed intravenous fluid or infusion setup and monitoring by senior nursing staff.",
    fullDescription:
      "Cannulation and supervised IV infusion monitoring conducted strictly under a valid registered physician's order.",
    preparationNotes: "Mandatory doctor prescription specifying fluid/medication and infusion rate.",
    durationMinutes: 60,
    basePriceInr: null,
    pricingLabel: "Price Pending Verification",
    pricingSource: "Reference Category (Unpriced in snapshot)",
    sourceCapturedAt: "2026-11-25",
    verificationStatus: "DRAFT_PENDING_VERIFICATION",
    requiresPrescription: true,
    isPublished: true,
    isFeatured: false,
    displayOrder: 10,
  },
  {
    id: "svc_catheter",
    slug: "catheter-and-tube-care-home",
    name: "Catheter & Feeding Tube Care",
    categoryId: "cat_home_nursing",
    shortDescription:
      "Hygienic urinary catheter or Ryles tube insertion, replacement, and maintenance at home.",
    fullDescription:
      "Sterile home nursing procedure for bedridden or post-surgical patients requiring Foley catheter or nasogastric tube management under medical guidance.",
    preparationNotes: "Requires physician advice; specify catheter/tube size if known.",
    durationMinutes: 45,
    basePriceInr: null,
    pricingLabel: "Price Pending Verification",
    pricingSource: "Reference Category (Unpriced in snapshot)",
    sourceCapturedAt: "2026-11-25",
    verificationStatus: "DRAFT_PENDING_VERIFICATION",
    requiresPrescription: true,
    isPublished: true,
    isFeatured: false,
    displayOrder: 11,
  },
  {
    id: "svc_ayurveda_consult",
    slug: "bams-ayurvedic-wellness-consultation",
    name: "BAMS Ayurvedic & Prakriti Consultation",
    categoryId: "cat_ayurveda",
    shortDescription:
      "Holistic Prakriti assessment, dietary regimen, and preventive wellness planning with a BAMS physician.",
    fullDescription:
      "Structured Ayurvedic consultation focusing on digestive health, metabolic balance, stress management, and seasonal Dinacharya/Ritucharya guidance.",
    preparationNotes: "Available as tele-consultation or scheduled home consultation once BAMS panel activates.",
    durationMinutes: 30,
    basePriceInr: null,
    pricingLabel: "Pending Rate Card Configuration",
    pricingSource: "Sarwajan VaidyaCare Launch Module",
    sourceCapturedAt: "2026-11-26",
    verificationStatus: "REQUIRES_LICENSING_CHECK",
    requiresPrescription: false,
    isPublished: true,
    isFeatured: false,
    displayOrder: 12,
  },
  {
    id: "svc_elder_vitals",
    slug: "vaidya24-elder-vitals-medication-visit",
    name: "Vaidya 24 Senior Vitals & Medication Check",
    categoryId: "cat_elderly",
    shortDescription:
      "Regular home check-in for elderly family members with vitals logging and medicine organizer review.",
    fullDescription:
      "Part of the वैद्य 24 Elder Care initiative in Patna: scheduled nurse visit to check BP, blood sugar, SpO2, review daily pill boxes, and share a structured status update with family caregivers.",
    preparationNotes: "Provide emergency family contact details and current medication list.",
    durationMinutes: 45,
    basePriceInr: null,
    pricingLabel: "Pending Rate Card Configuration",
    pricingSource: "Sarwajan VaidyaCare – Vaidya 24 Module",
    sourceCapturedAt: "2026-11-26",
    verificationStatus: "DRAFT_PENDING_VERIFICATION",
    requiresPrescription: false,
    isPublished: true,
    isFeatured: false,
    displayOrder: 13,
  },
  {
    id: "svc_emergency_triage",
    slug: "vaidya24-emergency-triage-coordination",
    name: "Vaidya 24 Emergency Triage & Hospital Coordination",
    categoryId: "cat_emergency",
    shortDescription:
      "Rapid tele-triage coordination and 108/112 ambulance & hospital escalation support.",
    fullDescription:
      "Important: For life-threatening emergencies (chest pain, stroke signs, severe trauma, unconsciousness), call 112 or 108 immediately. This coordination request assists families with rapid triage routing and nearest hospital admission coordination once operational.",
    preparationNotes: "Module pending EMS & clinical escalation protocol sign-off.",
    durationMinutes: 20,
    basePriceInr: null,
    pricingLabel: "Pending Clinical Protocol Sign-off",
    pricingSource: "Sarwajan VaidyaCare – Vaidya 24 Module",
    sourceCapturedAt: "2026-11-26",
    verificationStatus: "REQUIRES_LICENSING_CHECK",
    requiresPrescription: false,
    isPublished: true,
    isFeatured: false,
    displayOrder: 14,
  },
];

export const SEED_PACKAGES: SeedPackage[] = [
  {
    id: "pkg_vaidya24_elder_monthly",
    slug: "vaidya24-elder-care-monthly-plan",
    name: "Vaidya 24 Senior Wellness Monthly Plan",
    tagline: "Structured weekly nurse check-ins & family health updates",
    description:
      "Includes 4 scheduled home vitals & medication adherence visits per month, 1 tele-doctor review, and priority care coordination in Patna.",
    moduleType: "ELDERLY_CARE",
    sessionsCount: 5,
    validityDays: 30,
    priceInr: null,
    discountPercent: 0,
    verificationStatus: "DRAFT_PENDING_VERIFICATION",
    isSubscription: true,
    billingCycle: "Monthly",
    isVaidya24Branded: true,
    isPublished: true,
  },
  {
    id: "pkg_postop_wound_5",
    slug: "post-op-wound-recovery-5-pack",
    name: "Post-Surgery Home Dressing Pack (5 Visits)",
    tagline: "Consistent sterile dressing & surgical recovery monitoring",
    description:
      "Five scheduled home dressing visits using tamper-evident sterile packs with progress notes for your treating surgeon.",
    moduleType: "HOME_HEALTHCARE",
    sessionsCount: 5,
    validityDays: 21,
    priceInr: null,
    discountPercent: 10,
    verificationStatus: "DRAFT_PENDING_VERIFICATION",
    isSubscription: false,
    billingCycle: null,
    isVaidya24Branded: false,
    isPublished: true,
  },
  {
    id: "pkg_ayurveda_holistic",
    slug: "ayurvedic-prakriti-wellness-program",
    name: "Sarwajan Holistic Ayurveda 3-Session Plan",
    tagline: "Personalized Prakriti consultation & 30-day lifestyle follow-up",
    description:
      "Initial BAMS physician consultation, tailored diet & Dinacharya plan, and two follow-up wellness reviews.",
    moduleType: "AYURVEDIC_WELLNESS",
    sessionsCount: 3,
    validityDays: 45,
    priceInr: null,
    discountPercent: 0,
    verificationStatus: "REQUIRES_LICENSING_CHECK",
    isSubscription: false,
    billingCycle: null,
    isVaidya24Branded: false,
    isPublished: true,
  },
];

export const SEED_DISCOUNTS: SeedDiscount[] = [
  {
    id: "disc_patna_launch",
    code: "VAIDYA10",
    description: "Draft introductory 10% care coordination discount (Admin toggleable)",
    discountType: "PERCENT",
    value: 10,
    minOrderInr: 250,
    maxDiscountInr: 200,
    isActive: true,
    usageCount: 0,
  },
];

export const SEED_CONTENT_BLOCKS: SeedContentBlock[] = [
  {
    key: "launch_notice",
    title: "Service Launch & Pricing Notice",
    content:
      "Sarwajan VaidyaCare Health Private Limited (Patna, Bihar) is completing final clinical onboarding and rate-card verification. Services marked 'Draft – Pending Verification' display provisional reference figures until confirmed by management.",
  },
  {
    key: "coverage_area",
    title: "Primary Service Region",
    content:
      "Beur, Phulwari Sharif, Danapur, Kankarbagh, Boring Road, Bailey Road, and Greater Patna Municipal Area, Bihar.",
  },
  {
    key: "grievance_officer",
    title: "DPDP Act 2023 Grievance Officer",
    content:
      "Grievance Desk, SARWAJAN VAIDYACARE HEALTH PRIVATE LIMITED, Road No. 5B, S K Vihar Colony, Beur, Patna, Phulwari, Bihar – 800002. Email: vaidyacare.online@gmail.com | Mobile: +91 9708786223",
  },
];

