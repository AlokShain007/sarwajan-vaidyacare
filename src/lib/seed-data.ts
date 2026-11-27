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

export type PatientSelectionOption = "Male" | "Female" | "Adult" | "Child" | "All";

export const PATIENT_SELECTION_OPTIONS: PatientSelectionOption[] = [
  "All",
  "Adult",
  "Child",
  "Male",
  "Female",
];

export const BOOKING_STEPS = [
  { step: 1, key: "service", label: "Service" },
  { step: 2, key: "patient", label: "Patient" },
  { step: 3, key: "address", label: "Address" },
  { step: 4, key: "payment", label: "Payment" },
] as const;

export const COMMON_SERVICE_FEATURES = [
  "Certified nurse",
  "Sterile kit",
  "Prescription required (for applicable services)",
] as const;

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

const CATALOG_SOURCE = "Extracted Nurse Service Catalog (2026-11-27)";
const CATALOG_DATE = "2026-11-27";

interface CatalogServiceInput {
  id: string;
  slug: string;
  name: string;
  categoryId: string;
  durationMinutes: number;
  basePriceInr: number;
  isStartingPrice?: boolean;
  requiresPrescription?: boolean;
  isFeatured?: boolean;
  shortDescription: string;
  fullDescription: string;
  preparationNotes: string;
  displayOrder: number;
}

function makeCatalogService(input: CatalogServiceInput): SeedService {
  const isStarting = input.isStartingPrice ?? true;
  const formattedPrice = `₹${input.basePriceInr.toLocaleString("en-IN")}${isStarting ? "+" : ""}`;
  return {
    id: input.id,
    slug: input.slug,
    name: input.name,
    categoryId: input.categoryId,
    shortDescription: input.shortDescription,
    fullDescription: input.fullDescription,
    preparationNotes: input.preparationNotes,
    durationMinutes: input.durationMinutes,
    basePriceInr: input.basePriceInr,
    pricingLabel: `${formattedPrice} (Draft – Pending Verification)`,
    pricingSource: CATALOG_SOURCE,
    sourceCapturedAt: CATALOG_DATE,
    verificationStatus: "DRAFT_PENDING_VERIFICATION",
    requiresPrescription: input.requiresPrescription ?? false,
    isPublished: true,
    isFeatured: input.isFeatured ?? false,
    displayOrder: input.displayOrder,
  };
}

/**
 * Returns the target patient selection group(s) for a service,
 * supporting filtering by Male, Female, Adult, Child, or All.
 */
export function getServicePatientOptions(service: Pick<SeedService, "name" | "categoryId">): PatientSelectionOption[] {
  const lower = service.name.toLowerCase();
  if (lower.includes("(male)")) return ["Male", "Adult"];
  if (lower.includes("(female)") || lower.includes("women's") || lower.includes("ivf")) {
    return ["Female", "Adult"];
  }
  if (lower.includes("child") || lower.includes("paediatric")) {
    return ["Child"];
  }
  if (lower.includes("adult")) {
    return ["Adult"];
  }
  return ["All"];
}

/**
 * Returns common clinical service feature badges applicable to a service.
 */
export function getServiceFeatures(
  service: Pick<SeedService, "requiresPrescription">,
  category?: Pick<SeedCategory, "moduleType">
): string[] {
  const features: string[] = [];
  if (category?.moduleType === "DOCTOR_CONSULTATION") {
    features.push("Certified clinician");
  } else {
    features.push("Certified nurse");
    features.push("Sterile kit");
  }
  if (service.requiresPrescription) {
    features.push("Prescription required");
  }
  return features;
}

export function formatServicePrice(service: Pick<SeedService, "basePriceInr" | "pricingLabel">): string {
  if (service.basePriceInr === null) return "Pending Quote";
  const hasPlus = service.pricingLabel.includes("+");
  return `₹${service.basePriceInr.toLocaleString("en-IN")}${hasPlus ? "+" : ""}`;
}

