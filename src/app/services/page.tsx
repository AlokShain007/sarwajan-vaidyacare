import React from "react";
import type { Metadata } from "next";
import { listServices } from "@/lib/store";
import { ServicesCatalogClient } from "@/components/ServicesCatalogClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "All Healthcare Services",
  description:
    "Browse all home nursing, diagnostics, doctor consultation, Ayurvedic wellness, Vaidya 24 elderly care, and emergency coordination services.",
};

export default async function ServicesPage() {
  const services = await listServices();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <div className="space-y-2">
        <p className="text-xs font-bold uppercase tracking-widest text-brand-teal">
          Sarwajan VaidyaCare Service Directory
        </p>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-brand-ink">
          All Healthcare Services
        </h1>
        <p className="text-sm sm:text-base text-brand-muted max-w-3xl">
          Every service displays its live verification status. Items marked{" "}
          <strong>Draft – Pending Verification</strong> reflect provisional reference baselines and
          are subject to final rate and clinical approval by Sarwajan VaidyaCare management.
        </p>
      </div>

      <ServicesCatalogClient services={services} />
    </div>
  );
}

