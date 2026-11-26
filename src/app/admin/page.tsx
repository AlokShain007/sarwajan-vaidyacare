"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  BarChart3,
  FileText,
  Package,
  PlusCircle,
  ShieldAlert,
  Tag,
  Users,
} from "lucide-react";
import type {
  CareModuleType,
  SeedCategory,
  SeedContentBlock,
  SeedDiscount,
  SeedPackage,
  SeedService,
  VerificationStatus,
} from "@/lib/seed-data";
import type { StoredBooking, StoredUser } from "@/lib/store";

type AdminTab = "BOOKINGS" | "SERVICES" | "PACKAGES" | "DISCOUNTS" | "CUSTOMERS" | "CONTENT";

interface OverviewData {
  analytics: {
    totalBookings: number;
    pendingBookings: number;
    completedBookings: number;
    cancelledBookings: number;
    verifiedServicesCount: number;
    draftServicesCount: number;
    registeredUsersCount: number;
    totalQuotedRevenueInr: number;
  };
  categories: SeedCategory[];
  services: (SeedService & { category: SeedCategory })[];
  packages: SeedPackage[];
  discounts: SeedDiscount[];
  bookings: StoredBooking[];
  users: Omit<StoredUser, "passwordHash">[];
  contentBlocks: SeedContentBlock[];
}

