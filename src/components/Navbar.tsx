"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  CalendarCheck,
  CalendarPlus,
  Home,
  LayoutDashboard,
  Menu,
  PhoneCall,
  Stethoscope,
  User,
  X,
} from "lucide-react";
import { assetPath } from "@/lib/assets";
import { ThemeSwitcher } from "./ThemeSwitcher";

interface SessionUser {
  id: string;
  name: string;
  role: "CUSTOMER" | "STAFF" | "ADMIN";
}

const DESKTOP_LINKS = [
  { href: "/services", label: "Services" },
  { href: "/home-healthcare", label: "Home Care" },
  { href: "/doctor-consultation", label: "Doctors" },
  { href: "/ayurvedic-wellness", label: "Ayurveda" },
  { href: "/elderly-care", label: "Elder Care" },
  { href: "/pricing", label: "Pricing" },
  { href: "/about", label: "About" },
];

export function Navbar() {
  const pathname = usePathname();
  const [user, setUser] = useState<SessionUser | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    if (process.env.NEXT_PUBLIC_VIEW_ONLY === "true") return;
    let active = true;
    fetch("/api/auth/me")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (active && data?.user) setUser(data.user);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [pathname]);

  return (
    <>
      <div className="bg-brand-green-dark text-white text-xs py-1.5 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <p className="font-medium">
            SARWAJAN VAIDYACARE HEALTH PRIVATE LIMITED · Patna, Bihar
          </p>
          <div className="flex items-center gap-4">
            <Link
              href="/emergency-assistance"
              className="inline-flex items-center gap-1 font-semibold text-amber-200 hover:text-white transition-colors"
            >
              <PhoneCall className="w-3.5 h-3.5" />
              Medical Emergency? Call 112 / 108
            </Link>
          </div>
        </div>
      </div>

      {process.env.NEXT_PUBLIC_VIEW_ONLY === "true" && (
        <div className="bg-amber-100 border-b border-amber-300 text-amber-950 text-xs py-1.5 px-4 text-center font-semibold">
          Static View-Only Preview (GitHub Pages) — Interactive booking submissions, login, and
          admin database updates require Vercel + PostgreSQL deployment.
        </div>
      )}

      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-brand-border shadow-sm">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 h-16 sm:h-[72px] flex items-center justify-between gap-3">
          <Link href="/" className="flex items-center gap-2.5 shrink-0 min-w-0">
            <div className="logo-surface rounded-xl px-1.5 py-0.5 shrink-0">
              <Image
                src={assetPath("/images/vaidya24-logo-horizontal.png")}
                alt="वैद्य 24 — Emergency Response | Elder Care | Bihar"
                width={200}
                height={74}
                priority
                className="h-10 sm:h-11 w-auto object-contain"
              />
            </div>
            <div className="hidden sm:flex flex-col leading-tight border-l border-brand-border pl-2.5 whitespace-nowrap">
              <span className="text-xs 2xl:text-sm font-extrabold text-brand-ink tracking-tight">
                SARWAJAN VAIDYACARE
              </span>
              <span className="text-[9px] 2xl:text-[10px] font-bold text-brand-teal tracking-wider uppercase">
                Health Private Limited
              </span>
            </div>
          </Link>

          <nav className="hidden xl:flex items-center gap-1 text-[13px] font-semibold text-brand-ink">
            {DESKTOP_LINKS.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`whitespace-nowrap px-2.5 py-1.5 rounded-lg transition-colors ${
                    active
                      ? "bg-brand-green-light text-brand-green font-bold"
                      : "hover:bg-brand-surface hover:text-brand-green"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="hidden md:flex items-center gap-2 shrink-0">
            <ThemeSwitcher />
            <Link
              href="/bookings"
              className={`whitespace-nowrap px-2.5 py-2 text-[13px] font-semibold rounded-lg transition-colors ${
                pathname === "/bookings"
                  ? "bg-brand-green-light text-brand-green font-bold"
                  : "text-brand-ink hover:bg-brand-surface hover:text-brand-green"
              }`}
            >
              Bookings
            </Link>
            {user?.role === "ADMIN" && (
              <Link
                href="/admin"
                className="whitespace-nowrap inline-flex items-center gap-1.5 px-2.5 py-2 text-[13px] font-semibold rounded-lg bg-brand-green-light text-brand-green border border-brand-border"
              >
                <LayoutDashboard className="w-3.5 h-3.5" />
                Admin
              </Link>
            )}
            <Link
              href={user ? "/bookings" : "/login"}
              className="whitespace-nowrap inline-flex items-center gap-1.5 px-3 py-2 text-[13px] font-semibold rounded-xl border border-brand-border hover:bg-brand-surface transition-colors"
            >
              <User className="w-3.5 h-3.5 text-brand-teal shrink-0" />
              <span>{user ? user.name.split(" ")[0] : "Login"}</span>
            </Link>
            <Link
              href="/book"
              className="whitespace-nowrap inline-flex items-center gap-1.5 px-3.5 py-2 text-[13px] font-bold rounded-xl bg-brand-green text-white hover:bg-brand-green-dark transition-colors shadow-sm"
            >
              <CalendarPlus className="w-3.5 h-3.5 shrink-0" />
              <span>Book Care</span>
            </Link>
          </div>

          <div className="flex xl:hidden items-center gap-2 shrink-0">
            <div className="md:hidden">
              <ThemeSwitcher compact />
            </div>
            <button
              type="button"
              onClick={() => setDrawerOpen((v) => !v)}
              aria-label="Toggle navigation menu"
              className="inline-flex items-center justify-center w-10 h-10 rounded-xl border border-brand-border text-brand-ink hover:bg-brand-surface"
            >
              {drawerOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {drawerOpen && (
          <div className="xl:hidden border-t border-brand-border bg-white px-4 py-4 space-y-2 shadow-lg">
            <div className="grid grid-cols-2 gap-2">
              {[
                { href: "/", label: "Home" },
                { href: "/services", label: "All Services" },
                { href: "/home-healthcare", label: "Home Healthcare" },
                { href: "/doctor-consultation", label: "Doctor Consult" },
                { href: "/ayurvedic-wellness", label: "Ayurvedic Care" },
                { href: "/elderly-care", label: "Vaidya 24 Elder" },
                { href: "/emergency-assistance", label: "Emergency Support" },
                { href: "/pricing", label: "Packages & Pricing" },
                { href: "/about", label: "About Us" },
                { href: "/faq", label: "FAQs" },
                { href: "/contact", label: "Contact" },
                { href: user ? "/bookings" : "/login", label: user ? "My Bookings" : "Login / Register" },
              ].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setDrawerOpen(false)}
                  className="px-3 py-2.5 rounded-lg text-sm font-semibold bg-brand-surface text-brand-ink hover:bg-brand-green-light"
                >
                  {link.label}
                </Link>
              ))}
            </div>
            <div className="pt-2 flex gap-2">
              <Link
                href="/book"
                onClick={() => setDrawerOpen(false)}
                className="flex-1 text-center py-3 rounded-xl bg-brand-green text-white font-bold text-sm"
              >
                Book a Service
              </Link>
              {user?.role === "ADMIN" && (
                <Link
                  href="/admin"
                  onClick={() => setDrawerOpen(false)}
                  className="px-4 py-3 rounded-xl bg-brand-teal text-white font-bold text-sm"
                >
                  Admin
                </Link>
              )}
            </div>
          </div>
        )}
      </header>

      {/* Mobile app-like bottom navigation bar */}
      <nav
        aria-label="Mobile navigation"
        className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-brand-border shadow-[0_-4px_16px_rgba(19,42,35,0.08)] pb-safe"
      >
        <div className="grid grid-cols-5 h-14">
          {[
            { href: "/", label: "Home", icon: Home },
            { href: "/services", label: "Services", icon: Stethoscope },
            { href: "/book", label: "Book", icon: CalendarPlus },
            { href: "/bookings", label: "Bookings", icon: CalendarCheck },
            { href: user?.role === "ADMIN" ? "/admin" : user ? "/bookings" : "/login", label: user?.role === "ADMIN" ? "Admin" : "Account", icon: User },
          ].map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;
            return (
              <Link
                key={item.label}
                href={item.href}
                className={`flex flex-col items-center justify-center gap-0.5 text-[11px] font-semibold transition-colors ${
                  active ? "text-brand-green" : "text-brand-muted"
                }`}
              >
                <Icon className={`w-5 h-5 ${active ? "stroke-[2.4]" : "stroke-[1.9]"}`} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </>
  );
}

