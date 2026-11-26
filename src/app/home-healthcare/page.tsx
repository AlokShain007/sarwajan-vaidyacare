import React from "react";
import type { Metadata } from "next";
import { listPackages, listServices } from "@/lib/store";
import { ModuleLanding } from "@/components/ModuleLanding";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Home Healthcare & Nursing",
  description:
    "Home nursing procedures, prescribed injections, wound dressing, nebulisation, 12-lead ECG, and physiotherapy coordination in Patna.",
};

export default async function HomeHealthcarePage() {
  const [services, packages] = await Promise.all([
    listServices({ moduleType: "HOME_HEALTHCARE" }),
    listPackages(),
  ]);

  return (
    <ModuleLanding
      badgeText="Clinical Home Support"
      title="Home Healthcare & Nursing Procedures"
      subtitle="Verified nursing visits, aseptic wound care, prescribed injections, nebulisation, portable ECG, and rehabilitation support delivered safely at home."
      highlights={[
        "GNM / BSc Nursing qualified staff",
        "Tamper-evident single-use sterile consumables",
        "Mandatory doctor prescription for Rx injections/IV",
        "Structured digital care summary after visits",
      ]}
      complianceNotice="Listed baseline fees from ₹199–₹999 are marked Draft – Pending Verification (derived from public reference snapshots on 2026-11-25) and await Patna rate-card confirmation."
      services={services}
      packages={packages.filter((p) => p.moduleType === "HOME_HEALTHCARE")}
      illustrationSrc="/images/real-home-nursing.jpg"
    />
  );
}

