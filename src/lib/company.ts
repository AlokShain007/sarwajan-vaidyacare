export const COMPANY_INFO = {
  legalName: "SARWAJAN VAIDYACARE HEALTH PRIVATE LIMITED",
  shortBrand: "Sarwajan VaidyaCare",
  subBrand: "वैद्य 24",
  subBrandTagline: "24×7 Emergency Response & Elder Care",
  cin: "U86900BR2026PTC089367",
  incorporationDate: "6 November 2026",
  registeredOffice:
    "Road No. 5B, S K Vihar Colony, Beur, Patna, Phulwari, Bihar – 800002, India",
  city: "Patna",
  state: "Bihar",
  jurisdiction: "Patna, Bihar, India",
  directors: ["Alok Kumar", "Abhijeet Pandey"],
  supportEmail: process.env.NEXT_PUBLIC_SUPPORT_EMAIL || "vaidyacare.online@gmail.com",
  supportPhone: process.env.NEXT_PUBLIC_SUPPORT_PHONE || "+91 9708786223",
  supportPhoneTel: "+919708786223",
  supportWhatsapp: process.env.NEXT_PUBLIC_SUPPORT_WHATSAPP || "919708786223",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://sarwajanvaidyacare.in",
  emergencyHelplines: {
    nationalEmergency: "112",
    ambulance: "108",
  },
} as const;

export const VERIFICATION_LABELS = {
  VERIFIED: {
    label: "Verified",
    tone: "bg-emerald-50 text-emerald-800 border-emerald-200",
  },
  DRAFT_PENDING_VERIFICATION: {
    label: "Draft – Pending Verification",
    tone: "bg-amber-50 text-amber-800 border-amber-200",
  },
  REQUIRES_LICENSING_CHECK: {
    label: "Pending Licensing & Clinical Check",
    tone: "bg-slate-100 text-slate-700 border-slate-300",
  },
} as const;