export const SEED_CATEGORIES: SeedCategory[] = [
  {
    id: "cat_vaccinations",
    slug: "vaccinations",
    name: "Vaccinations",
    tagline: "Safe, cold-chain compliant home immunization visits",
    description:
      "Certified nurse administration for child vaccinations, adult vaccines, tetanus shots, and post-exposure rabies vaccination at home.",
    moduleType: "HOME_HEALTHCARE",
    iconName: "Syringe",
    isVaidya24Branded: false,
    displayOrder: 1,
    isActive: true,
  },
  {
    id: "cat_injections",
    slug: "injections",
    name: "Injections",
    tagline: "Prescribed IM/IV/SC injections with sterile single-use kits",
    description:
      "Home administration of antibiotic, pain relief, anti-inflammatory, vitamin B12, nutrition, and IVF injections against valid prescriptions.",
    moduleType: "HOME_HEALTHCARE",
    iconName: "Syringe",
    isVaidya24Branded: false,
    displayOrder: 2,
    isActive: true,
  },
  {
    id: "cat_wound_care",
    slug: "wound-care",
    name: "Wound Care",
    tagline: "Aseptic dressing, surgical recovery, and ulcer management",
    description:
      "Sterile dressing packs for routine wounds, post-surgery incisions, diabetic wounds, burns, pressure sores, and suture removal at home.",
    moduleType: "HOME_HEALTHCARE",
    iconName: "Bandage",
    isVaidya24Branded: false,
    displayOrder: 3,
    isActive: true,
  },
  {
    id: "cat_catheter_tube",
    slug: "catheter-and-tube-care",
    name: "Catheter & Tube Care",
    tagline: "Hygienic catheter, NG tube, and enema nursing procedures",
    description:
      "Dignified home nursing procedures for urinary catheter insertion, maintenance, replacement, removal, NG tube insertion, and enema care.",
    moduleType: "HOME_HEALTHCARE",
    iconName: "HeartPulse",
    isVaidya24Branded: false,
    displayOrder: 4,
    isActive: true,
  },
  {
    id: "cat_respiratory",
    slug: "respiratory-care",
    name: "Respiratory Care",
    tagline: "Supervised breathing & nebulisation support at home",
    description:
      "Home respiratory nebulisation therapy administered with single-use sterile masks and vital-sign monitoring.",
    moduleType: "HOME_HEALTHCARE",
    iconName: "Wind",
    isVaidya24Branded: false,
    displayOrder: 5,
    isActive: true,
  },
  {
    id: "cat_iv_drips",
    slug: "iv-drips-and-infusions",
    name: "IV Drips & Infusions",
    tagline: "Monitored home IV fluids, infusions, and cannula removal",
    description:
      "Physician-prescribed intravenous hydration, pantoprazole, anti-nausea, multivitamin, diuretic, iron sucrose infusions, and IV line removal.",
    moduleType: "HOME_HEALTHCARE",
    iconName: "Droplets",
    isVaidya24Branded: false,
    displayOrder: 6,
    isActive: true,
  },
  {
    id: "cat_doctor",
    slug: "doctor-consultation",
    name: "Consultations",
    tagline: "Home physician visits, specialist advice & prescription renewals",
    description:
      "General physician home consultations, chronic disease reviews, paediatric, women's health, nephrology, dental advice, and prescription renewals.",
    moduleType: "DOCTOR_CONSULTATION",
    iconName: "Stethoscope",
    isVaidya24Branded: false,
    displayOrder: 7,
    isActive: true,
  },
  {
    id: "cat_diagnostics",
    slug: "home-diagnostics",
    name: "Diagnostics & Blood Tests",
    tagline: "12-lead home ECG & doorstep laboratory sample collection",
    description:
      "Portable 12-lead ECG monitoring plus CBC, blood glucose, HbA1c, lipid profile, thyroid, vitamin, kidney, liver, and urine sample collection at home.",
    moduleType: "HOME_HEALTHCARE",
    iconName: "Activity",
    isVaidya24Branded: false,
    displayOrder: 8,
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
    displayOrder: 9,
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
    displayOrder: 10,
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
    displayOrder: 11,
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
    displayOrder: 12,
    isActive: true,
  },
];

