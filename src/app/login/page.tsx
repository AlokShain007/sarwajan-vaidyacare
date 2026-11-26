"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Lock, UserPlus } from "lucide-react";
import { assetPath } from "@/lib/assets";

export default function LoginPage() {
  const router = useRouter();
  const [tab, setTab] = useState<"LOGIN" | "REGISTER">("LOGIN");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Login fields
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");

  // Registration fields
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [city, setCity] = useState("Patna");
  const [address, setAddress] = useState("");
  const [pincode, setPincode] = useState("");

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: loginEmail, password: loginPassword }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Login failed.");
      } else {
        router.push(data.user.role === "ADMIN" ? "/admin" : "/bookings");
        router.refresh();
      }
    } catch {
      setError("Network error while logging in.");
    } finally {
      setLoading(false);
    }
  }

  async function handleRegister(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, phone, password, city, address, pincode }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Registration failed.");
      } else {
        router.push("/bookings");
        router.refresh();
      }
    } catch {
      setError("Network error while creating account.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-lg mx-auto px-4 sm:px-6 py-12">
      <div className="bg-white rounded-3xl border border-brand-border p-6 sm:p-8 shadow-sm space-y-6">
        <div className="text-center space-y-2">
          <div className="logo-surface inline-block rounded-xl px-3 py-1.5">
            <Image
              src={assetPath("/images/vaidya24-logo-horizontal.png")}
              alt="वैद्य 24 — Sarwajan VaidyaCare"
              width={160}
              height={64}
              className="mx-auto h-12 w-auto object-contain"
            />
          </div>
          <p className="text-xs font-bold uppercase tracking-widest text-brand-teal">
            Sarwajan VaidyaCare Portal
          </p>
          <h1 className="text-2xl font-extrabold text-brand-ink">
            {tab === "LOGIN" ? "Sign In to Your Account" : "Create Patient Account"}
          </h1>
        </div>

        <div className="grid grid-cols-2 rounded-xl bg-brand-surface p-1 border border-brand-border">
          <button
            type="button"
            onClick={() => {
              setTab("LOGIN");
              setError(null);
            }}
            className={`py-2.5 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 ${
              tab === "LOGIN" ? "bg-brand-green text-white" : "text-brand-muted"
            }`}
          >
            <Lock className="w-3.5 h-3.5" />
            Login
          </button>
          <button
            type="button"
            onClick={() => {
              setTab("REGISTER");
              setError(null);
            }}
            className={`py-2.5 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 ${
              tab === "REGISTER" ? "bg-brand-green text-white" : "text-brand-muted"
            }`}
          >
            <UserPlus className="w-3.5 h-3.5" />
            Register
          </button>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 rounded-xl p-3 text-xs font-semibold text-red-700">
            {error}
          </div>
        )}

        {tab === "LOGIN" ? (
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-brand-muted mb-1">
                Email Address
              </label>
              <input
                type="email"
                required
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full px-3.5 py-3 rounded-xl border border-brand-border bg-brand-surface text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-brand-muted mb-1">Password</label>
              <input
                type="password"
                required
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-3.5 py-3 rounded-xl border border-brand-border bg-brand-surface text-sm"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 rounded-xl bg-brand-green text-white font-extrabold text-sm hover:bg-brand-green-dark disabled:opacity-60"
            >
              {loading ? "Signing In..." : "Sign In"}
            </button>
          </form>
        ) : (
          <form onSubmit={handleRegister} className="space-y-3.5">
            <div>
              <label className="block text-xs font-bold text-brand-muted mb-1">Full Name *</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-brand-border bg-brand-surface text-sm"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-brand-muted mb-1">Email *</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-brand-border bg-brand-surface text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-brand-muted mb-1">
                  Mobile (10 digits) *
                </label>
                <input
                  type="tel"
                  required
                  pattern="[6-9][0-9]{9}"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-brand-border bg-brand-surface text-sm"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-bold text-brand-muted mb-1">
                Password (min 8 chars) *
              </label>
              <input
                type="password"
                required
                minLength={8}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-brand-border bg-brand-surface text-sm"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-brand-muted mb-1">City</label>
                <input
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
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
            <div>
              <label className="block text-xs font-bold text-brand-muted mb-1">
                Address (Optional)
              </label>
              <input
                type="text"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-brand-border bg-brand-surface text-sm"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 rounded-xl bg-brand-green text-white font-extrabold text-sm hover:bg-brand-green-dark disabled:opacity-60"
            >
              {loading ? "Creating Account..." : "Create Account"}
            </button>
          </form>
        )}

        <p className="text-xs text-center text-brand-muted">
          Booked as a guest?{" "}
          <Link href="/bookings" className="text-brand-green font-bold underline">
            Track by Booking ID
          </Link>
        </p>
      </div>
    </div>
  );
}

