import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import bcrypt from "bcryptjs";
import { isPostgresConfigured, prisma } from "./prisma";
import {
  CareModuleType,
  SEED_CATEGORIES,
  SEED_CONTENT_BLOCKS,
  SEED_DISCOUNTS,
  SEED_PACKAGES,
  SEED_SERVICES,
  SeedCategory,
  SeedContentBlock,
  SeedDiscount,
  SeedPackage,
  SeedService,
  VerificationStatus,
} from "./seed-data";
import type { SessionRole } from "./auth";

export interface StoredUser {
  id: string;
  name: string;
  email: string;
  phone: string;
  passwordHash: string;
  role: SessionRole;
  city: string;
  address: string | null;
  pincode: string | null;
  createdAt: string;
}

export interface StoredBooking {
  id: string;
  bookingCode: string;
  userId: string | null;
  serviceId: string | null;
  packageId: string | null;
  serviceNameSnapshot: string;
  categoryNameSnapshot: string;
  patientName: string;
  patientAge: number | null;
  patientGender: string | null;
  contactPhone: string;
  contactEmail: string | null;
  serviceLocationType: "HOME_VISIT" | "TELE_CONSULT" | "EMERGENCY_COORDINATION";
  addressLine: string | null;
  landmark: string | null;
  city: string;
  pincode: string | null;
  appointmentDate: string;
  appointmentTime: string;
  notes: string | null;
  prescriptionFileName: string | null;
  consentAccepted: boolean;
  quotedAmountInr: number | null;
  discountCode: string | null;
  discountAmountInr: number;
  finalAmountInr: number | null;
  bookingStatus:
    | "PENDING_REVIEW"
    | "CONFIRMED"
    | "ASSIGNED"
    | "EN_ROUTE"
    | "COMPLETED"
    | "RESCHEDULE_REQUESTED"
    | "CANCELLATION_REQUESTED"
    | "CANCELLED";
  paymentStatus:
    | "UNPAID"
    | "PAY_ON_VISIT"
    | "GATEWAY_DISABLED"
    | "PAID"
    | "REFUND_PENDING"
    | "REFUNDED";
  paymentMethod: "RAZORPAY" | "UPI_ON_VISIT" | "CASH_ON_VISIT" | "PENDING";
  razorpayOrderId: string | null;
  razorpayPaymentId: string | null;
  cancellationReason: string | null;
  rescheduleRequestedDate: string | null;
  rescheduleRequestedTime: string | null;
  adminNotes: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface StoredNotification {
  id: string;
  bookingId: string | null;
  userId: string | null;
  channel: string;
  recipient: string;
  title: string;
  message: string;
  isRead: boolean;
  createdAt: string;
}

interface LocalDbShape {
  users: StoredUser[];
  categories: SeedCategory[];
  services: SeedService[];
  packages: SeedPackage[];
  discounts: SeedDiscount[];
  bookings: StoredBooking[];
  notifications: StoredNotification[];
  contentBlocks: SeedContentBlock[];
}

const LOCAL_DB_PATH = path.join(process.cwd(), "data", "local-dev-db.json");

function createInitialLocalDb(): LocalDbShape {
  const adminEmail = (process.env.ADMIN_EMAIL || "admin@sarwajanvaidyacare.in").toLowerCase();
  const adminPass = process.env.ADMIN_PASSWORD || "SarwajanAdmin#2026";
  const adminHash = bcrypt.hashSync(adminPass, 10);

  return {
    users: [
      {
        id: "usr_admin_1",
        name: "Sarwajan VaidyaCare Admin",
        email: adminEmail,
        phone: "9000000001",
        passwordHash: adminHash,
        role: "ADMIN",
        city: "Patna",
        address: "Road No. 5B, S K Vihar Colony, Beur, Patna, Phulwari, Bihar",
        pincode: "800002",
        createdAt: new Date().toISOString(),
      },
    ],
    categories: structuredClone(SEED_CATEGORIES),
    services: structuredClone(SEED_SERVICES),
    packages: structuredClone(SEED_PACKAGES),
    discounts: structuredClone(SEED_DISCOUNTS),
    bookings: [],
    notifications: [],
    contentBlocks: structuredClone(SEED_CONTENT_BLOCKS),
  };
}

function readLocalDb(): LocalDbShape {
  if (!fs.existsSync(LOCAL_DB_PATH)) {
    fs.mkdirSync(path.dirname(LOCAL_DB_PATH), { recursive: true });
    const initial = createInitialLocalDb();
    fs.writeFileSync(LOCAL_DB_PATH, JSON.stringify(initial, null, 2), "utf8");
    return initial;
  }
  const raw = fs.readFileSync(LOCAL_DB_PATH, "utf8");
  return JSON.parse(raw) as LocalDbShape;
}

function writeLocalDb(db: LocalDbShape): void {
  fs.mkdirSync(path.dirname(LOCAL_DB_PATH), { recursive: true });
  const tmpPath = `${LOCAL_DB_PATH}.tmp`;
  fs.writeFileSync(tmpPath, JSON.stringify(db, null, 2), "utf8");
  fs.renameSync(tmpPath, LOCAL_DB_PATH);
}

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function generateBookingCode(): string {
  const now = new Date();
  const ymd = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, "0")}${String(
    now.getDate()
  ).padStart(2, "0")}`;
  const rand = crypto.randomBytes(2).toString("hex").toUpperCase();
  return `SVC-${ymd}-${rand}`;
}

export async function listCategories(): Promise<SeedCategory[]> {
  if (isPostgresConfigured()) {
    const rows = await prisma.serviceCategory.findMany({
      where: { isActive: true },
      orderBy: { displayOrder: "asc" },
    });
    return rows.map((r) => ({
      ...r,
      moduleType: r.moduleType as CareModuleType,
    }));
  }
  return readLocalDb()
    .categories.filter((c) => c.isActive)
    .sort((a, b) => a.displayOrder - b.displayOrder);
}

export async function listServices(options?: {
  moduleType?: CareModuleType;
  categorySlug?: string;
  includeUnpublished?: boolean;
  query?: string;
}): Promise<(SeedService & { category: SeedCategory })[]> {
  const categories = await listCategories();
  const catMap = new Map(categories.map((c) => [c.id, c]));

  let services: SeedService[];
  if (isPostgresConfigured()) {
    const rows = await prisma.service.findMany({
      where: options?.includeUnpublished ? undefined : { isPublished: true },
      orderBy: { displayOrder: "asc" },
    });
    services = rows.map((r) => ({
      ...r,
      preparationNotes: r.preparationNotes || "",
      verificationStatus: r.verificationStatus as VerificationStatus,
    }));
  } else {
    services = readLocalDb()
      .services.filter((s) => (options?.includeUnpublished ? true : s.isPublished))
      .sort((a, b) => a.displayOrder - b.displayOrder);
  }

  let joined = services
    .map((s) => {
      const category = catMap.get(s.categoryId) || categories[0];
      return { ...s, category };
    })
    .filter((s) => Boolean(s.category));

  if (options?.moduleType) {
    joined = joined.filter((s) => s.category.moduleType === options.moduleType);
  }
  if (options?.categorySlug) {
    joined = joined.filter((s) => s.category.slug === options.categorySlug);
  }
  if (options?.query) {
    const q = options.query.toLowerCase();
    joined = joined.filter(
      (s) =>
        s.name.toLowerCase().includes(q) ||
        s.shortDescription.toLowerCase().includes(q) ||
        s.category.name.toLowerCase().includes(q)
    );
  }
  return joined;
}

export async function getServiceBySlug(
  slug: string
): Promise<(SeedService & { category: SeedCategory }) | null> {
  const all = await listServices({ includeUnpublished: true });
  return all.find((s) => s.slug === slug) || null;
}

export async function listPackages(includeUnpublished = false): Promise<SeedPackage[]> {
  if (isPostgresConfigured()) {
    const rows = await prisma.carePackage.findMany({
      where: includeUnpublished ? undefined : { isPublished: true },
      orderBy: { createdAt: "asc" },
    });
    return rows.map((r) => ({
      ...r,
      moduleType: r.moduleType as CareModuleType,
      verificationStatus: r.verificationStatus as VerificationStatus,
    }));
  }
  return readLocalDb().packages.filter((p) => (includeUnpublished ? true : p.isPublished));
}

export async function listDiscounts(activeOnly = false): Promise<SeedDiscount[]> {
  if (isPostgresConfigured()) {
    const rows = await prisma.discountCode.findMany({
      where: activeOnly ? { isActive: true } : undefined,
      orderBy: { createdAt: "desc" },
    });
    return rows.map((r) => ({
      ...r,
      discountType: r.discountType as "PERCENT" | "FLAT",
    }));
  }
  return readLocalDb().discounts.filter((d) => (activeOnly ? d.isActive : true));
}

export async function computeDiscount(
  code: string | null | undefined,
  subtotalInr: number | null
): Promise<{
  appliedCode: string | null;
  discountAmountInr: number;
  message: string | null;
}> {
  if (!code || !code.trim()) {
    return { appliedCode: null, discountAmountInr: 0, message: null };
  }
  const normalized = code.trim().toUpperCase();
  const discounts = await listDiscounts(true);
  const found = discounts.find((d) => d.code === normalized);
  if (!found) {
    return { appliedCode: null, discountAmountInr: 0, message: "Discount code is invalid or inactive." };
  }
  if (subtotalInr === null) {
    return {
      appliedCode: found.code,
      discountAmountInr: 0,
      message: `${found.code} noted — final amount will be calculated once rate is verified.`,
    };
  }
  if (subtotalInr < found.minOrderInr) {
    return {
      appliedCode: null,
      discountAmountInr: 0,
      message: `Minimum order of ₹${found.minOrderInr} required for ${found.code}.`,
    };
  }
  let discount =
    found.discountType === "PERCENT"
      ? Math.round((subtotalInr * found.value) / 100)
      : found.value;
  if (found.maxDiscountInr && discount > found.maxDiscountInr) {
    discount = found.maxDiscountInr;
  }
  discount = Math.min(discount, subtotalInr);
  return {
    appliedCode: found.code,
    discountAmountInr: discount,
    message: `${found.code} applied (-₹${discount})`,
  };
}

export async function listContentBlocks(): Promise<SeedContentBlock[]> {
  if (isPostgresConfigured()) {
    const rows = await prisma.siteContentBlock.findMany({ orderBy: { key: "asc" } });
    return rows.map((r) => ({ key: r.key, title: r.title, content: r.content }));
  }
  return readLocalDb().contentBlocks;
}

export async function upsertContentBlock(block: SeedContentBlock): Promise<SeedContentBlock> {
  if (isPostgresConfigured()) {
    const r = await prisma.siteContentBlock.upsert({
      where: { key: block.key },
      update: { title: block.title, content: block.content },
      create: block,
    });
    return { key: r.key, title: r.title, content: r.content };
  }
  const db = readLocalDb();
  const idx = db.contentBlocks.findIndex((b) => b.key === block.key);
  if (idx >= 0) db.contentBlocks[idx] = block;
  else db.contentBlocks.push(block);
  writeLocalDb(db);
  return block;
}

export async function findUserByEmail(email: string): Promise<StoredUser | null> {
  const norm = email.trim().toLowerCase();
  if (isPostgresConfigured()) {
    const u = await prisma.user.findUnique({ where: { email: norm } });
    if (!u) return null;
    return { ...u, role: u.role as SessionRole, createdAt: u.createdAt.toISOString() };
  }
  return readLocalDb().users.find((u) => u.email === norm) || null;
}

export async function findUserByPhone(phone: string): Promise<StoredUser | null> {
  if (isPostgresConfigured()) {
    const u = await prisma.user.findUnique({ where: { phone } });
    if (!u) return null;
    return { ...u, role: u.role as SessionRole, createdAt: u.createdAt.toISOString() };
  }
  return readLocalDb().users.find((u) => u.phone === phone) || null;
}

export async function findUserById(id: string): Promise<StoredUser | null> {
  if (isPostgresConfigured()) {
    const u = await prisma.user.findUnique({ where: { id } });
    if (!u) return null;
    return { ...u, role: u.role as SessionRole, createdAt: u.createdAt.toISOString() };
  }
  return readLocalDb().users.find((u) => u.id === id) || null;
}

export async function createCustomerUser(input: {
  name: string;
  email: string;
  phone: string;
  passwordHash: string;
  city?: string;
  address?: string;
  pincode?: string;
}): Promise<StoredUser> {
  if (isPostgresConfigured()) {
    const u = await prisma.user.create({
      data: {
        name: input.name,
        email: input.email.toLowerCase(),
        phone: input.phone,
        passwordHash: input.passwordHash,
        role: "CUSTOMER",
        city: input.city || "Patna",
        address: input.address || null,
        pincode: input.pincode || null,
      },
    });
    return { ...u, role: u.role as SessionRole, createdAt: u.createdAt.toISOString() };
  }
  const db = readLocalDb();
  const user: StoredUser = {
    id: `usr_${crypto.randomUUID().slice(0, 10)}`,
    name: input.name,
    email: input.email.toLowerCase(),
    phone: input.phone,
    passwordHash: input.passwordHash,
    role: "CUSTOMER",
    city: input.city || "Patna",
    address: input.address || null,
    pincode: input.pincode || null,
    createdAt: new Date().toISOString(),
  };
  db.users.push(user);
  writeLocalDb(db);
  return user;
}

export async function listUsersForAdmin(): Promise<Omit<StoredUser, "passwordHash">[]> {
  if (isPostgresConfigured()) {
    const rows = await prisma.user.findMany({ orderBy: { createdAt: "desc" } });
    return rows.map(({ passwordHash: _pw, ...rest }) => ({
      ...rest,
      role: rest.role as SessionRole,
      createdAt: rest.createdAt.toISOString(),
    }));
  }
  return readLocalDb().users.map(({ passwordHash: _pw, ...rest }) => rest);
}

export async function createBookingRecord(input: {
  userId: string | null;
  serviceId?: string | null;
  packageId?: string | null;
  patientName: string;
  patientAge?: number | null;
  patientGender?: string | null;
  contactPhone: string;
  contactEmail?: string | null;
  serviceLocationType: "HOME_VISIT" | "TELE_CONSULT" | "EMERGENCY_COORDINATION";
  addressLine?: string | null;
  landmark?: string | null;
  city: string;
  pincode?: string | null;
  appointmentDate: string;
  appointmentTime: string;
  notes?: string | null;
  prescriptionFileName?: string | null;
  discountCode?: string | null;
  paymentMethod: "RAZORPAY" | "UPI_ON_VISIT" | "CASH_ON_VISIT" | "PENDING";
  consentAccepted: boolean;
  razorpayEnabled: boolean;
}): Promise<{ booking: StoredBooking; discountNote: string | null }> {
  const services = await listServices({ includeUnpublished: true });
  const packages = await listPackages(true);

  const selectedService = input.serviceId ? services.find((s) => s.id === input.serviceId) : null;
  const selectedPackage = input.packageId ? packages.find((p) => p.id === input.packageId) : null;

  const serviceNameSnapshot =
    selectedService?.name || selectedPackage?.name || "General Care Coordination Request";
  const categoryNameSnapshot =
    selectedService?.category.name ||
    selectedPackage?.moduleType.replace(/_/g, " ") ||
    "Home Healthcare";
  const quotedAmountInr =
    selectedService?.basePriceInr ?? selectedPackage?.priceInr ?? null;

  const discountCalc = await computeDiscount(input.discountCode, quotedAmountInr);
  const finalAmountInr =
    quotedAmountInr !== null ? Math.max(0, quotedAmountInr - discountCalc.discountAmountInr) : null;

  const paymentStatus: StoredBooking["paymentStatus"] =
    input.paymentMethod === "RAZORPAY"
      ? input.razorpayEnabled
        ? "UNPAID"
        : "GATEWAY_DISABLED"
      : input.paymentMethod === "UPI_ON_VISIT" || input.paymentMethod === "CASH_ON_VISIT"
        ? "PAY_ON_VISIT"
        : "UNPAID";

  const bookingCode = generateBookingCode();
  const nowIso = new Date().toISOString();

  if (isPostgresConfigured()) {
    const created = await prisma.booking.create({
      data: {
        bookingCode,
        userId: input.userId,
        serviceId: selectedService?.id || null,
        packageId: selectedPackage?.id || null,
        serviceNameSnapshot,
        categoryNameSnapshot,
        patientName: input.patientName,
        patientAge: input.patientAge ?? null,
        patientGender: input.patientGender || null,
        contactPhone: input.contactPhone,
        contactEmail: input.contactEmail || null,
        serviceLocationType: input.serviceLocationType,
        addressLine: input.addressLine || null,
        landmark: input.landmark || null,
        city: input.city,
        pincode: input.pincode || null,
        appointmentDate: input.appointmentDate,
        appointmentTime: input.appointmentTime,
        notes: input.notes || null,
        prescriptionFileName: input.prescriptionFileName || null,
        consentAccepted: input.consentAccepted,
        quotedAmountInr,
        discountCode: discountCalc.appliedCode,
        discountAmountInr: discountCalc.discountAmountInr,
        finalAmountInr,
        bookingStatus: "PENDING_REVIEW",
        paymentStatus,
        paymentMethod: input.paymentMethod,
      },
    });
    if (discountCalc.appliedCode) {
      await prisma.discountCode.updateMany({
        where: { code: discountCalc.appliedCode },
        data: { usageCount: { increment: 1 } },
      });
    }
    await prisma.notificationLog.create({
      data: {
        bookingId: created.id,
        userId: input.userId,
        channel: "IN_APP",
        recipient: input.contactPhone,
        title: `Booking Received (${bookingCode})`,
        message: `Your request for ${serviceNameSnapshot} on ${input.appointmentDate} (${input.appointmentTime}) is logged for verification & coordinator confirmation.`,
      },
    });
    return {
      booking: {
        ...created,
        createdAt: created.createdAt.toISOString(),
        updatedAt: created.updatedAt.toISOString(),
      },
      discountNote: discountCalc.message,
    };
  }

  const db = readLocalDb();
  const booking: StoredBooking = {
    id: `bkg_${crypto.randomUUID().slice(0, 10)}`,
    bookingCode,
    userId: input.userId,
    serviceId: selectedService?.id || null,
    packageId: selectedPackage?.id || null,
    serviceNameSnapshot,
    categoryNameSnapshot,
    patientName: input.patientName,
    patientAge: input.patientAge ?? null,
    patientGender: input.patientGender || null,
    contactPhone: input.contactPhone,
    contactEmail: input.contactEmail || null,
    serviceLocationType: input.serviceLocationType,
    addressLine: input.addressLine || null,
    landmark: input.landmark || null,
    city: input.city,
    pincode: input.pincode || null,
    appointmentDate: input.appointmentDate,
    appointmentTime: input.appointmentTime,
    notes: input.notes || null,
    prescriptionFileName: input.prescriptionFileName || null,
    consentAccepted: input.consentAccepted,
    quotedAmountInr,
    discountCode: discountCalc.appliedCode,
    discountAmountInr: discountCalc.discountAmountInr,
    finalAmountInr,
    bookingStatus: "PENDING_REVIEW",
    paymentStatus,
    paymentMethod: input.paymentMethod,
    razorpayOrderId: null,
    razorpayPaymentId: null,
    cancellationReason: null,
    rescheduleRequestedDate: null,
    rescheduleRequestedTime: null,
    adminNotes: null,
    createdAt: nowIso,
    updatedAt: nowIso,
  };
  db.bookings.unshift(booking);
  if (discountCalc.appliedCode) {
    const disc = db.discounts.find((d) => d.code === discountCalc.appliedCode);
    if (disc) disc.usageCount += 1;
  }
  db.notifications.unshift({
    id: `ntf_${crypto.randomUUID().slice(0, 10)}`,
    bookingId: booking.id,
    userId: input.userId,
    channel: "IN_APP",
    recipient: input.contactPhone,
    title: `Booking Received (${bookingCode})`,
    message: `Your request for ${serviceNameSnapshot} on ${input.appointmentDate} (${input.appointmentTime}) is logged for verification & coordinator confirmation.`,
    isRead: false,
    createdAt: nowIso,
  });
  writeLocalDb(db);
  return { booking, discountNote: discountCalc.message };
}

export async function listBookingsForUser(
  userId: string,
  phone?: string
): Promise<StoredBooking[]> {
  if (isPostgresConfigured()) {
    const rows = await prisma.booking.findMany({
      where: phone ? { OR: [{ userId }, { contactPhone: phone }] } : { userId },
      orderBy: { createdAt: "desc" },
    });
    return rows.map((r) => ({
      ...r,
      createdAt: r.createdAt.toISOString(),
      updatedAt: r.updatedAt.toISOString(),
    }));
  }
  return readLocalDb().bookings.filter(
    (b) => b.userId === userId || (phone ? b.contactPhone === phone : false)
  );
}

export async function listAllBookingsForAdmin(): Promise<StoredBooking[]> {
  if (isPostgresConfigured()) {
    const rows = await prisma.booking.findMany({ orderBy: { createdAt: "desc" } });
    return rows.map((r) => ({
      ...r,
      createdAt: r.createdAt.toISOString(),
      updatedAt: r.updatedAt.toISOString(),
    }));
  }
  return readLocalDb().bookings;
}

export async function getBookingByIdOrCode(idOrCode: string): Promise<StoredBooking | null> {
  if (isPostgresConfigured()) {
    const r = await prisma.booking.findFirst({
      where: { OR: [{ id: idOrCode }, { bookingCode: idOrCode }] },
    });
    if (!r) return null;
    return { ...r, createdAt: r.createdAt.toISOString(), updatedAt: r.updatedAt.toISOString() };
  }
  return (
    readLocalDb().bookings.find((b) => b.id === idOrCode || b.bookingCode === idOrCode) || null
  );
}

export async function updateBookingAction(
  id: string,
  patch: Partial<StoredBooking>,
  notification?: { title: string; message: string }
): Promise<StoredBooking | null> {
  if (isPostgresConfigured()) {
    const updated = await prisma.booking.update({
      where: { id },
      data: {
        bookingStatus: patch.bookingStatus,
        paymentStatus: patch.paymentStatus,
        cancellationReason: patch.cancellationReason,
        rescheduleRequestedDate: patch.rescheduleRequestedDate,
        rescheduleRequestedTime: patch.rescheduleRequestedTime,
        appointmentDate: patch.appointmentDate,
        appointmentTime: patch.appointmentTime,
        adminNotes: patch.adminNotes,
      },
    });
    if (notification) {
      await prisma.notificationLog.create({
        data: {
          bookingId: updated.id,
          userId: updated.userId,
          channel: "IN_APP",
          recipient: updated.contactPhone,
          title: notification.title,
          message: notification.message,
        },
      });
    }
    return {
      ...updated,
      createdAt: updated.createdAt.toISOString(),
      updatedAt: updated.updatedAt.toISOString(),
    };
  }

  const db = readLocalDb();
  const idx = db.bookings.findIndex((b) => b.id === id);
  if (idx < 0) return null;
  db.bookings[idx] = {
    ...db.bookings[idx],
    ...patch,
    updatedAt: new Date().toISOString(),
  };
  if (notification) {
    db.notifications.unshift({
      id: `ntf_${crypto.randomUUID().slice(0, 10)}`,
      bookingId: db.bookings[idx].id,
      userId: db.bookings[idx].userId,
      channel: "IN_APP",
      recipient: db.bookings[idx].contactPhone,
      title: notification.title,
      message: notification.message,
      isRead: false,
      createdAt: new Date().toISOString(),
    });
  }
  writeLocalDb(db);
  return db.bookings[idx];
}

export async function listNotificationsForUser(userId: string): Promise<StoredNotification[]> {
  if (isPostgresConfigured()) {
    const rows = await prisma.notificationLog.findMany({
      where: { userId },
      orderBy: { createdAt: "desc" },
      take: 30,
    });
    return rows.map((r) => ({ ...r, createdAt: r.createdAt.toISOString() }));
  }
  return readLocalDb()
    .notifications.filter((n) => n.userId === userId)
    .slice(0, 30);
}

export async function upsertServiceRecord(input: {
  id?: string;
  name: string;
  slug?: string;
  categoryId: string;
  shortDescription: string;
  fullDescription: string;
  preparationNotes?: string | null;
  durationMinutes: number;
  basePriceInr?: number | null;
  pricingLabel: string;
  pricingSource: string;
  verificationStatus: VerificationStatus;
  requiresPrescription: boolean;
  isPublished: boolean;
  isFeatured: boolean;
}): Promise<SeedService> {
  const computedSlug = input.slug ? slugify(input.slug) : slugify(input.name);
  const nowDate = new Date().toISOString().slice(0, 10);

  if (isPostgresConfigured()) {
    if (input.id) {
      const updated = await prisma.service.update({
        where: { id: input.id },
        data: {
          name: input.name,
          slug: computedSlug,
          categoryId: input.categoryId,
          shortDescription: input.shortDescription,
          fullDescription: input.fullDescription,
          preparationNotes: input.preparationNotes || "",
          durationMinutes: input.durationMinutes,
          basePriceInr: input.basePriceInr ?? null,
          pricingLabel: input.pricingLabel,
          pricingSource: input.pricingSource,
          sourceCapturedAt: nowDate,
          verificationStatus: input.verificationStatus,
          requiresPrescription: input.requiresPrescription,
          isPublished: input.isPublished,
          isFeatured: input.isFeatured,
        },
      });
      return {
        ...updated,
        preparationNotes: updated.preparationNotes || "",
        verificationStatus: updated.verificationStatus as VerificationStatus,
      };
    }
    const created = await prisma.service.create({
      data: {
        name: input.name,
        slug: computedSlug,
        categoryId: input.categoryId,
        shortDescription: input.shortDescription,
        fullDescription: input.fullDescription,
        preparationNotes: input.preparationNotes || "",
        durationMinutes: input.durationMinutes,
        basePriceInr: input.basePriceInr ?? null,
        pricingLabel: input.pricingLabel,
        pricingSource: input.pricingSource,
        sourceCapturedAt: nowDate,
        verificationStatus: input.verificationStatus,
        requiresPrescription: input.requiresPrescription,
        isPublished: input.isPublished,
        isFeatured: input.isFeatured,
      },
    });
    return {
      ...created,
      preparationNotes: created.preparationNotes || "",
      verificationStatus: created.verificationStatus as VerificationStatus,
    };
  }

  const db = readLocalDb();
  if (input.id) {
    const idx = db.services.findIndex((s) => s.id === input.id);
    if (idx >= 0) {
      db.services[idx] = {
        ...db.services[idx],
        ...input,
        slug: computedSlug,
        preparationNotes: input.preparationNotes || "",
        basePriceInr: input.basePriceInr ?? null,
        sourceCapturedAt: nowDate,
      };
      writeLocalDb(db);
      return db.services[idx];
    }
  }
  const created: SeedService = {
    id: `svc_${crypto.randomUUID().slice(0, 8)}`,
    slug: computedSlug,
    name: input.name,
    categoryId: input.categoryId,
    shortDescription: input.shortDescription,
    fullDescription: input.fullDescription,
    preparationNotes: input.preparationNotes || "",
    durationMinutes: input.durationMinutes,
    basePriceInr: input.basePriceInr ?? null,
    pricingLabel: input.pricingLabel,
    pricingSource: input.pricingSource,
    sourceCapturedAt: nowDate,
    verificationStatus: input.verificationStatus,
    requiresPrescription: input.requiresPrescription,
    isPublished: input.isPublished,
    isFeatured: input.isFeatured,
    displayOrder: db.services.length + 1,
  };
  db.services.push(created);
  writeLocalDb(db);
  return created;
}

export async function upsertPackageRecord(input: {
  id?: string;
  name: string;
  tagline: string;
  description: string;
  moduleType: CareModuleType;
  sessionsCount: number;
  validityDays: number;
  priceInr?: number | null;
  discountPercent: number;
  verificationStatus: VerificationStatus;
  isSubscription: boolean;
  billingCycle?: string | null;
  isVaidya24Branded: boolean;
  isPublished: boolean;
}): Promise<SeedPackage> {
  const slug = slugify(input.name);
  if (isPostgresConfigured()) {
    if (input.id) {
      const updated = await prisma.carePackage.update({
        where: { id: input.id },
        data: { ...input, slug, priceInr: input.priceInr ?? null },
      });
      return {
        ...updated,
        moduleType: updated.moduleType as CareModuleType,
        verificationStatus: updated.verificationStatus as VerificationStatus,
      };
    }
    const created = await prisma.carePackage.create({
      data: { ...input, slug, priceInr: input.priceInr ?? null },
    });
    return {
      ...created,
      moduleType: created.moduleType as CareModuleType,
      verificationStatus: created.verificationStatus as VerificationStatus,
    };
  }
  const db = readLocalDb();
  if (input.id) {
    const idx = db.packages.findIndex((p) => p.id === input.id);
    if (idx >= 0) {
      db.packages[idx] = {
        ...db.packages[idx],
        ...input,
        slug,
        priceInr: input.priceInr ?? null,
        billingCycle: input.billingCycle || null,
      };
      writeLocalDb(db);
      return db.packages[idx];
    }
  }
  const created: SeedPackage = {
    id: `pkg_${crypto.randomUUID().slice(0, 8)}`,
    slug,
    name: input.name,
    tagline: input.tagline,
    description: input.description,
    moduleType: input.moduleType,
    sessionsCount: input.sessionsCount,
    validityDays: input.validityDays,
    priceInr: input.priceInr ?? null,
    discountPercent: input.discountPercent,
    verificationStatus: input.verificationStatus,
    isSubscription: input.isSubscription,
    billingCycle: input.billingCycle || null,
    isVaidya24Branded: input.isVaidya24Branded,
    isPublished: input.isPublished,
  };
  db.packages.push(created);
  writeLocalDb(db);
  return created;
}

export async function upsertDiscountRecord(input: {
  code: string;
  description: string;
  discountType: "PERCENT" | "FLAT";
  value: number;
  minOrderInr: number;
  maxDiscountInr?: number | null;
  isActive: boolean;
}): Promise<SeedDiscount> {
  if (isPostgresConfigured()) {
    const r = await prisma.discountCode.upsert({
      where: { code: input.code },
      update: { ...input, maxDiscountInr: input.maxDiscountInr ?? null },
      create: { ...input, maxDiscountInr: input.maxDiscountInr ?? null },
    });
    return { ...r, discountType: r.discountType as "PERCENT" | "FLAT" };
  }
  const db = readLocalDb();
  const idx = db.discounts.findIndex((d) => d.code === input.code);
  if (idx >= 0) {
    db.discounts[idx] = {
      ...db.discounts[idx],
      ...input,
      maxDiscountInr: input.maxDiscountInr ?? null,
    };
    writeLocalDb(db);
    return db.discounts[idx];
  }
  const created: SeedDiscount = {
    id: `disc_${crypto.randomUUID().slice(0, 8)}`,
    ...input,
    maxDiscountInr: input.maxDiscountInr ?? null,
    usageCount: 0,
  };
  db.discounts.unshift(created);
  writeLocalDb(db);
  return created;
}

