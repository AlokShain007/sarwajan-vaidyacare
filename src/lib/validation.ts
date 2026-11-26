import { z } from "zod";

export const registerSchema = z.object({
  name: z.string().trim().min(2, "Full name is required").max(80),
  email: z.string().trim().email("Valid email address is required").toLowerCase(),
  phone: z
    .string()
    .trim()
    .regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit Indian mobile number"),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .max(100),
  city: z.string().trim().min(2).max(60).optional(),
  address: z.string().trim().max(250).optional(),
  pincode: z
    .string()
    .trim()
    .regex(/^\d{6}$/, "Enter a valid 6-digit pincode")
    .optional()
    .or(z.literal("")),
});

export const loginSchema = z.object({
  email: z.string().trim().email().toLowerCase(),
  password: z.string().min(1, "Password is required"),
});

export const createBookingSchema = z.object({
  serviceId: z.string().trim().optional().nullable(),
  packageId: z.string().trim().optional().nullable(),
  patientName: z.string().trim().min(2, "Patient name is required").max(80),
  patientAge: z.coerce.number().int().min(0).max(120).optional().nullable(),
  patientGender: z.enum(["Female", "Male", "Other", "Prefer not to say"]).optional().nullable(),
  contactPhone: z
    .string()
    .trim()
    .regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit Indian mobile number"),
  contactEmail: z.string().trim().email().optional().or(z.literal("")),
  serviceLocationType: z.enum(["HOME_VISIT", "TELE_CONSULT", "EMERGENCY_COORDINATION"]),
  addressLine: z.string().trim().max(250).optional().nullable(),
  landmark: z.string().trim().max(120).optional().nullable(),
  city: z.string().trim().min(2).max(60).default("Patna"),
  pincode: z
    .string()
    .trim()
    .regex(/^\d{6}$/, "Enter a valid 6-digit pincode")
    .optional()
    .or(z.literal("")),
  appointmentDate: z.string().trim().min(8, "Appointment date is required"),
  appointmentTime: z.string().trim().min(3, "Appointment time slot is required"),
  notes: z.string().trim().max(600).optional().nullable(),
  prescriptionFileName: z.string().trim().max(180).optional().nullable(),
  discountCode: z.string().trim().max(40).optional().nullable(),
  paymentMethod: z.enum(["RAZORPAY", "UPI_ON_VISIT", "CASH_ON_VISIT", "PENDING"]).default("PENDING"),
  consentAccepted: z.literal(true, {
    errorMap: () => ({ message: "Patient data consent under DPDP Act 2023 is required." }),
  }),
});

export const bookingActionSchema = z.object({
  action: z.enum(["REQUEST_CANCEL", "REQUEST_RESCHEDULE", "ADMIN_UPDATE"]),
  cancellationReason: z.string().trim().max(300).optional(),
  rescheduleRequestedDate: z.string().trim().max(30).optional(),
  rescheduleRequestedTime: z.string().trim().max(30).optional(),
  bookingStatus: z
    .enum([
      "PENDING_REVIEW",
      "CONFIRMED",
      "ASSIGNED",
      "EN_ROUTE",
      "COMPLETED",
      "RESCHEDULE_REQUESTED",
      "CANCELLATION_REQUESTED",
      "CANCELLED",
    ])
    .optional(),
  paymentStatus: z
    .enum(["UNPAID", "PAY_ON_VISIT", "GATEWAY_DISABLED", "PAID", "REFUND_PENDING", "REFUNDED"])
    .optional(),
  adminNotes: z.string().trim().max(500).optional(),
});

export const adminServiceSchema = z.object({
  id: z.string().optional(),
  name: z.string().trim().min(2).max(120),
  slug: z.string().trim().min(2).max(120).optional(),
  categoryId: z.string().trim().min(1),
  shortDescription: z.string().trim().min(10).max(260),
  fullDescription: z.string().trim().min(10).max(2000),
  preparationNotes: z.string().trim().max(600).optional().nullable(),
  durationMinutes: z.coerce.number().int().min(10).max(480).default(30),
  basePriceInr: z.union([z.coerce.number().int().min(0).max(200000), z.null()]).optional(),
  pricingLabel: z.string().trim().min(2).max(80).default("Verified Rate"),
  pricingSource: z.string().trim().max(120).default("Sarwajan VaidyaCare Admin"),
  verificationStatus: z
    .enum(["VERIFIED", "DRAFT_PENDING_VERIFICATION", "REQUIRES_LICENSING_CHECK"])
    .default("DRAFT_PENDING_VERIFICATION"),
  requiresPrescription: z.boolean().default(false),
  isPublished: z.boolean().default(true),
  isFeatured: z.boolean().default(false),
});

export const adminPackageSchema = z.object({
  id: z.string().optional(),
  name: z.string().trim().min(2).max(120),
  tagline: z.string().trim().min(4).max(180),
  description: z.string().trim().min(10).max(1000),
  moduleType: z.enum([
    "HOME_HEALTHCARE",
    "DOCTOR_CONSULTATION",
    "AYURVEDIC_WELLNESS",
    "ELDERLY_CARE",
    "EMERGENCY_ASSISTANCE",
  ]),
  sessionsCount: z.coerce.number().int().min(1).max(100),
  validityDays: z.coerce.number().int().min(1).max(365),
  priceInr: z.union([z.coerce.number().int().min(0).max(500000), z.null()]).optional(),
  discountPercent: z.coerce.number().int().min(0).max(80).default(0),
  verificationStatus: z
    .enum(["VERIFIED", "DRAFT_PENDING_VERIFICATION", "REQUIRES_LICENSING_CHECK"])
    .default("DRAFT_PENDING_VERIFICATION"),
  isSubscription: z.boolean().default(false),
  billingCycle: z.string().trim().max(40).optional().nullable(),
  isVaidya24Branded: z.boolean().default(false),
  isPublished: z.boolean().default(true),
});

export const adminDiscountSchema = z.object({
  code: z
    .string()
    .trim()
    .min(3)
    .max(24)
    .transform((v) => v.toUpperCase()),
  description: z.string().trim().min(4).max(180),
  discountType: z.enum(["PERCENT", "FLAT"]),
  value: z.coerce.number().int().min(1).max(10000),
  minOrderInr: z.coerce.number().int().min(0).max(100000).default(0),
  maxDiscountInr: z.union([z.coerce.number().int().min(1), z.null()]).optional(),
  isActive: z.boolean().default(true),
});

export const contentBlockSchema = z.object({
  key: z.string().trim().min(2).max(80),
  title: z.string().trim().min(2).max(120),
  content: z.string().trim().min(2).max(3000),
});

