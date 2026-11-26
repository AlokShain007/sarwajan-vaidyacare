"use client";

import React, { useMemo, useState } from "react";
import { Search } from "lucide-react";
import type { CareModuleType, SeedCategory, SeedService } from "@/lib/seed-data";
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

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return services.filter((s) => {
      const matchesModule =
        activeModule === "ALL" || s.category.moduleType === activeModule;
      const matchesQuery =
        !q ||
        s.name.toLowerCase().includes(q) ||
        s.shortDescription.toLowerCase().includes(q) ||
        s.category.name.toLowerCase().includes(q);
      return matchesModule && matchesQuery;
    });
  }, [services, query, activeModule]);

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl border border-brand-border p-4 space-y-4">
        <div className="relative">
          <Search className="w-4 h-4 text-brand-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by service name, procedure, or category (e.g., ECG, B12, Ayurveda, Elder)..."
            className="w-full pl-10 pr-4 py-3 rounded-xl border border-brand-border bg-brand-surface text-sm focus:outline-none focus:border-brand-green"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {MODULE_TABS.map((tab) => (
            <button
              key={tab.value}
              type="button"
              onClick={() => setActiveModule(tab.value)}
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
      </div>

      {filtered.length === 0 ? (
        <div className="bg-white rounded-2xl border border-brand-border p-10 text-center text-sm text-brand-muted">
          No healthcare services matched your filter. Try clearing the search box.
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

