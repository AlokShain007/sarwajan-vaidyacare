"use client";

import React, { useEffect, useMemo, useState } from "react";
import { Search } from "lucide-react";
import {
  getServicePatientOptions,
  PATIENT_SELECTION_OPTIONS,
  type CareModuleType,
  type PatientSelectionOption,
  type SeedCategory,
  type SeedService,
} from "@/lib/seed-data";
import { ServiceCard } from "./ServiceCard";

const MODULE_TABS: { value: "ALL" | CareModuleType; label: string }[] = [
  { value: "ALL", label: "All Modules" },
  { value: "HOME_HEALTHCARE", label: "Home Healthcare" },
  { value: "DOCTOR_CONSULTATION", label: "Doctor Consultation" },
  { value: "AYURVEDIC_WELLNESS", label: "Ayurvedic & Wellness" },
  { value: "ELDERLY_CARE", label: "Vaidya 24 Elderly Care" },
  { value: "EMERGENCY_ASSISTANCE", label: "Emergency Support" },
];

export function ServicesCatalogClient({
  services,
}: {
  services: (SeedService & { category: SeedCategory })[];
}) {
  const [query, setQuery] = useState("");
  const [activeModule, setActiveModule] = useState<"ALL" | CareModuleType>("ALL");
  const [activeCategoryId, setActiveCategoryId] = useState<string>("ALL");
  const [patientFilter, setPatientFilter] = useState<PatientSelectionOption>("All");

  useEffect(() => {
    const sp = new URLSearchParams(window.location.search);
    const catSlug = sp.get("category");
    if (catSlug) {
      const matched = services.find((s) => s.category.slug === catSlug);
      if (matched) {
        setActiveModule(matched.category.moduleType);
        setActiveCategoryId(matched.category.id);
      }
    }
  }, [services]);

  const categories = useMemo(() => {
    const map = new Map<string, SeedCategory>();
    for (const s of services) {
      if (activeModule === "ALL" || s.category.moduleType === activeModule) {
        map.set(s.category.id, s.category);
      }
    }
    return Array.from(map.values()).sort((a, b) => a.displayOrder - b.displayOrder);
  }, [services, activeModule]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return services.filter((s) => {
      const matchesModule =
        activeModule === "ALL" || s.category.moduleType === activeModule;
      const matchesCategory =
        activeCategoryId === "ALL" || s.categoryId === activeCategoryId;
      const matchesPatient =
        patientFilter === "All" ||
        getServicePatientOptions(s).includes(patientFilter) ||
        getServicePatientOptions(s).includes("All");
      const matchesQuery =
        !q ||
        s.name.toLowerCase().includes(q) ||
        s.shortDescription.toLowerCase().includes(q) ||
        s.category.name.toLowerCase().includes(q);
      return matchesModule && matchesCategory && matchesPatient && matchesQuery;
    });
  }, [services, query, activeModule, activeCategoryId, patientFilter]);

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl border border-brand-border p-4 space-y-4">
        <div className="relative">
          <Search className="w-4 h-4 text-brand-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by service name, procedure, or category (e.g., Vaccination, IV Drip, CBC, ECG, Wound)..."
            className="w-full pl-10 pr-4 py-3 rounded-xl border border-brand-border bg-brand-surface text-sm focus:outline-none focus:border-brand-green"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {MODULE_TABS.map((tab) => (
            <button
              key={tab.value}
              type="button"
              onClick={() => {
                setActiveModule(tab.value);
                setActiveCategoryId("ALL");
              }}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-colors ${
                activeModule === tab.value
                  ? "bg-brand-green text-white"
                  : "bg-brand-surface text-brand-ink border border-brand-border hover:bg-brand-green-light"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-brand-border/70">
          <span className="text-[11px] font-bold uppercase tracking-wider text-brand-muted mr-1">
            Category:
          </span>
          <button
            type="button"
            onClick={() => setActiveCategoryId("ALL")}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
              activeCategoryId === "ALL"
                ? "bg-brand-teal text-white"
                : "bg-brand-surface text-brand-ink border border-brand-border hover:bg-brand-teal-light/50"
            }`}
          >
            All Categories
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveCategoryId(cat.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                activeCategoryId === cat.id
                  ? "bg-brand-teal text-white"
                  : "bg-brand-surface text-brand-ink border border-brand-border hover:bg-brand-teal-light/50"
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-brand-border/70">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-brand-muted mr-1">
              Patient:
            </span>
            {PATIENT_SELECTION_OPTIONS.map((opt) => (
              <button
                key={opt}
                type="button"
                onClick={() => setPatientFilter(opt)}
                className={`px-3 py-1 rounded-full text-xs font-semibold transition-colors ${
                  patientFilter === opt
                    ? "bg-brand-ink text-white"
                    : "bg-brand-surface text-brand-muted border border-brand-border hover:text-brand-ink"
                }`}
              >
                {opt}
              </button>
            ))}
          </div>
          <p className="text-xs font-semibold text-brand-muted">
            Showing {filtered.length} of {services.length} services
          </p>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="bg-white rounded-2xl border border-brand-border p-10 text-center text-sm text-brand-muted">
          No healthcare services matched your filter. Try clearing the search box or category filter.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((svc) => (
            <ServiceCard key={svc.id} service={svc} />
          ))}
        </div>
      )}
    </div>
  );
}
