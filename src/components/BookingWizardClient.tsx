"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { CheckCircle2, CreditCard, Lock, ShieldCheck, Tag } from "lucide-react";
import {
  BOOKING_STEPS,
  formatServicePrice,
  getServiceFeatures,
  PATIENT_SELECTION_OPTIONS,
  type PatientSelectionOption,
  type SeedCategory,
  type SeedPackage,
  type SeedService,
} from "@/lib/seed-data";
import type { StoredBooking } from "@/lib/store";
import { VERIFICATION_LABELS } from "@/lib/company";

const TIME_SLOTS = [
  "07:00 AM – 09:00 AM",
  "09:00 AM – 11:00 AM",
  "11:00 AM – 01:00 PM",
  "02:00 PM – 04:00 PM",
  "04:00 PM – 06:00 PM",
  "06:00 PM – 08:00 PM",
  "Next Available / Urgent Coordination",
];

export function BookingWizardClient({
  categories,
  services,
  packages,
  initialServiceSlug,
  initialPackageSlug,
  razorpayEnabled,
  userDefaults,
}: {
  categories: SeedCategory[];
  services: (SeedService & { category: SeedCategory })[];
  packages: SeedPackage[];
  initialServiceSlug?: string;
  initialPackageSlug?: string;
  razorpayEnabled: boolean;
  userDefaults?: {
    name?: string;
    phone?: string;
    email?: string;
    city?: string;
    address?: string;
    pincode?: string;
  } | null;
}) {
  const matchedPkg = initialPackageSlug
    ? packages.find((p) => p.slug === initialPackageSlug)
    : undefined;
  const matchedSvc = initialServiceSlug
    ? services.find((s) => s.slug === initialServiceSlug)
    : undefined;

  const [bookingMode, setBookingMode] = useState<"SERVICE" | "PACKAGE">(
    matchedPkg ? "PACKAGE" : "SERVICE"
  );
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>(
    matchedSvc?.categoryId || categories[0]?.id || ""
  );
  const [selectedServiceId, setSelectedServiceId] = useState<string>(
    matchedSvc?.id || services[0]?.id || ""
  );
  const [selectedPackageId, setSelectedPackageId] = useState<string>(
    matchedPkg?.id || packages[0]?.id || ""
  );

  const [urgentMode, setUrgentMode] = useState(false);

  useEffect(() => {
    const sp = new URLSearchParams(window.location.search);
    const svcSlug = sp.get("service");
    const pkgSlug = sp.get("package");
    const isUrgent = sp.get("urgent") === "1";
    if (isUrgent) {
      setUrgentMode(true);
      setAppointmentDate(new Date().toISOString().slice(0, 10));
      setAppointmentTime("Next Available / Urgent Coordination");
    }
    if (pkgSlug) {
      const p = packages.find((item) => item.slug === pkgSlug);
      if (p) {
        setBookingMode("PACKAGE");
        setSelectedPackageId(p.id);
      }
    } else if (svcSlug) {
      const s = services.find((item) => item.slug === svcSlug);
      if (s) {
        setBookingMode("SERVICE");
        setSelectedCategoryId(s.categoryId);
        setSelectedServiceId(s.id);
      }
    }
  }, [packages, services]);

  const [serviceLocationType, setServiceLocationType] = useState<
    "HOME_VISIT" | "TELE_CONSULT" | "EMERGENCY_COORDINATION"
  >("HOME_VISIT");
  const [appointmentDate, setAppointmentDate] = useState<string>(
    new Date(Date.now() + 86400000).toISOString().slice(0, 10)
  );
  const [appointmentTime, setAppointmentTime] = useState<string>(TIME_SLOTS[1]);
  const [patientName, setPatientName] = useState(userDefaults?.name || "");
  const [patientAge, setPatientAge] = useState("");
  const [patientGroup, setPatientGroup] = useState<PatientSelectionOption>("All");
  const [patientGender, setPatientGender] = useState<
    "Female" | "Male" | "Other" | "Prefer not to say"
  >("Prefer not to say");
  const [contactPhone, setContactPhone] = useState(userDefaults?.phone || "");
  const [contactEmail, setContactEmail] = useState(userDefaults?.email || "");
  const [addressLine, setAddressLine] = useState(userDefaults?.address || "");
  const [landmark, setLandmark] = useState("");
  const [city, setCity] = useState(userDefaults?.city || "Patna");
  const [pincode, setPincode] = useState(userDefaults?.pincode || "800002");
  const [notes, setNotes] = useState("");
  const [prescriptionFileName, setPrescriptionFileName] = useState("");
  const [discountCode, setDiscountCode] = useState("");
  const [discountResult, setDiscountResult] = useState<{
    appliedCode: string | null;
    discountAmountInr: number;
    message: string | null;
  } | null>(null);
  const [paymentMethod, setPaymentMethod] = useState<
    "RAZORPAY" | "UPI_ON_VISIT" | "CASH_ON_VISIT" | "PENDING"
  >("PENDING");
  const [consentAccepted, setConsentAccepted] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [confirmedBooking, setConfirmedBooking] = useState<StoredBooking | null>(null);
  const [gatewayMsg, setGatewayMsg] = useState<string | null>(null);

  const filteredServices = useMemo(
    () =>
      selectedCategoryId
        ? services.filter((s) => s.categoryId === selectedCategoryId)
        : services,
    [services, selectedCategoryId]
  );

  const activeService = services.find((s) => s.id === selectedServiceId);
  const activePackage = packages.find((p) => p.id === selectedPackageId);

  const quotedAmountInr =
    bookingMode === "SERVICE"
      ? activeService?.basePriceInr ?? null
      : activePackage?.priceInr ?? null;

  const finalAmountInr =
    quotedAmountInr !== null
      ? Math.max(0, quotedAmountInr - (discountResult?.discountAmountInr || 0))
      : null;

  async function handleApplyDiscount() {
    setError(null);
    const res = await fetch("/api/bookings", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        previewDiscountOnly: true,
        discountCode,
        subtotalInr: quotedAmountInr,
      }),
    });
    const data = await res.json();
    setDiscountResult(data);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          serviceId: bookingMode === "SERVICE" ? selectedServiceId : null,
          packageId: bookingMode === "PACKAGE" ? selectedPackageId : null,
          patientName,
          patientAge: patientAge ? Number(patientAge) : null,
          patientGender,
          contactPhone,
          contactEmail,
          serviceLocationType,
          addressLine,
          landmark,
          city,
          pincode,
          appointmentDate,
          appointmentTime,
          notes:
            patientGroup !== "All" && !notes.includes(`[Patient: ${patientGroup}]`)
              ? `[Patient: ${patientGroup}] ${notes}`.trim()
              : notes,
          prescriptionFileName,
          discountCode: discountResult?.appliedCode || discountCode || null,
          paymentMethod,
          consentAccepted,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Unable to submit booking.");
      } else {
        setConfirmedBooking(data.booking);
        setGatewayMsg(data.paymentGatewayInfo?.message || null);
      }
    } catch {
      setError("Network error while submitting booking. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  if (confirmedBooking) {
    return (
      <div className="bg-white rounded-3xl border border-brand-border p-6 sm:p-10 shadow-sm space-y-6">
        <div className="flex items-start gap-3">
          <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-7 h-7" />
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-brand-teal">
              Booking Request Logged
            </p>
            <h2 className="text-2xl font-extrabold text-brand-ink mt-0.5">
              Booking ID: {confirmedBooking.bookingCode}
            </h2>
            <p className="text-sm text-brand-muted mt-1">
              Keep your Booking ID and mobile number ({confirmedBooking.contactPhone}) to track,
              reschedule, or cancel this request anytime.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-brand-surface rounded-2xl border border-brand-border p-5 text-sm">
          <div>
            <p className="text-xs font-bold text-brand-muted uppercase">Service / Plan</p>
            <p className="font-bold text-brand-ink mt-0.5">
              {confirmedBooking.serviceNameSnapshot}
            </p>
          </div>
          <div>
            <p className="text-xs font-bold text-brand-muted uppercase">Schedule</p>
            <p className="font-bold text-brand-ink mt-0.5">
              {confirmedBooking.appointmentDate} · {confirmedBooking.appointmentTime}
            </p>
          </div>
          <div>
            <p className="text-xs font-bold text-brand-muted uppercase">Booking Status</p>
            <p className="font-bold text-brand-green mt-0.5">{confirmedBooking.bookingStatus}</p>
          </div>
          <div>
            <p className="text-xs font-bold text-brand-muted uppercase">Payment Status</p>
            <p className="font-bold text-brand-ink mt-0.5">
              {confirmedBooking.paymentStatus} ({confirmedBooking.paymentMethod})
            </p>
          </div>
          <div>
            <p className="text-xs font-bold text-brand-muted uppercase">Estimated / Quoted Fee</p>
            <p className="font-extrabold text-brand-green mt-0.5">
              {confirmedBooking.finalAmountInr !== null
                ? `₹${confirmedBooking.finalAmountInr}`
                : "Pending Verification / Quote"}
            </p>
          </div>
          <div>
            <p className="text-xs font-bold text-brand-muted uppercase">Location</p>
            <p className="font-semibold text-brand-ink mt-0.5">
              {confirmedBooking.serviceLocationType.replace(/_/g, " ")} · {confirmedBooking.city}
            </p>
          </div>
        </div>

        {gatewayMsg && (
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-3.5 text-xs text-amber-900">
            <strong>Payment Gateway Notice:</strong> {gatewayMsg}
          </div>
        )}

        <div className="flex flex-wrap gap-3">
          <Link
            href={`/bookings?code=${encodeURIComponent(confirmedBooking.bookingCode)}&phone=${encodeURIComponent(confirmedBooking.contactPhone)}`}
            className="px-5 py-3 rounded-xl bg-brand-green text-white font-bold text-sm hover:bg-brand-green-dark"
          >
            Track in My Bookings
          </Link>
          <button
            type="button"
            onClick={() => setConfirmedBooking(null)}
            className="px-5 py-3 rounded-xl border border-brand-border font-bold text-sm text-brand-ink hover:bg-brand-surface"
          >
            Book Another Service
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      <div className="lg:col-span-8 space-y-6">
        {urgentMode && (
          <div className="bg-amber-50 border border-amber-300 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3 text-xs text-amber-950">
            <div>
              <p className="font-extrabold text-sm">Immediate Nursing Support Selected</p>
              <p className="mt-0.5">
                Today&apos;s date and <strong>Next Available / Urgent Coordination</strong> slot are
                pre-selected. For life-threatening emergencies, call <strong>112</strong> or{" "}
                <strong>108</strong> immediately.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setUrgentMode(false)}
              className="px-3 py-1.5 rounded-lg border border-amber-400 font-bold hover:bg-amber-100"
            >
              Switch to Scheduled Visit
            </button>
          </div>
        )}

        <div className="bg-white rounded-2xl border border-brand-border p-4 grid grid-cols-4 gap-2">
          {BOOKING_STEPS.map((s) => (
            <div
              key={s.key}
              className="flex items-center gap-2 rounded-xl bg-brand-surface px-3 py-2 border border-brand-border/70"
            >
              <span className="w-6 h-6 rounded-full bg-brand-green text-white text-xs font-extrabold flex items-center justify-center shrink-0">
                {s.step}
              </span>
              <span className="text-xs font-bold text-brand-ink truncate">{s.label}</span>
            </div>
          ))}
        </div>

        {/* Step 1: Service */}
        <section className="bg-white rounded-2xl border border-brand-border p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-lg font-extrabold text-brand-ink">1. Service</h2>
            <div className="inline-flex rounded-xl bg-brand-surface p-1 border border-brand-border">
              <button
                type="button"
                onClick={() => setBookingMode("SERVICE")}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-bold ${
                  bookingMode === "SERVICE" ? "bg-brand-green text-white" : "text-brand-muted"
                }`}
              >
                Single Service
              </button>
              <button
                type="button"
                onClick={() => setBookingMode("PACKAGE")}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-bold ${
                  bookingMode === "PACKAGE" ? "bg-brand-green text-white" : "text-brand-muted"
                }`}
              >
                Care Package
              </button>
            </div>
          </div>

          {bookingMode === "SERVICE" ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-brand-muted mb-1.5">
                  Service Category
                </label>
                <select
                  value={selectedCategoryId}
                  onChange={(e) => {
                    const catId = e.target.value;
                    setSelectedCategoryId(catId);
                    const firstInCat = services.find((s) => s.categoryId === catId);
                    if (firstInCat) setSelectedServiceId(firstInCat.id);
                  }}
                  className="w-full px-3.5 py-3 rounded-xl border border-brand-border bg-brand-surface text-sm font-medium"
                >
                  {categories.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-brand-muted mb-1.5">
                  Healthcare Service
                </label>
                <select
                  value={selectedServiceId}
                  onChange={(e) => setSelectedServiceId(e.target.value)}
                  className="w-full px-3.5 py-3 rounded-xl border border-brand-border bg-brand-surface text-sm font-medium"
                >
                  {filteredServices.map((svc) => (
                    <option key={svc.id} value={svc.id}>
                      {svc.name}{" "}
                      {svc.basePriceInr !== null ? `(${formatServicePrice(svc)})` : "(Rate Pending)"}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          ) : (
            <div>
              <label className="block text-xs font-bold text-brand-muted mb-1.5">
                Care Package / Subscription Plan
              </label>
              <select
                value={selectedPackageId}
                onChange={(e) => setSelectedPackageId(e.target.value)}
                className="w-full px-3.5 py-3 rounded-xl border border-brand-border bg-brand-surface text-sm font-medium"
              >
                {packages.map((pkg) => (
                  <option key={pkg.id} value={pkg.id}>
                    {pkg.name} ({pkg.sessionsCount} sessions) —{" "}
                    {pkg.priceInr !== null ? `₹${pkg.priceInr}` : "Pending Rate Verification"}
                  </option>
                ))}
              </select>
            </div>
          )}

          {bookingMode === "SERVICE" && activeService && (
            <div className="bg-brand-surface border border-brand-border rounded-xl p-3.5 text-xs space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-bold text-brand-ink">
                  {activeService.name} · ~{activeService.durationMinutes} min
                </span>
                <span
                  className={`px-2 py-0.5 rounded-full border font-semibold ${
                    VERIFICATION_LABELS[activeService.verificationStatus].tone
                  }`}
                >
                  {VERIFICATION_LABELS[activeService.verificationStatus].label}
                </span>
              </div>
              <p className="text-brand-muted">{activeService.shortDescription}</p>
              <div className="flex flex-wrap gap-1.5 pt-0.5">
                {getServiceFeatures(activeService, activeService.category).map((feat) => (
                  <span
                    key={feat}
                    className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-white border border-brand-border font-semibold text-brand-ink"
                  >
                    <ShieldCheck className="w-3 h-3 text-brand-teal" />
                    {feat}
                  </span>
                ))}
              </div>
            </div>
          )}
        </section>

        {/* Step 2: Patient */}
        <section className="bg-white rounded-2xl border border-brand-border p-5 sm:p-6 space-y-4">
          <h2 className="text-lg font-extrabold text-brand-ink">2. Patient</h2>

          <div>
            <label className="block text-xs font-bold text-brand-muted mb-1.5">
              Patient Selection
            </label>
            <div className="flex flex-wrap gap-2">
              {PATIENT_SELECTION_OPTIONS.map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => {
                    setPatientGroup(opt);
                    if (opt === "Male") setPatientGender("Male");
                    else if (opt === "Female") setPatientGender("Female");
                  }}
                  className={`px-3.5 py-1.5 rounded-full border text-xs font-bold transition-colors ${
                    patientGroup === opt
                      ? "bg-brand-green text-white border-brand-green"
                      : "bg-brand-surface text-brand-ink border-brand-border hover:bg-brand-green-light"
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="sm:col-span-1">
              <label className="block text-xs font-bold text-brand-muted mb-1">
                Patient Full Name *
              </label>
              <input
                type="text"
                required
                value={patientName}
                onChange={(e) => setPatientName(e.target.value)}
                placeholder="Full name"
                className="w-full px-3.5 py-2.5 rounded-xl border border-brand-border bg-brand-surface text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-brand-muted mb-1">Age</label>
              <input
                type="number"
                min={0}
                max={120}
                value={patientAge}
                onChange={(e) => setPatientAge(e.target.value)}
                placeholder="e.g. 64"
                className="w-full px-3.5 py-2.5 rounded-xl border border-brand-border bg-brand-surface text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-brand-muted mb-1">Gender</label>
              <select
                value={patientGender}
                onChange={(e) =>
                  setPatientGender(
                    e.target.value as "Female" | "Male" | "Other" | "Prefer not to say"
                  )
                }
                className="w-full px-3.5 py-2.5 rounded-xl border border-brand-border bg-brand-surface text-sm"
              >
                <option value="Prefer not to say">Prefer not to say</option>
                <option value="Female">Female</option>
                <option value="Male">Male</option>
                <option value="Other">Other</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-brand-muted mb-1">
                10-Digit Mobile Number *
              </label>
              <input
                type="tel"
                required
                pattern="[6-9][0-9]{9}"
                value={contactPhone}
                onChange={(e) => setContactPhone(e.target.value)}
                placeholder="98XXXXXXXX"
                className="w-full px-3.5 py-2.5 rounded-xl border border-brand-border bg-brand-surface text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-brand-muted mb-1">
                Email (Optional)
              </label>
              <input
                type="email"
                value={contactEmail}
                onChange={(e) => setContactEmail(e.target.value)}
                placeholder="name@example.com"
                className="w-full px-3.5 py-2.5 rounded-xl border border-brand-border bg-brand-surface text-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-brand-muted mb-1">
                Prescription Reference (PDF/Image Filename)
                {activeService?.requiresPrescription ? " *" : ""}
              </label>
              <input
                type="file"
                accept=".pdf,.png,.jpg,.jpeg,.webp"
                onChange={(e) =>
                  setPrescriptionFileName(e.target.files?.[0]?.name || "")
                }
                className="w-full text-xs text-brand-muted file:mr-3 file:py-2 file:px-3 file:rounded-lg file:border-0 file:bg-brand-green-light file:text-brand-green file:font-bold"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-brand-muted mb-1">
                Clinical Notes / Allergies
              </label>
              <input
                type="text"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Known drug allergies, mobility notes, etc."
                className="w-full px-3.5 py-2.5 rounded-xl border border-brand-border bg-brand-surface text-sm"
              />
            </div>
          </div>
        </section>

        {/* Step 3: Address & Schedule */}
        <section className="bg-white rounded-2xl border border-brand-border p-5 sm:p-6 space-y-4">
          <h2 className="text-lg font-extrabold text-brand-ink">3. Address & Visit Schedule</h2>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            {[
              { id: "HOME_VISIT", label: "Home Visit (Patna)" },
              { id: "TELE_CONSULT", label: "Video Tele-Consult" },
              { id: "EMERGENCY_COORDINATION", label: "Vaidya 24 Coordination" },
            ].map((mode) => (
              <button
                key={mode.id}
                type="button"
                onClick={() =>
                  setServiceLocationType(
                    mode.id as "HOME_VISIT" | "TELE_CONSULT" | "EMERGENCY_COORDINATION"
                  )
                }
                className={`py-3 px-3 rounded-xl border text-xs font-bold transition-colors ${
                  serviceLocationType === mode.id
                    ? "bg-brand-green text-white border-brand-green"
                    : "bg-brand-surface text-brand-ink border-brand-border"
                }`}
              >
                {mode.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-brand-muted mb-1.5">
                Appointment Date
              </label>
              <input
                type="date"
                required
                value={appointmentDate}
                min={new Date().toISOString().slice(0, 10)}
                onChange={(e) => setAppointmentDate(e.target.value)}
                className="w-full px-3.5 py-3 rounded-xl border border-brand-border bg-brand-surface text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-brand-muted mb-1.5">
                Preferred Time Slot
              </label>
              <select
                value={appointmentTime}
                onChange={(e) => setAppointmentTime(e.target.value)}
                className="w-full px-3.5 py-3 rounded-xl border border-brand-border bg-brand-surface text-sm"
              >
                {TIME_SLOTS.map((slot) => (
                  <option key={slot} value={slot}>
                    {slot}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-xs font-bold text-brand-muted mb-1">
                Service Address {serviceLocationType === "HOME_VISIT" ? "*" : "(Optional)"}
              </label>
              <input
                type="text"
                required={serviceLocationType === "HOME_VISIT"}
                value={addressLine}
                onChange={(e) => setAddressLine(e.target.value)}
                placeholder="House/Flat No., Road/Colony, Locality"
                className="w-full px-3.5 py-2.5 rounded-xl border border-brand-border bg-brand-surface text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-brand-muted mb-1">Pincode</label>
              <input
                type="text"
                pattern="\d{6}"
                value={pincode}
                onChange={(e) => setPincode(e.target.value)}
                placeholder="800002"
                className="w-full px-3.5 py-2.5 rounded-xl border border-brand-border bg-brand-surface text-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-brand-muted mb-1">City</label>
              <input
                type="text"
                required
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-brand-border bg-brand-surface text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-brand-muted mb-1">
                Nearby Landmark
              </label>
              <input
                type="text"
                value={landmark}
                onChange={(e) => setLandmark(e.target.value)}
                placeholder="Near temple / school / chowk"
                className="w-full px-3.5 py-2.5 rounded-xl border border-brand-border bg-brand-surface text-sm"
              />
            </div>
          </div>
        </section>

        {/* Step 4: Payment & Consent */}
        <section className="bg-white rounded-2xl border border-brand-border p-5 sm:p-6 space-y-4">
          <h2 className="text-lg font-extrabold text-brand-ink">4. Payment & Consent</h2>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <button
              type="button"
              onClick={() => setPaymentMethod("PENDING")}
              className={`p-3.5 rounded-xl border text-left text-xs space-y-1 ${
                paymentMethod === "PENDING"
                  ? "border-brand-green bg-brand-green-light/60"
                  : "border-brand-border bg-brand-surface"
              }`}
            >
              <p className="font-bold text-brand-ink">Confirm with Coordinator</p>
              <p className="text-brand-muted">Verify final rate before payment</p>
            </button>
            <button
              type="button"
              onClick={() => setPaymentMethod("UPI_ON_VISIT")}
              className={`p-3.5 rounded-xl border text-left text-xs space-y-1 ${
                paymentMethod === "UPI_ON_VISIT"
                  ? "border-brand-green bg-brand-green-light/60"
                  : "border-brand-border bg-brand-surface"
              }`}
            >
              <p className="font-bold text-brand-ink">UPI / Cash on Visit</p>
              <p className="text-brand-muted">Pay after verified service delivery</p>
            </button>
            <button
              type="button"
              onClick={() => setPaymentMethod("RAZORPAY")}
              className={`p-3.5 rounded-xl border text-left text-xs space-y-1 ${
                paymentMethod === "RAZORPAY"
                  ? "border-brand-green bg-brand-green-light/60"
                  : "border-brand-border bg-brand-surface"
              }`}
            >
              <p className="font-bold text-brand-ink inline-flex items-center gap-1">
                <CreditCard className="w-3.5 h-3.5" />
                Razorpay Online
              </p>
              <p className="text-amber-800">
                {razorpayEnabled ? "Active" : "Gateway disabled until KYC"}
              </p>
            </button>
          </div>

          <label className="flex items-start gap-2.5 text-xs text-brand-muted cursor-pointer pt-1">
            <input
              type="checkbox"
              checked={consentAccepted}
              onChange={(e) => setConsentAccepted(e.target.checked)}
              className="mt-0.5 rounded border-brand-border text-brand-green"
            />
            <span>
              I consent to SARWAJAN VAIDYACARE HEALTH PRIVATE LIMITED processing my health and
              contact details for care coordination under the{" "}
              <Link href="/privacy-policy" className="underline font-semibold text-brand-green">
                Privacy Policy (DPDP Act 2023)
              </Link>{" "}
              and{" "}
              <Link
                href="/cancellation-refund-policy"
                className="underline font-semibold text-brand-green"
              >
                Cancellation & Refund Policy
              </Link>
              .
            </span>
          </label>
        </section>
      </div>

      {/* Summary Sidebar */}
      <aside className="lg:col-span-4 space-y-4">
        <div className="bg-white rounded-2xl border border-brand-border p-5 sm:p-6 shadow-sm sticky top-24 space-y-5">
          <h3 className="text-lg font-extrabold text-brand-ink">Booking Summary</h3>

          <div className="space-y-2 text-sm border-b border-brand-border pb-4">
            <div className="flex justify-between gap-2">
              <span className="text-brand-muted">Selected Item</span>
              <span className="font-bold text-brand-ink text-right">
                {bookingMode === "SERVICE" ? activeService?.name : activePackage?.name}
              </span>
            </div>
            <div className="flex justify-between gap-2">
              <span className="text-brand-muted">Base Rate</span>
              <span className="font-bold text-brand-ink">
                {bookingMode === "SERVICE" && activeService
                  ? formatServicePrice(activeService)
                  : quotedAmountInr !== null
                    ? `₹${quotedAmountInr}`
                    : "Pending Quote"}
              </span>
            </div>
            {discountResult && discountResult.discountAmountInr > 0 && (
              <div className="flex justify-between gap-2 text-emerald-700">
                <span>Discount ({discountResult.appliedCode})</span>
                <span className="font-bold">-₹{discountResult.discountAmountInr}</span>
              </div>
            )}
            <div className="flex justify-between gap-2 pt-2 border-t border-brand-border text-base">
              <span className="font-extrabold text-brand-ink">Estimated Total</span>
              <span className="font-extrabold text-brand-green">
                {finalAmountInr !== null ? `₹${finalAmountInr}` : "Pending Verification"}
              </span>
            </div>
          </div>

          <div className="space-y-2">
            <label className="block text-xs font-bold text-brand-muted">Promo Code</label>
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Tag className="w-3.5 h-3.5 text-brand-muted absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={discountCode}
                  onChange={(e) => setDiscountCode(e.target.value.toUpperCase())}
                  placeholder="VAIDYA10"
                  className="w-full pl-8 pr-3 py-2 rounded-xl border border-brand-border bg-brand-surface text-xs font-mono uppercase"
                />
              </div>
              <button
                type="button"
                onClick={handleApplyDiscount}
                className="px-3.5 py-2 rounded-xl border border-brand-green text-brand-green font-bold text-xs hover:bg-brand-green-light"
              >
                Apply
              </button>
            </div>
            {discountResult?.message && (
              <p className="text-[11px] font-semibold text-brand-teal">{discountResult.message}</p>
            )}
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 rounded-xl p-3 text-xs font-semibold text-red-700">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-3.5 rounded-xl bg-brand-green text-white font-extrabold text-sm hover:bg-brand-green-dark disabled:opacity-60 transition-colors"
          >
            {submitting ? "Submitting Request..." : "Confirm Booking Request"}
          </button>

          <div className="flex items-center gap-2 text-[11px] text-brand-muted justify-center">
            <Lock className="w-3.5 h-3.5 text-brand-teal" />
            <span>Protected booking workflow · No hidden charges</span>
          </div>
          <div className="flex items-center gap-2 text-[11px] text-brand-muted justify-center">
            <ShieldCheck className="w-3.5 h-3.5 text-brand-green" />
            <span>SARWAJAN VAIDYACARE HEALTH PRIVATE LIMITED</span>
          </div>
        </div>
      </aside>
    </form>
  );
}

