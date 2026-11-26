"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { Bell, CalendarClock, LogOut, Search, XCircle } from "lucide-react";
import type { StoredBooking, StoredNotification } from "@/lib/store";

interface AuthUser {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: string;
  city: string;
}

export default function MyBookingsPage() {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [notifications, setNotifications] = useState<StoredNotification[]>([]);
  const [bookings, setBookings] = useState<StoredBooking[]>([]);
  const [loading, setLoading] = useState(true);

  // Guest tracker state
  const [lookupCode, setLookupCode] = useState("");
  const [lookupPhone, setLookupPhone] = useState("");
  const [lookupMsg, setLookupMsg] = useState<string | null>(null);

  // Action modal / inline forms
  const [activeActionId, setActiveActionId] = useState<string | null>(null);
  const [actionMode, setActionMode] = useState<"CANCEL" | "RESCHEDULE" | null>(null);
  const [cancelReason, setCancelReason] = useState("");
  const [reschedDate, setReschedDate] = useState("");
  const [reschedTime, setReschedTime] = useState("09:00 AM – 11:00 AM");
  const [feedback, setFeedback] = useState<string | null>(null);

  const loadAuthenticatedData = useCallback(async () => {
    setLoading(true);
    try {
      const meRes = await fetch("/api/auth/me");
      const meData = await meRes.json();
      setUser(meData.user || null);
      setNotifications(meData.notifications || []);

      if (meData.user) {
        const bRes = await fetch("/api/bookings");
        if (bRes.ok) {
          const bData = await bRes.json();
          setBookings(bData.bookings || []);
        }
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const codeParam = params.get("code");
    const phoneParam = params.get("phone");
    if (codeParam) setLookupCode(codeParam);
    if (phoneParam) setLookupPhone(phoneParam);

    loadAuthenticatedData().then(async () => {
      if (codeParam && phoneParam) {
        const r = await fetch(
          `/api/bookings/${encodeURIComponent(codeParam)}?phone=${encodeURIComponent(phoneParam)}`
        );
        if (r.ok) {
          const d = await r.json();
          if (d.booking) {
            setBookings((prev) =>
              prev.some((x) => x.id === d.booking.id) ? prev : [d.booking, ...prev]
            );
          }
        }
      }
    });
  }, [loadAuthenticatedData]);

  async function handleGuestLookup(e: React.FormEvent) {
    e.preventDefault();
    setLookupMsg(null);
    const res = await fetch(
      `/api/bookings/${encodeURIComponent(lookupCode.trim())}?phone=${encodeURIComponent(
        lookupPhone.trim()
      )}`
    );
    const data = await res.json();
    if (!res.ok) {
      setLookupMsg(data.error || "Booking not found.");
    } else if (data.booking) {
      setBookings((prev) =>
        prev.some((b) => b.id === data.booking.id) ? prev : [data.booking, ...prev]
      );
      setLookupMsg(null);
    }
  }

  async function handleBookingAction(booking: StoredBooking) {
    setFeedback(null);
    const payload =
      actionMode === "CANCEL"
        ? {
            action: "REQUEST_CANCEL",
            cancellationReason: cancelReason || "Requested by customer",
            verifyPhone: lookupPhone || booking.contactPhone,
          }
        : {
            action: "REQUEST_RESCHEDULE",
            rescheduleRequestedDate: reschedDate,
            rescheduleRequestedTime: reschedTime,
            verifyPhone: lookupPhone || booking.contactPhone,
          };

    const res = await fetch(`/api/bookings/${booking.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    if (!res.ok) {
      setFeedback(data.error || "Could not update booking.");
    } else {
      setBookings((prev) => prev.map((b) => (b.id === booking.id ? data.booking : b)));
      setActiveActionId(null);
      setActionMode(null);
      setFeedback(`Updated booking ${booking.bookingCode}.`);
    }
  }

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    setUser(null);
    setBookings([]);
    setNotifications([]);
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-brand-teal">
            Patient & Family Portal
          </p>
          <h1 className="text-3xl font-extrabold text-brand-ink">My Bookings</h1>
        </div>
        <div className="flex items-center gap-3">
          {user ? (
            <>
              {user.role === "ADMIN" && (
                <Link
                  href="/admin"
                  className="px-4 py-2 rounded-xl bg-brand-teal text-white text-xs font-bold"
                >
                  Open Admin Dashboard
                </Link>
              )}
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-brand-border text-xs font-bold text-brand-ink hover:bg-white"
              >
                <LogOut className="w-3.5 h-3.5" />
                Sign Out ({user.name.split(" ")[0]})
              </button>
            </>
          ) : (
            <Link
              href="/login"
              className="px-4 py-2.5 rounded-xl bg-brand-green text-white text-xs font-bold"
            >
              Sign In / Register
            </Link>
          )}
        </div>
      </div>

      {/* Guest Booking Tracker */}
      <form
        onSubmit={handleGuestLookup}
        className="bg-white rounded-2xl border border-brand-border p-5 grid grid-cols-1 sm:grid-cols-12 gap-3 items-end"
      >
        <div className="sm:col-span-5">
          <label className="block text-xs font-bold text-brand-muted mb-1">
            Track by Booking ID
          </label>
          <input
            type="text"
            required
            value={lookupCode}
            onChange={(e) => setLookupCode(e.target.value)}
            placeholder="SVC-20261126-XXXX"
            className="w-full px-3.5 py-2.5 rounded-xl border border-brand-border bg-brand-surface text-sm font-mono"
          />
        </div>
        <div className="sm:col-span-4">
          <label className="block text-xs font-bold text-brand-muted mb-1">
            Registered Mobile (10 digits)
          </label>
          <input
            type="tel"
            required
            pattern="[6-9][0-9]{9}"
            value={lookupPhone}
            onChange={(e) => setLookupPhone(e.target.value)}
            placeholder="98XXXXXXXX"
            className="w-full px-3.5 py-2.5 rounded-xl border border-brand-border bg-brand-surface text-sm"
          />
        </div>
        <div className="sm:col-span-3">
          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-xl bg-brand-green text-white text-sm font-bold hover:bg-brand-green-dark"
          >
            <Search className="w-4 h-4" />
            Find Booking
          </button>
        </div>
        {lookupMsg && (
          <p className="sm:col-span-12 text-xs font-semibold text-red-700">{lookupMsg}</p>
        )}
      </form>

      {feedback && (
        <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-3.5 text-sm font-semibold text-emerald-900">
          {feedback}
        </div>
      )}

      {/* Notifications */}
      {notifications.length > 0 && (
        <section className="bg-white rounded-2xl border border-brand-border p-5 space-y-3">
          <div className="flex items-center gap-2 text-brand-green">
            <Bell className="w-4 h-4" />
            <h2 className="text-sm font-extrabold uppercase tracking-wide">Notifications</h2>
          </div>
          <div className="space-y-2">
            {notifications.slice(0, 5).map((n) => (
              <div
                key={n.id}
                className="bg-brand-surface rounded-xl border border-brand-border p-3 text-xs"
              >
                <p className="font-bold text-brand-ink">{n.title}</p>
                <p className="text-brand-muted mt-0.5">{n.message}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Booking List */}
      {loading ? (
        <p className="text-sm text-brand-muted">Loading bookings...</p>
      ) : bookings.length === 0 ? (
        <div className="bg-white rounded-2xl border border-brand-border p-10 text-center space-y-3">
          <p className="text-base font-bold text-brand-ink">No bookings loaded yet</p>
          <p className="text-sm text-brand-muted">
            Sign in to view your appointment history, or track a guest booking above.
          </p>
          <Link
            href="/book"
            className="inline-block px-5 py-2.5 rounded-xl bg-brand-green text-white text-sm font-bold"
          >
            Book a Service
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {bookings.map((b) => (
            <div
              key={b.id}
              className="bg-white rounded-2xl border border-brand-border p-5 shadow-sm space-y-4"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <span className="font-mono text-xs font-bold text-brand-teal bg-brand-teal-light/60 px-2.5 py-1 rounded-full">
                    {b.bookingCode}
                  </span>
                  <h3 className="text-lg font-extrabold text-brand-ink mt-2">
                    {b.serviceNameSnapshot}
                  </h3>
                  <p className="text-xs text-brand-muted">
                    Patient: {b.patientName} · {b.appointmentDate} ({b.appointmentTime}) ·{" "}
                    {b.city}
                  </p>
                </div>
                <div className="text-right space-y-1">
                  <span className="inline-block text-xs font-bold px-3 py-1 rounded-full bg-brand-green-light text-brand-green">
                    {b.bookingStatus}
                  </span>
                  <p className="text-xs text-brand-muted">
                    Payment: <strong>{b.paymentStatus}</strong>
                  </p>
                  <p className="text-sm font-extrabold text-brand-ink">
                    {b.finalAmountInr !== null ? `₹${b.finalAmountInr}` : "Pending Quote"}
                  </p>
                </div>
              </div>

              {!["CANCELLED", "COMPLETED"].includes(b.bookingStatus) && (
                <div className="flex flex-wrap gap-2 pt-2 border-t border-brand-border/70">
                  <button
                    type="button"
                    onClick={() => {
                      setActiveActionId(b.id);
                      setActionMode("RESCHEDULE");
                      setReschedDate(b.appointmentDate);
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-brand-border text-xs font-bold text-brand-ink hover:bg-brand-surface"
                  >
                    <CalendarClock className="w-3.5 h-3.5 text-brand-teal" />
                    Request Reschedule
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveActionId(b.id);
                      setActionMode("CANCEL");
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-red-200 text-xs font-bold text-red-700 hover:bg-red-50"
                  >
                    <XCircle className="w-3.5 h-3.5" />
                    Request Cancellation
                  </button>
                </div>
              )}

              {activeActionId === b.id && actionMode === "CANCEL" && (
                <div className="bg-red-50 border border-red-200 rounded-xl p-4 space-y-3">
                  <label className="block text-xs font-bold text-red-900">
                    Reason for Cancellation
                  </label>
                  <input
                    type="text"
                    value={cancelReason}
                    onChange={(e) => setCancelReason(e.target.value)}
                    placeholder="Optional reason"
                    className="w-full px-3 py-2 rounded-lg border border-red-200 bg-white text-xs"
                  />
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => handleBookingAction(b)}
                      className="px-4 py-2 rounded-lg bg-red-700 text-white text-xs font-bold"
                    >
                      Submit Cancellation Request
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveActionId(null)}
                      className="px-4 py-2 rounded-lg bg-white border border-brand-border text-xs font-bold"
                    >
                      Close
                    </button>
                  </div>
                </div>
              )}

              {activeActionId === b.id && actionMode === "RESCHEDULE" && (
                <div className="bg-brand-surface border border-brand-border rounded-xl p-4 space-y-3">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-brand-muted mb-1">
                        Requested New Date
                      </label>
                      <input
                        type="date"
                        value={reschedDate}
                        onChange={(e) => setReschedDate(e.target.value)}
                        className="w-full px-3 py-2 rounded-lg border border-brand-border bg-white text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-brand-muted mb-1">
                        Requested Time Slot
                      </label>
                      <input
                        type="text"
                        value={reschedTime}
                        onChange={(e) => setReschedTime(e.target.value)}
                        className="w-full px-3 py-2 rounded-lg border border-brand-border bg-white text-xs"
                      />
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => handleBookingAction(b)}
                      className="px-4 py-2 rounded-lg bg-brand-green text-white text-xs font-bold"
                    >
                      Submit Reschedule Request
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveActionId(null)}
                      className="px-4 py-2 rounded-lg bg-white border border-brand-border text-xs font-bold"
                    >
                      Close
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