export const SEED_SERVICES: SeedService[] = [
  // 1. Vaccinations (1 - 4)
  makeCatalogService({
    id: "svc_child_vaccination",
    slug: "child-vaccination",
    name: "Child Vaccination",
    categoryId: "cat_vaccinations",
    durationMinutes: 20,
    basePriceInr: 249,
    isFeatured: true,
    shortDescription:
      "Certified nurse home visit for scheduled paediatric immunization with sterile kit.",
    fullDescription:
      "Gentle, aseptic home vaccination administration for infants and children by a certified nurse, including immunization card verification and post-dose observation.",
    preparationNotes: "Keep child's immunization record and vaccine vial (if self-supplied) ready.",
    displayOrder: 1,
  }),
  makeCatalogService({
    id: "svc_tetanus_shot",
    slug: "tetanus-shot",
    name: "Tetanus Shot",
    categoryId: "cat_vaccinations",
    durationMinutes: 20,
    basePriceInr: 249,
    shortDescription:
      "Sterile intramuscular Tetanus Toxoid (TT) shot administered safely at home.",
    fullDescription:
      "Single-use sterile syringe administration of Tetanus Toxoid injection at home following allergy checks and biohazard sharps disposal.",
    preparationNotes: "Confirm prior tetanus immunization history and any known allergies.",
    displayOrder: 2,
  }),
  makeCatalogService({
    id: "svc_adult_vaccination",
    slug: "adult-vaccination",
    name: "Adult Vaccination",
    categoryId: "cat_vaccinations",
    durationMinutes: 20,
    basePriceInr: 249,
    shortDescription:
      "Doorstep adult vaccine administration (flu, hepatitis, typhoid, pneumococcal, etc.).",
    fullDescription:
      "Certified nurse visit for scheduled adult vaccinations at home using sealed sterile consumables and post-administration monitoring.",
    preparationNotes: "Keep doctor's immunization recommendation or vaccine pack ready.",
    displayOrder: 3,
  }),
  makeCatalogService({
    id: "svc_rabies_vaccine",
    slug: "rabies-vaccine-post-exposure",
    name: "Rabies Vaccine (Post-Exposure)",
    categoryId: "cat_vaccinations",
    durationMinutes: 20,
    basePriceInr: 249,
    shortDescription:
      "Timely post-exposure rabies vaccination schedule administered at home.",
    fullDescription:
      "Structured day-wise post-exposure prophylaxis rabies vaccine administration at home by a certified nurse with sterile technique and dose schedule tracking.",
    preparationNotes: "Keep animal-bite clinic card/schedule and prescribed vaccine dose ready.",
    displayOrder: 4,
  }),

  // 2. Injections (5 - 11)
  makeCatalogService({
    id: "svc_antibiotic_inj",
    slug: "antibiotic-injection",
    name: "Antibiotic Injection",
    categoryId: "cat_injections",
    durationMinutes: 25,
    basePriceInr: 298,
    requiresPrescription: true,
    shortDescription:
      "Supervised antibiotic injection administration against a valid physician prescription.",
    fullDescription:
      "Certified nurse administration of prescribed intramuscular or intravenous antibiotic doses with allergy history screening and post-dose observation.",
    preparationNotes: "Valid written prescription dated within clinical validity window is mandatory.",
    displayOrder: 5,
  }),
  makeCatalogService({
    id: "svc_pain_relief_inj",
    slug: "pain-relief-injection",
    name: "Pain Relief Injection",
    categoryId: "cat_injections",
    durationMinutes: 20,
    basePriceInr: 298,
    requiresPrescription: true,
    shortDescription:
      "Prescribed analgesic injection administered at home with vital-sign checks.",
    fullDescription:
      "Safe home administration of physician-prescribed pain relief injections using single-use sterile syringes and post-injection comfort monitoring.",
    preparationNotes: "Valid doctor prescription specifying medicine name and dosage is mandatory.",
    displayOrder: 6,
  }),
  makeCatalogService({
    id: "svc_diclofenac_inj",
    slug: "diclofenac-pain-fever-injection",
    name: "Diclofenac / Pain & Fever Injection",
    categoryId: "cat_injections",
    durationMinutes: 20,
    basePriceInr: 249,
    requiresPrescription: true,
    shortDescription:
      "Prescribed Diclofenac or antipyretic/analgesic injection delivered at home.",
    fullDescription:
      "Aseptic intramuscular administration of prescribed Diclofenac or pain & fever injections with temperature/BP check and sharps disposal.",
    preparationNotes: "Valid doctor prescription required; inform nurse of NSAID/gastric history.",
    displayOrder: 7,
  }),
  makeCatalogService({
    id: "svc_anti_inflammatory_inj",
    slug: "anti-inflammatory-injection",
    name: "Anti-Inflammatory Injection",
    categoryId: "cat_injections",
    durationMinutes: 20,
    basePriceInr: 298,
    requiresPrescription: true,
    shortDescription:
      "Sterile home administration of prescribed anti-inflammatory medication.",
    fullDescription:
      "Certified nurse visit for physician-ordered anti-inflammatory injection therapy with pre-injection screening and sterile consumables.",
    preparationNotes: "Valid doctor prescription is mandatory.",
    displayOrder: 8,
  }),
  makeCatalogService({
    id: "svc_vitamin_nutrition_inj",
    slug: "vitamin-nutrition-injection",
    name: "Vitamin & Nutrition Injection",
    categoryId: "cat_injections",
    durationMinutes: 30,
    basePriceInr: 249,
    requiresPrescription: true,
    shortDescription:
      "Prescribed multivitamin or nutritional injection administered at home.",
    fullDescription:
      "Home administration of doctor-prescribed vitamin and nutritional injections using sterile single-use kits and post-dose observation.",
    preparationNotes: "Valid prescription and prescribed ampoule/vial required.",
    displayOrder: 9,
  }),
  makeCatalogService({
    id: "svc_b12_inj",
    slug: "vitamin-b12-injection",
    name: "Vitamin B12 Injection",
    categoryId: "cat_injections",
    durationMinutes: 20,
    basePriceInr: 249,
    requiresPrescription: true,
    isFeatured: true,
    shortDescription:
      "Prescribed Vitamin B12 / methylcobalamin injection delivered at home.",
    fullDescription:
      "Convenient home administration of physician-prescribed Vitamin B12 injections with aseptic skin preparation and digital visit documentation.",
    preparationNotes: "Valid doctor prescription required during booking.",
    displayOrder: 10,
  }),
  makeCatalogService({
    id: "svc_ivf_inj",
    slug: "ivf-injection",
    name: "IVF Injection",
    categoryId: "cat_injections",
    durationMinutes: 30,
    basePriceInr: 1150,
    requiresPrescription: true,
    shortDescription:
      "Timed, precision fertility/hormone IVF injection support at home.",
    fullDescription:
      "Discreet, punctual home administration of prescribed IVF stimulation or luteal-support injections (SC/IM) by trained nursing staff following exact fertility clinic timing.",
    preparationNotes: "Fertility specialist protocol sheet & valid prescription mandatory.",
    displayOrder: 11,
  }),

  // 3. Wound Care (12 - 17)
  makeCatalogService({
    id: "svc_wound_dressing",
    slug: "wound-dressing",
    name: "Wound Dressing",
    categoryId: "cat_wound_care",
    durationMinutes: 30,
    basePriceInr: 498,
    isFeatured: true,
    shortDescription:
      "Aseptic wound cleaning and sterile dressing change in your home.",
    fullDescription:
      "Performed by certified nursing personnel using sterile dressing packs to clean, inspect, and dress acute or healing wounds safely at home.",
    preparationNotes: "Share any wound care instructions or prescribed topical ointments.",
    displayOrder: 12,
  }),
  makeCatalogService({
    id: "svc_post_surgery_wound",
    slug: "post-surgery-wound-care",
    name: "Post-Surgery Wound Care",
    categoryId: "cat_wound_care",
    durationMinutes: 45,
    basePriceInr: 698,
    requiresPrescription: true,
    shortDescription:
      "Sterile surgical incision care, exudate assessment, and dressing replacement.",
    fullDescription:
      "Post-operative surgical wound management at home following surgeon discharge guidelines, including sterile irrigation and infection watch.",
    preparationNotes: "Surgical discharge summary / surgeon dressing order is mandatory.",
    displayOrder: 13,
  }),
  makeCatalogService({
    id: "svc_diabetic_wound",
    slug: "diabetic-wound-care",
    name: "Diabetic Wound Care",
    categoryId: "cat_wound_care",
    durationMinutes: 45,
    basePriceInr: 798,
    requiresPrescription: true,
    shortDescription:
      "Specialized aseptic diabetic foot & ulcer dressing at home.",
    fullDescription:
      "Careful debridement-free sterile cleansing, offloading guidance, and prescribed dressing application for diabetic foot or chronic ulcers.",
    preparationNotes: "Valid physician/podiatry wound care prescription is mandatory.",
    displayOrder: 14,
  }),
  makeCatalogService({
    id: "svc_burn_wound",
    slug: "burn-wound-dressing",
    name: "Burn Wound Dressing",
    categoryId: "cat_wound_care",
    durationMinutes: 40,
    basePriceInr: 798,
    requiresPrescription: true,
    shortDescription:
      "Gentle, sterile non-adherent dressing change for recovering burn wounds.",
    fullDescription:
      "Aseptic dressing replacement for superficial and healing partial-thickness burns using non-stick sterile gauze and prescribed topical agents.",
    preparationNotes: "Doctor prescription for burn topical medication/dressing protocol required.",
    displayOrder: 15,
  }),
  makeCatalogService({
    id: "svc_stitch_removal",
    slug: "stitch-removal",
    name: "Stitch Removal",
    categoryId: "cat_wound_care",
    durationMinutes: 20,
    basePriceInr: 348,
    shortDescription:
      "Painless, sterile suture or staple removal at home after healing.",
    fullDescription:
      "Certified nurse inspection of healed incision site followed by aseptic suture removal using single-use sterile suture-cutter kit.",
    preparationNotes: "Confirm surgeon's stitch-removal due date on your discharge note.",
    displayOrder: 16,
  }),
  makeCatalogService({
    id: "svc_bedsore_wound",
    slug: "bedsore-pressure-wound-care",
    name: "Bedsore / Pressure Wound Care",
    categoryId: "cat_wound_care",
    durationMinutes: 45,
    basePriceInr: 848,
    shortDescription:
      "Hygienic pressure ulcer dressing and caregiver positioning guidance.",
    fullDescription:
      "Comprehensive pressure sore cleaning and sterile dressing change for bedridden patients, paired with family guidance on turning schedules.",
    preparationNotes: "Keep prescribed barrier creams or special dressings ready if advised.",
    displayOrder: 17,
  }),

  // 4. Catheter & Tube Care (18 - 25)
  makeCatalogService({
    id: "svc_catheter_insertion_male",
    slug: "catheter-insertion-male",
    name: "Catheter Insertion (Male)",
    categoryId: "cat_catheter_tube",
    durationMinutes: 40,
    basePriceInr: 1598,
    requiresPrescription: true,
    shortDescription:
      "Aseptic male urinary Foley catheterisation performed at home.",
    fullDescription:
      "Dignified, strictly sterile urinary catheter insertion for male patients by a trained nurse using single-use sterile catheterisation tray.",
    preparationNotes: "Valid physician order specifying indication and catheter size is mandatory.",
    displayOrder: 18,
  }),
  makeCatalogService({
    id: "svc_catheter_insertion_female",
    slug: "catheter-insertion-female",
    name: "Catheter Insertion (Female)",
    categoryId: "cat_catheter_tube",
    durationMinutes: 40,
    basePriceInr: 1598,
    requiresPrescription: true,
    shortDescription:
      "Aseptic female urinary Foley catheterisation performed at home.",
    fullDescription:
      "Dignified, strictly sterile urinary catheter insertion for female patients by a trained female nurse using single-use sterile tray.",
    preparationNotes: "Valid physician order specifying indication and catheter size is mandatory.",
    displayOrder: 19,
  }),
  makeCatalogService({
    id: "svc_catheter_maintenance",
    slug: "catheter-maintenance",
    name: "Catheter Maintenance",
    categoryId: "cat_catheter_tube",
    durationMinutes: 30,
    basePriceInr: 648,
    shortDescription:
      "Sterile catheter hygiene care, urine bag change, and patency check.",
    fullDescription:
      "Routine meatal hygiene, drainage bag replacement, securement check, and infection-prevention assessment for indwelling catheters.",
    preparationNotes: "Keep replacement drainage bag ready if due for a bag change.",
    displayOrder: 20,
  }),
  makeCatalogService({
    id: "svc_catheter_removal",
    slug: "catheter-removal",
    name: "Catheter Removal",
    categoryId: "cat_catheter_tube",
    durationMinutes: 20,
    basePriceInr: 948,
    shortDescription:
      "Safe, gentle urinary catheter deflation and removal at home.",
    fullDescription:
      "Aseptic balloon deflation, smooth Foley catheter removal, and post-removal voiding guidance by a certified nurse.",
    preparationNotes: "Confirm doctor's clearance for catheter removal.",
    displayOrder: 21,
  }),
  makeCatalogService({
    id: "svc_catheter_replacement",
    slug: "catheter-replacement",
    name: "Catheter Replacement",
    categoryId: "cat_catheter_tube",
    durationMinutes: 40,
    basePriceInr: 898,
    requiresPrescription: true,
    shortDescription:
      "Scheduled sterile removal of old catheter and fresh Foley insertion.",
    fullDescription:
      "Complete aseptic change of indwelling urinary catheter for long-term catheterised patients to prevent blockages and CAUTI.",
    preparationNotes: "Valid doctor advice and catheter size specification mandatory.",
    displayOrder: 22,
  }),
  makeCatalogService({
    id: "svc_ng_tube_insertion",
    slug: "ng-tube-insertion",
    name: "NG Tube Insertion",
    categoryId: "cat_catheter_tube",
    durationMinutes: 45,
    basePriceInr: 1148,
    requiresPrescription: true,
    shortDescription:
      "Prescribed nasogastric (Ryles) feeding tube insertion and placement check.",
    fullDescription:
      "Careful insertion and securement of nasogastric feeding tube at home by senior nursing staff with placement verification and feeding instructions.",
    preparationNotes: "Valid physician order mandatory; patient should fast 2 hours prior if advised.",
    displayOrder: 23,
  }),
  makeCatalogService({
    id: "svc_enema_female",
    slug: "enema-female",
    name: "Enema (Female)",
    categoryId: "cat_catheter_tube",
    durationMinutes: 30,
    basePriceInr: 1150,
    shortDescription:
      "Private, dignified enema administration for female patients by female nurse.",
    fullDescription:
      "Safe, hygienic bowel cleansing or medicated enema administration at home for female patients with comfort monitoring.",
    preparationNotes: "Ensure nearby washroom access and any prescribed enema solution.",
    displayOrder: 24,
  }),
  makeCatalogService({
    id: "svc_enema_male",
    slug: "enema-male",
    name: "Enema (Male)",
    categoryId: "cat_catheter_tube",
    durationMinutes: 30,
    basePriceInr: 1150,
    shortDescription:
      "Private, hygienic enema administration for male patients at home.",
    fullDescription:
      "Safe, comfortable bowel cleansing or prescribed enema administration at home for male patients using sterile single-use kits.",
    preparationNotes: "Ensure nearby washroom access and any prescribed enema solution.",
    displayOrder: 25,
  }),

  // 5. Respiratory Care (26)
  makeCatalogService({
    id: "svc_nebulisation",
    slug: "home-nebulisation",
    name: "Home Nebulisation",
    categoryId: "cat_respiratory",
    durationMinutes: 30,
    basePriceInr: 199,
    requiresPrescription: true,
    isFeatured: true,
    shortDescription:
      "Supervised respiratory nebulisation session at home with sterile mask.",
    fullDescription:
      "Assisted nebulisation therapy administered according to your physician's prescription, including pre- and post-session SpO2 and respiratory rate checks.",
    preparationNotes: "Valid doctor prescription required for bronchodilator/medication respules.",
    displayOrder: 26,
  }),

  // 6. IV Drips & Infusions (27 - 33)
  makeCatalogService({
    id: "svc_iv_hydration",
    slug: "iv-hydration-drip",
    name: "IV Hydration Drip",
    categoryId: "cat_iv_drips",
    durationMinutes: 60,
    basePriceInr: 548,
    requiresPrescription: true,
    isFeatured: true,
    shortDescription:
      "Prescribed intravenous fluid hydration setup and rate monitoring at home.",
    fullDescription:
      "Aseptic IV cannulation and supervised saline/Ringer's lactate hydration drip administration strictly under a valid physician's order.",
    preparationNotes: "Mandatory doctor prescription specifying IV fluid type, volume, and rate.",
    displayOrder: 27,
  }),
  makeCatalogService({
    id: "svc_iv_pantoprazole",
    slug: "iv-pantoprazole-drip",
    name: "IV Pantoprazole Drip",
    categoryId: "cat_iv_drips",
    durationMinutes: 30,
    basePriceInr: 548,
    requiresPrescription: true,
    shortDescription:
      "Prescribed IV Pantoprazole infusion administered safely at home.",
    fullDescription:
      "Supervised intravenous Pantoprazole administration by a certified nurse with sterile consumables and vitals monitoring.",
    preparationNotes: "Valid physician prescription is mandatory.",
    displayOrder: 28,
  }),
  makeCatalogService({
    id: "svc_iv_anti_nausea",
    slug: "iv-anti-nausea-drip",
    name: "IV Anti-Nausea Drip",
    categoryId: "cat_iv_drips",
    durationMinutes: 30,
    basePriceInr: 548,
    requiresPrescription: true,
    shortDescription:
      "Prescribed IV antiemetic drip for acute nausea and vomiting relief.",
    fullDescription:
      "Certified nurse setup and monitoring of prescribed intravenous anti-nausea medication at home with hydration support.",
    preparationNotes: "Valid doctor prescription specifying drug and dose is mandatory.",
    displayOrder: 29,
  }),
  makeCatalogService({
    id: "svc_iv_multivitamin",
    slug: "iv-multivitamin-drip",
    name: "IV Multivitamin Drip",
    categoryId: "cat_iv_drips",
    durationMinutes: 45,
    basePriceInr: 648,
    requiresPrescription: true,
    shortDescription:
      "Prescribed intravenous multivitamin infusion monitored at home.",
    fullDescription:
      "Slow, monitored IV multivitamin infusion performed under registered doctor orders using sterile IV cannulation kits.",
    preparationNotes: "Valid physician prescription mandatory.",
    displayOrder: 30,
  }),
  makeCatalogService({
    id: "svc_iv_diuretic",
    slug: "iv-diuretic-drip-furosemide",
    name: "IV Diuretic Drip (Furosemide)",
    categoryId: "cat_iv_drips",
    durationMinutes: 30,
    basePriceInr: 548,
    requiresPrescription: true,
    shortDescription:
      "Monitored IV Furosemide diuretic administration under physician orders.",
    fullDescription:
      "Careful intravenous administration of prescribed Furosemide with pre- and post-dose blood pressure, pulse, and fluid output monitoring.",
    preparationNotes: "Current cardiologist/physician prescription with dose & rate mandatory.",
    displayOrder: 31,
  }),
  makeCatalogService({
    id: "svc_iv_iron_sucrose",
    slug: "iv-iron-sucrose-infusion",
    name: "IV Iron Sucrose Infusion",
    categoryId: "cat_iv_drips",
    durationMinutes: 150,
    basePriceInr: 848,
    requiresPrescription: true,
    shortDescription:
      "Extended supervised IV Iron Sucrose infusion at home with continuous vitals watch.",
    fullDescription:
      "Controlled 150-minute intravenous Iron Sucrose infusion administered strictly under a physician's order with test-dose vigilance and continuous nurse monitoring.",
    preparationNotes: "Valid physician prescription, recent Hb/ferritin report, and allergy history mandatory.",
    displayOrder: 32,
  }),
  makeCatalogService({
    id: "svc_iv_line_removal",
    slug: "iv-line-removal",
    name: "IV Line Removal",
    categoryId: "cat_iv_drips",
    durationMinutes: 15,
    basePriceInr: 449,
    requiresPrescription: false,
    shortDescription:
      "Safe, painless IV cannula removal and sterile site dressing at home.",
    fullDescription:
      "Aseptic removal of peripheral IV cannula after therapy completion, gentle haemostasis compression, and sterile adhesive dressing.",
    preparationNotes: "Confirm completion of your prescribed IV course prior to removal.",
    displayOrder: 33,
  }),

  // 7. Consultations (34 - 40 + At Home Consultation)
  makeCatalogService({
    id: "svc_general_physician_home",
    slug: "general-physician-at-home",
    name: "General Physician at Home",
    categoryId: "cat_doctor",
    durationMinutes: 35,
    basePriceInr: 499,
    isStartingPrice: false,
    isFeatured: false,
    shortDescription:
      "In-person home evaluation by a registered General Physician for acute or routine illness.",
    fullDescription:
      "Structured 35-minute physician assessment at your residence covering vitals review, physical examination, clinical diagnosis, and digital prescription.",
    preparationNotes: "Keep past medical records and ongoing medications accessible.",
    displayOrder: 34,
  }),
  makeCatalogService({
    id: "svc_chronic_disease_review",
    slug: "chronic-disease-review",
    name: "Chronic Disease Review",
    categoryId: "cat_doctor",
    durationMinutes: 40,
    basePriceInr: 699,
    isStartingPrice: false,
    shortDescription:
      "Comprehensive home/tele review for diabetes, hypertension, thyroid, or cardiac care.",
    fullDescription:
      "Dedicated 40-minute clinical review of lab trends, blood pressure/glucose logs, and long-term medication titration with a registered physician.",
    preparationNotes: "Keep last 3 months of blood reports and medicine strips ready.",
    displayOrder: 35,
  }),
  makeCatalogService({
    id: "svc_paediatric_consult",
    slug: "paediatric-consultation-at-home",
    name: "Paediatric Consultation at Home",
    categoryId: "cat_doctor",
    durationMinutes: 30,
    basePriceInr: 599,
    isStartingPrice: false,
    shortDescription:
      "Child-friendly physician consultation at home for fevers, infections, and growth checks.",
    fullDescription:
      "Comfort-first home consultation for infants and children avoiding crowded clinic waiting rooms, complete with weight/vitals assessment and care plan.",
    preparationNotes: "Keep child's immunization card and current symptom timeline ready.",
    displayOrder: 36,
  }),
  makeCatalogService({
    id: "svc_womens_health_consult",
    slug: "womens-health-consult",
    name: "Women's Health Consult",
    categoryId: "cat_doctor",
    durationMinutes: 20,
    basePriceInr: 399,
    isStartingPrice: false,
    shortDescription:
      "Private women's health medical consultation for preventive, hormonal, or postnatal care.",
    fullDescription:
      "Confidential 20-minute medical consultation addressing women's health concerns, anaemia, PCOS, antenatal/postnatal guidance, and preventive screenings.",
    preparationNotes: "Keep recent lab reports or ultrasound notes handy if applicable.",
    displayOrder: 37,
  }),
  makeCatalogService({
    id: "svc_kidney_nephrology_consult",
    slug: "kidney-nephrology-consult",
    name: "Kidney & Nephrology Consult",
    categoryId: "cat_doctor",
    durationMinutes: 20,
    basePriceInr: 399,
    isStartingPrice: false,
    shortDescription:
      "Focused renal & kidney function consultation covering creatinine, eGFR, and fluid balance.",
    fullDescription:
      "Structured 20-minute clinical review of kidney function tests, blood pressure control, urine protein findings, and renal-safe medication adjustments.",
    preparationNotes: "Keep latest Creatinine/eGFR, electrolytes, and urine routine reports ready.",
    displayOrder: 38,
  }),
  makeCatalogService({
    id: "svc_dental_advice_consult",
    slug: "dental-advice-consult",
    name: "Dental Advice Consult",
    categoryId: "cat_doctor",
    durationMinutes: 15,
    basePriceInr: 249,
    isStartingPrice: false,
    shortDescription:
      "Quick dental guidance for toothache, gum care, post-extraction advice, and triage.",
    fullDescription:
      "15-minute clinical consultation for acute dental pain triage, swelling guidance, oral hygiene advice, and medication review.",
    preparationNotes: "Note any drug allergies or recent dental procedure details.",
    displayOrder: 39,
  }),
  makeCatalogService({
    id: "svc_prescription_renewal",
    slug: "prescription-renewal",
    name: "Prescription Renewal",
    categoryId: "cat_doctor",
    durationMinutes: 15,
    basePriceInr: 149,
    isStartingPrice: false,
    shortDescription:
      "Clinical review and renewal of ongoing maintenance prescriptions.",
    fullDescription:
      "15-minute physician review of stable maintenance therapies and vitals to issue an updated valid digital prescription aligned with Telemedicine Guidelines.",
    preparationNotes: "Upload or share your previous valid prescription and recent vitals.",
    displayOrder: 40,
  }),

  // 8. Diagnostics & Blood Tests (41 - 51)
  makeCatalogService({
    id: "svc_ecg_12lead",
    slug: "ecg-at-home-12-lead",
    name: "ECG at Home (12-Lead)",
    categoryId: "cat_diagnostics",
    durationMinutes: 30,
    basePriceInr: 399,
    isFeatured: true,
    shortDescription:
      "Portable 12-lead electrocardiogram recording performed safely at your residence.",
    fullDescription:
      "Trained technician or nurse performs a resting 12-lead ECG at home using calibrated portable equipment and shares the digital tracing for physician review.",
    preparationNotes: "Avoid applying chest lotions or oils before the visit; wear loose clothing.",
    displayOrder: 41,
  }),
  makeCatalogService({
    id: "svc_cbc",
    slug: "complete-blood-count-cbc",
    name: "Complete Blood Count (CBC)",
    categoryId: "cat_diagnostics",
    durationMinutes: 20,
    basePriceInr: 349,
    shortDescription:
      "Doorstep blood sample collection for haemoglobin, WBC, RBC, and platelet counts.",
    fullDescription:
      "Hygienic home phlebotomy using single-use vacutainers for Complete Blood Count (CBC) analysis with digital lab report delivery.",
    preparationNotes: "No fasting required; stay well hydrated before sample collection.",
    displayOrder: 42,
  }),
  makeCatalogService({
    id: "svc_blood_glucose",
    slug: "blood-glucose-fbs-ppbs",
    name: "Blood Glucose (FBS / PPBS)",
    categoryId: "cat_diagnostics",
    durationMinutes: 15,
    basePriceInr: 249,
    shortDescription:
      "Home sample collection for Fasting (FBS) or Post-Prandial (PPBS) blood sugar.",
    fullDescription:
      "Sterile home blood glucose sample collection tailored for morning fasting (8–12 hrs) or 2-hour post-meal testing.",
    preparationNotes: "For FBS: 8–10 hours overnight fasting (water allowed). For PPBS: exactly 2 hours after meal.",
    displayOrder: 43,
  }),
  makeCatalogService({
    id: "svc_hba1c",
    slug: "hba1c-glycated-haemoglobin",
    name: "HbA1c (Glycated Haemoglobin)",
    categoryId: "cat_diagnostics",
    durationMinutes: 15,
    basePriceInr: 399,
    shortDescription:
      "Home blood draw to measure 3-month average blood sugar control (HbA1c).",
    fullDescription:
      "Doorstep sterile EDTA blood sample collection for HbA1c testing to assess long-term diabetes management without fasting.",
    preparationNotes: "No fasting required; can be collected any time of day.",
    displayOrder: 44,
  }),
  makeCatalogService({
    id: "svc_lipid_profile",
    slug: "lipid-profile",
    name: "Lipid Profile",
    categoryId: "cat_diagnostics",
    durationMinutes: 15,
    basePriceInr: 449,
    shortDescription:
      "Doorstep cholesterol, HDL, LDL, and triglyceride panel sample collection.",
    fullDescription:
      "Home phlebotomy for complete lipid panel screening to evaluate cardiovascular risk and cholesterol therapy response.",
    preparationNotes: "10–12 hours overnight fasting (plain water allowed) recommended.",
    displayOrder: 45,
  }),
  makeCatalogService({
    id: "svc_tsh",
    slug: "tsh-thyroid-stimulating-hormone",
    name: "TSH (Thyroid Stimulating Hormone)",
    categoryId: "cat_diagnostics",
    durationMinutes: 15,
    basePriceInr: 349,
    shortDescription:
      "Home blood sample collection for TSH thyroid function screening.",
    fullDescription:
      "Convenient doorstep blood collection for TSH testing to monitor hypothyroidism, hyperthyroidism, or levothyroxine dosing.",
    preparationNotes: "Morning sample preferred prior to taking daily thyroid tablet if advised by doctor.",
    displayOrder: 46,
  }),
  makeCatalogService({
    id: "svc_serum_b12",
    slug: "vitamin-b12-serum",
    name: "Vitamin B12 (Serum)",
    categoryId: "cat_diagnostics",
    durationMinutes: 15,
    basePriceInr: 399,
    shortDescription:
      "Doorstep serum Vitamin B12 blood test collection.",
    fullDescription:
      "Sterile home blood collection to evaluate Vitamin B12 levels for fatigue, neuropathy, or nutritional deficiency checks.",
    preparationNotes: "Fasting preferred but not strictly mandatory; inform nurse of B12 supplements.",
    displayOrder: 47,
  }),
  makeCatalogService({
    id: "svc_vitamin_d",
    slug: "vitamin-d-25-oh",
    name: "Vitamin D (25-OH)",
    categoryId: "cat_diagnostics",
    durationMinutes: 15,
    basePriceInr: 549,
    shortDescription:
      "Home blood sample collection for 25-hydroxy Vitamin D levels.",
    fullDescription:
      "Doorstep phlebotomy for 25-OH Vitamin D testing to check bone, muscle, and immune health status.",
    preparationNotes: "No special fasting required.",
    displayOrder: 48,
  }),
  makeCatalogService({
    id: "svc_creatinine_egfr",
    slug: "creatinine-egfr-kidney-function",
    name: "Creatinine & eGFR (Kidney Function)",
    categoryId: "cat_diagnostics",
    durationMinutes: 15,
    basePriceInr: 349,
    shortDescription:
      "Home blood test collection for serum creatinine and calculated eGFR.",
    fullDescription:
      "Sterile doorstep sample collection for kidney filtration function assessment (Serum Creatinine & eGFR).",
    preparationNotes: "Stay normally hydrated; avoid heavy protein meals immediately before draw.",
    displayOrder: 49,
  }),
  makeCatalogService({
    id: "svc_lft",
    slug: "liver-function-tests-lft",
    name: "Liver Function Tests (LFT)",
    categoryId: "cat_diagnostics",
    durationMinutes: 15,
    basePriceInr: 549,
    shortDescription:
      "Doorstep blood sample collection for bilirubin, SGOT, SGPT, ALP, and albumin.",
    fullDescription:
      "Comprehensive Liver Function Test (LFT) blood draw performed safely at home with sterile single-use collection supplies.",
    preparationNotes: "8–10 hours fasting recommended if combined with morning wellness checks.",
    displayOrder: 50,
  }),
  makeCatalogService({
    id: "svc_urine_routine",
    slug: "urine-routine-microscopy",
    name: "Urine Routine & Microscopy",
    categoryId: "cat_diagnostics",
    durationMinutes: 15,
    basePriceInr: 229,
    shortDescription:
      "Sterile container drop-off and pickup for Urine Routine & Microscopy analysis.",
    fullDescription:
      "Doorstep collection of mid-stream urine sample in a sterile leak-proof container for physical, chemical, and microscopic examination.",
    preparationNotes: "Collect clean-catch mid-stream first morning sample when possible.",
    displayOrder: 51,
  }),

  // Additional service displayed separately
  makeCatalogService({
    id: "svc_at_home_consultation",
    slug: "at-home-consultation",
    name: "At Home Consultation",
    categoryId: "cat_doctor",
    durationMinutes: 35,
    basePriceInr: 499,
    isStartingPrice: false,
    shortDescription:
      "Dedicated at-home clinical consultation and vital-sign assessment.",
    fullDescription:
      "Nurse-assisted or clinician-led at-home consultation covering baseline vitals capture (BP, SpO2, temperature, pulse), symptom review, and structured follow-up notes.",
    preparationNotes: "Keep past medical records and ongoing prescriptions ready.",
    displayOrder: 52,
  }),

  // Specialty Platform Modules (Physiotherapy, Ayurveda, Vaidya 24 Elder Care & Emergency)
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
    isFeatured: false,
    displayOrder: 53,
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
    displayOrder: 54,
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
    displayOrder: 55,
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
    displayOrder: 56,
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