export default function AdminDashboardPage() {
  const [data, setData] = useState<OverviewData | null>(null);
  const [authError, setAuthError] = useState<string | null>(null);
  const [tab, setTab] = useState<AdminTab>("BOOKINGS");
  const [notice, setNotice] = useState<string | null>(null);

  // New Service form
  const [newSvcName, setNewSvcName] = useState("");
  const [newSvcCat, setNewSvcCat] = useState("");
  const [newSvcPrice, setNewSvcPrice] = useState("");
  const [newSvcShort, setNewSvcShort] = useState("");
  const [newSvcStatus, setNewSvcStatus] = useState<VerificationStatus>(
    "DRAFT_PENDING_VERIFICATION"
  );

  // New Package form
  const [pkgName, setPkgName] = useState("");
  const [pkgTagline, setPkgTagline] = useState("");
  const [pkgDesc, setPkgDesc] = useState("");
  const [pkgModule, setPkgModule] = useState<CareModuleType>("HOME_HEALTHCARE");
  const [pkgSessions, setPkgSessions] = useState("4");
  const [pkgPrice, setPkgPrice] = useState("");

  // New Discount form
  const [discCode, setDiscCode] = useState("");
  const [discDesc, setDiscDesc] = useState("");
  const [discValue, setDiscValue] = useState("10");

  const loadOverview = useCallback(async () => {
    const res = await fetch("/api/admin/overview");
    if (res.status === 403 || res.status === 401) {
      setAuthError("Admin authentication required. Please sign in with an administrator account.");
      return;
    }
    if (!res.ok) {
      setAuthError("Could not load admin dashboard.");
      return;
    }
    const json = (await res.json()) as OverviewData;
    setData(json);
    setAuthError(null);
    if (!newSvcCat && json.categories[0]) {
      setNewSvcCat(json.categories[0].id);
    }
  }, [newSvcCat]);

  useEffect(() => {
    loadOverview();
  }, [loadOverview]);

  async function saveService(svc: SeedService, priceInput: string, status: VerificationStatus) {
    const parsedPrice = priceInput.trim() === "" ? null : Number(priceInput);
    const res = await fetch("/api/services", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id: svc.id,
        name: svc.name,
        slug: svc.slug,
        categoryId: svc.categoryId,
        shortDescription: svc.shortDescription,
        fullDescription: svc.fullDescription,
        preparationNotes: svc.preparationNotes,
        durationMinutes: svc.durationMinutes,
        basePriceInr: parsedPrice,
        pricingLabel:
          parsedPrice !== null
            ? `₹${parsedPrice} (${status === "VERIFIED" ? "Verified" : "Pending Verification"})`
            : "Pending Rate Verification",
        pricingSource: "Admin Dashboard Update",
        verificationStatus: status,
        requiresPrescription: svc.requiresPrescription,
        isPublished: svc.isPublished,
        isFeatured: svc.isFeatured,
      }),
    });
    if (res.ok) {
      setNotice(`Saved dynamic price & status for "${svc.name}".`);
      loadOverview();
    }
  }

  async function createNewService(e: React.FormEvent) {
    e.preventDefault();
    const parsedPrice = newSvcPrice.trim() === "" ? null : Number(newSvcPrice);
    const res = await fetch("/api/services", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: newSvcName,
        categoryId: newSvcCat,
        shortDescription: newSvcShort,
        fullDescription: newSvcShort,
        durationMinutes: 30,
        basePriceInr: parsedPrice,
        pricingLabel: parsedPrice !== null ? `₹${parsedPrice}` : "Pending Rate Verification",
        pricingSource: "Sarwajan VaidyaCare Admin",
        verificationStatus: newSvcStatus,
        requiresPrescription: false,
        isPublished: true,
        isFeatured: false,
      }),
    });
    if (res.ok) {
      setNewSvcName("");
      setNewSvcPrice("");
      setNewSvcShort("");
      setNotice("New service added to dynamic catalogue.");
      loadOverview();
    }
  }

  async function updateBooking(
    bookingId: string,
    bookingStatus: StoredBooking["bookingStatus"],
    paymentStatus: StoredBooking["paymentStatus"]
  ) {
    const res = await fetch(`/api/bookings/${bookingId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "ADMIN_UPDATE",
        bookingStatus,
        paymentStatus,
      }),
    });
    if (res.ok) {
      setNotice("Booking status and payment status updated.");
      loadOverview();
    }
  }

  async function createPackage(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch("/api/admin/overview", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        kind: "package",
        data: {
          name: pkgName,
          tagline: pkgTagline,
          description: pkgDesc,
          moduleType: pkgModule,
          sessionsCount: Number(pkgSessions),
          validityDays: 30,
          priceInr: pkgPrice.trim() === "" ? null : Number(pkgPrice),
          discountPercent: 0,
          verificationStatus: "DRAFT_PENDING_VERIFICATION",
          isSubscription: false,
          isVaidya24Branded: pkgModule === "ELDERLY_CARE" || pkgModule === "EMERGENCY_ASSISTANCE",
          isPublished: true,
        },
      }),
    });
    if (res.ok) {
      setPkgName("");
      setPkgTagline("");
      setPkgDesc("");
      setPkgPrice("");
      setNotice("Package saved.");
      loadOverview();
    }
  }

  async function createDiscount(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch("/api/admin/overview", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        kind: "discount",
        data: {
          code: discCode,
          description: discDesc,
          discountType: "PERCENT",
          value: Number(discValue),
          minOrderInr: 200,
          isActive: true,
        },
      }),
    });
    if (res.ok) {
      setDiscCode("");
      setDiscDesc("");
      setNotice("Discount code saved.");
      loadOverview();
    }
  }

  async function saveContentBlock(block: SeedContentBlock) {
    const res = await fetch("/api/admin/overview", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ kind: "content", data: block }),
    });
    if (res.ok) {
      setNotice(`Content block "${block.title}" updated.`);
      loadOverview();
    }
  }

  if (authError) {
    return (
      <div className="max-w-xl mx-auto px-4 py-16">
        <div className="bg-white rounded-3xl border border-brand-border p-8 text-center space-y-4">
          <ShieldAlert className="w-10 h-10 text-amber-600 mx-auto" />
          <h1 className="text-2xl font-extrabold text-brand-ink">Admin Access Restricted</h1>
          <p className="text-sm text-brand-muted">{authError}</p>
          <Link
            href="/login"
            className="inline-block px-6 py-3 rounded-xl bg-brand-green text-white font-bold text-sm"
          >
            Go to Login
          </Link>
        </div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-12 text-sm text-brand-muted">
        Loading Sarwajan VaidyaCare Admin Dashboard...
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-brand-teal">
            Centralized Operations Control
          </p>
          <h1 className="text-3xl font-extrabold text-brand-ink">
            Sarwajan VaidyaCare Admin Dashboard
          </h1>
        </div>
      </div>

      {notice && (
        <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-3.5 text-sm font-semibold text-emerald-900">
          {notice}
        </div>
      )}

      {/* Analytics Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Total Bookings", val: data.analytics.totalBookings },
          { label: "Pending / Action Needed", val: data.analytics.pendingBookings },
          {
            label: "Verified vs Draft Services",
            val: `${data.analytics.verifiedServicesCount} / ${data.analytics.draftServicesCount}`,
          },
          {
            label: "Quoted Pipeline (INR)",
            val: `₹${data.analytics.totalQuotedRevenueInr}`,
          },
        ].map((card) => (
          <div
            key={card.label}
            className="bg-white rounded-2xl border border-brand-border p-4 shadow-sm"
          >
            <p className="text-xs font-bold text-brand-muted uppercase">{card.label}</p>
            <p className="text-2xl font-extrabold text-brand-green mt-1">{card.val}</p>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2">
        {(
          [
            { id: "BOOKINGS", label: "Appointments & Cancellations", icon: BarChart3 },
            { id: "SERVICES", label: "Services & Dynamic Prices", icon: PlusCircle },
            { id: "PACKAGES", label: "Packages", icon: Package },
            { id: "DISCOUNTS", label: "Discounts", icon: Tag },
            { id: "CUSTOMERS", label: "Customers", icon: Users },
            { id: "CONTENT", label: "Website Content", icon: FileText },
          ] as const
        ).map((t) => {
          const Icon = t.icon;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-bold ${
                tab === t.id
                  ? "bg-brand-green text-white"
                  : "bg-white border border-brand-border text-brand-ink"
              }`}
            >
              <Icon className="w-4 h-4" />
              {t.label}
            </button>
          );
        })}
      </div>

      {/* Tab Content */}
      {tab === "BOOKINGS" && (
        <div className="space-y-4">
          {data.bookings.length === 0 ? (
            <div className="bg-white rounded-2xl border border-brand-border p-8 text-sm text-brand-muted">
              No appointments submitted yet.
            </div>
          ) : (
            data.bookings.map((b) => (
              <BookingAdminRow key={b.id} booking={b} onUpdate={updateBooking} />
            ))
          )}
        </div>
      )}

      {tab === "SERVICES" && (
        <div className="space-y-6">
          <form
            onSubmit={createNewService}
            className="bg-white rounded-2xl border border-brand-border p-5 space-y-4"
          >
            <h2 className="text-base font-extrabold text-brand-ink">Add New Service</h2>
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
              <input
                type="text"
                required
                placeholder="Service Name"
                value={newSvcName}
                onChange={(e) => setNewSvcName(e.target.value)}
                className="px-3 py-2.5 rounded-xl border border-brand-border bg-brand-surface text-sm"
              />
              <select
                value={newSvcCat}
                onChange={(e) => setNewSvcCat(e.target.value)}
                className="px-3 py-2.5 rounded-xl border border-brand-border bg-brand-surface text-sm"
              >
                {data.categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
              <input
                type="number"
                placeholder="Price INR (blank = pending)"
                value={newSvcPrice}
                onChange={(e) => setNewSvcPrice(e.target.value)}
                className="px-3 py-2.5 rounded-xl border border-brand-border bg-brand-surface text-sm"
              />
              <select
                value={newSvcStatus}
                onChange={(e) => setNewSvcStatus(e.target.value as VerificationStatus)}
                className="px-3 py-2.5 rounded-xl border border-brand-border bg-brand-surface text-sm"
              >
                <option value="DRAFT_PENDING_VERIFICATION">Draft – Pending Verification</option>
                <option value="VERIFIED">Verified</option>
                <option value="REQUIRES_LICENSING_CHECK">Requires Licensing Check</option>
              </select>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <input
                type="text"
                required
                minLength={10}
                placeholder="Short independent service description..."
                value={newSvcShort}
                onChange={(e) => setNewSvcShort(e.target.value)}
                className="flex-1 px-3 py-2.5 rounded-xl border border-brand-border bg-brand-surface text-sm"
              />
              <button
                type="submit"
                className="px-5 py-2.5 rounded-xl bg-brand-green text-white text-sm font-bold"
              >
                Add Service
              </button>
            </div>
          </form>

          <div className="space-y-3">
            {data.services.map((svc) => (
              <ServicePriceRow key={svc.id} service={svc} onSave={saveService} />
            ))}
          </div>
        </div>
      )}

      {tab === "PACKAGES" && (
        <div className="space-y-6">
          <form
            onSubmit={createPackage}
            className="bg-white rounded-2xl border border-brand-border p-5 space-y-3"
          >
            <h2 className="text-base font-extrabold text-brand-ink">Create Care Package</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <input
                type="text"
                required
                placeholder="Package Name"
                value={pkgName}
                onChange={(e) => setPkgName(e.target.value)}
                className="px-3 py-2.5 rounded-xl border border-brand-border bg-brand-surface text-sm"
              />
              <input
                type="text"
                required
                placeholder="Tagline"
                value={pkgTagline}
                onChange={(e) => setPkgTagline(e.target.value)}
                className="px-3 py-2.5 rounded-xl border border-brand-border bg-brand-surface text-sm"
              />
              <select
                value={pkgModule}
                onChange={(e) => setPkgModule(e.target.value as CareModuleType)}
                className="px-3 py-2.5 rounded-xl border border-brand-border bg-brand-surface text-sm"
              >
                <option value="HOME_HEALTHCARE">Home Healthcare</option>
                <option value="ELDERLY_CARE">Elderly Care (Vaidya 24)</option>
                <option value="AYURVEDIC_WELLNESS">Ayurvedic & Wellness</option>
                <option value="DOCTOR_CONSULTATION">Doctor Consultation</option>
              </select>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
              <input
                type="text"
                required
                minLength={10}
                placeholder="Description"
                value={pkgDesc}
                onChange={(e) => setPkgDesc(e.target.value)}
                className="sm:col-span-2 px-3 py-2.5 rounded-xl border border-brand-border bg-brand-surface text-sm"
              />
              <input
                type="number"
                required
                placeholder="Sessions"
                value={pkgSessions}
                onChange={(e) => setPkgSessions(e.target.value)}
                className="px-3 py-2.5 rounded-xl border border-brand-border bg-brand-surface text-sm"
              />
              <input
                type="number"
                placeholder="Price INR (optional)"
                value={pkgPrice}
                onChange={(e) => setPkgPrice(e.target.value)}
                className="px-3 py-2.5 rounded-xl border border-brand-border bg-brand-surface text-sm"
              />
            </div>
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-brand-green text-white text-sm font-bold"
            >
              Create Package
            </button>
          </form>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {data.packages.map((p) => (
              <div
                key={p.id}
                className="bg-white rounded-2xl border border-brand-border p-4 text-sm space-y-1"
              >
                <p className="font-bold text-brand-ink">{p.name}</p>
                <p className="text-xs text-brand-muted">{p.description}</p>
                <p className="text-xs font-bold text-brand-green">
                  {p.priceInr !== null ? `₹${p.priceInr}` : "Rate Pending"} · {p.sessionsCount}{" "}
                  sessions · {p.verificationStatus}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === "DISCOUNTS" && (
        <div className="space-y-6">
          <form
            onSubmit={createDiscount}
            className="bg-white rounded-2xl border border-brand-border p-5 grid grid-cols-1 sm:grid-cols-4 gap-3"
          >
            <input
              type="text"
              required
              placeholder="PROMO CODE"
              value={discCode}
              onChange={(e) => setDiscCode(e.target.value.toUpperCase())}
              className="px-3 py-2.5 rounded-xl border border-brand-border bg-brand-surface text-sm font-mono uppercase"
            />
            <input
              type="text"
              required
              placeholder="Description"
              value={discDesc}
              onChange={(e) => setDiscDesc(e.target.value)}
              className="sm:col-span-2 px-3 py-2.5 rounded-xl border border-brand-border bg-brand-surface text-sm"
            />
            <div className="flex gap-2">
              <input
                type="number"
                required
                placeholder="% off"
                value={discValue}
                onChange={(e) => setDiscValue(e.target.value)}
                className="w-24 px-3 py-2.5 rounded-xl border border-brand-border bg-brand-surface text-sm"
              />
              <button
                type="submit"
                className="flex-1 px-4 py-2.5 rounded-xl bg-brand-green text-white text-sm font-bold"
              >
                Save
              </button>
            </div>
          </form>
          <div className="space-y-2">
            {data.discounts.map((d) => (
              <div
                key={d.id}
                className="bg-white rounded-xl border border-brand-border p-4 flex items-center justify-between text-sm"
              >
                <div>
                  <span className="font-mono font-extrabold text-brand-green">{d.code}</span> —{" "}
                  <span className="text-brand-muted">{d.description}</span>
                </div>
                <span className="text-xs font-bold">
                  {d.value}% · Used {d.usageCount}×
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === "CUSTOMERS" && (
        <div className="bg-white rounded-2xl border border-brand-border overflow-hidden">
          <table className="w-full text-left text-sm">
            <thead className="bg-brand-surface border-b border-brand-border text-xs uppercase text-brand-muted">
              <tr>
                <th className="py-3 px-4">Name</th>
                <th className="py-3 px-4">Email</th>
                <th className="py-3 px-4">Phone</th>
                <th className="py-3 px-4">Role</th>
                <th className="py-3 px-4">City</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-border/70">
              {data.users.map((u) => (
                <tr key={u.id}>
                  <td className="py-3 px-4 font-bold">{u.name}</td>
                  <td className="py-3 px-4">{u.email}</td>
                  <td className="py-3 px-4">{u.phone}</td>
                  <td className="py-3 px-4 font-semibold">{u.role}</td>
                  <td className="py-3 px-4">{u.city}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === "CONTENT" && (
        <div className="space-y-4">
          {data.contentBlocks.map((block) => (
            <ContentBlockEditor key={block.key} block={block} onSave={saveContentBlock} />
          ))}
        </div>
      )}
    </div>
  );
}

function ServicePriceRow({
  service,
  onSave,
}: {
  service: SeedService & { category: SeedCategory };
  onSave: (svc: SeedService, priceInput: string, status: VerificationStatus) => Promise<void>;
}) {
  const [price, setPrice] = useState(
    service.basePriceInr !== null ? String(service.basePriceInr) : ""
  );
  const [status, setStatus] = useState<VerificationStatus>(service.verificationStatus);

  return (
    <div className="bg-white rounded-2xl border border-brand-border p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
      <div>
        <p className="font-bold text-brand-ink text-sm">{service.name}</p>
        <p className="text-xs text-brand-muted">
          {service.category.name} · {service.pricingSource}
        </p>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <input
          type="number"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          placeholder="Quote / Blank"
          className="w-32 px-3 py-2 rounded-lg border border-brand-border bg-brand-surface text-xs font-bold"
        />
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value as VerificationStatus)}
          className="px-3 py-2 rounded-lg border border-brand-border bg-brand-surface text-xs"
        >
          <option value="VERIFIED">Verified</option>
          <option value="DRAFT_PENDING_VERIFICATION">Draft – Pending Verification</option>
          <option value="REQUIRES_LICENSING_CHECK">Requires Licensing Check</option>
        </select>
        <button
          type="button"
          onClick={() => onSave(service, price, status)}
          className="px-4 py-2 rounded-lg bg-brand-green text-white text-xs font-bold"
        >
          Save Price
        </button>
      </div>
    </div>
  );
}

function BookingAdminRow({
  booking,
  onUpdate,
}: {
  booking: StoredBooking;
  onUpdate: (
    id: string,
    bookingStatus: StoredBooking["bookingStatus"],
    paymentStatus: StoredBooking["paymentStatus"]
  ) => Promise<void>;
}) {
  const [bStatus, setBStatus] = useState(booking.bookingStatus);
  const [pStatus, setPStatus] = useState(booking.paymentStatus);

  return (
    <div className="bg-white rounded-2xl border border-brand-border p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
      <div className="space-y-1">
        <p className="font-mono text-xs font-bold text-brand-teal">{booking.bookingCode}</p>
        <p className="font-extrabold text-brand-ink text-sm">
          {booking.serviceNameSnapshot} — {booking.patientName} ({booking.contactPhone})
        </p>
        <p className="text-xs text-brand-muted">
          {booking.appointmentDate} · {booking.appointmentTime} ·{" "}
          {booking.addressLine || booking.serviceLocationType} ({booking.city})
        </p>
        {booking.cancellationReason && (
          <p className="text-xs text-red-700 font-semibold">
            Cancellation Reason: {booking.cancellationReason}
          </p>
        )}
        {booking.rescheduleRequestedDate && (
          <p className="text-xs text-amber-800 font-semibold">
            Reschedule Requested: {booking.rescheduleRequestedDate} ({booking.rescheduleRequestedTime})
          </p>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <select
          value={bStatus}
          onChange={(e) => setBStatus(e.target.value as StoredBooking["bookingStatus"])}
          className="px-3 py-2 rounded-lg border border-brand-border bg-brand-surface text-xs font-semibold"
        >
          {[
            "PENDING_REVIEW",
            "CONFIRMED",
            "ASSIGNED",
            "EN_ROUTE",
            "COMPLETED",
            "RESCHEDULE_REQUESTED",
            "CANCELLATION_REQUESTED",
            "CANCELLED",
          ].map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
        <select
          value={pStatus}
          onChange={(e) => setPStatus(e.target.value as StoredBooking["paymentStatus"])}
          className="px-3 py-2 rounded-lg border border-brand-border bg-brand-surface text-xs font-semibold"
        >
          {["UNPAID", "PAY_ON_VISIT", "GATEWAY_DISABLED", "PAID", "REFUND_PENDING", "REFUNDED"].map(
            (s) => (
              <option key={s} value={s}>
                {s}
              </option>
            )
          )}
        </select>
        <button
          type="button"
          onClick={() => onUpdate(booking.id, bStatus, pStatus)}
          className="px-4 py-2 rounded-lg bg-brand-green text-white text-xs font-bold"
        >
          Update
        </button>
      </div>
    </div>
  );
}

function ContentBlockEditor({
  block,
  onSave,
}: {
  block: SeedContentBlock;
  onSave: (block: SeedContentBlock) => Promise<void>;
}) {
  const [title, setTitle] = useState(block.title);
  const [content, setContent] = useState(block.content);

  return (
    <div className="bg-white rounded-2xl border border-brand-border p-5 space-y-3">
      <p className="font-mono text-xs font-bold text-brand-teal">{block.key}</p>
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="w-full px-3 py-2 rounded-xl border border-brand-border bg-brand-surface text-sm font-bold"
      />
      <textarea
        rows={3}
        value={content}
        onChange={(e) => setContent(e.target.value)}
        className="w-full px-3 py-2 rounded-xl border border-brand-border bg-brand-surface text-sm"
      />
      <button
        type="button"
        onClick={() => onSave({ key: block.key, title, content })}
        className="px-4 py-2 rounded-xl bg-brand-green text-white text-xs font-bold"
      >
        Save Content Block
      </button>
    </div>
  );
}

