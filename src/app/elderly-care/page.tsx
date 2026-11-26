import React from "react";
import type { Metadata } from "next";
import { listPackages, listServices } from "@/lib/store";
import { ModuleLanding } from "@/components/ModuleLanding";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Vaidya 24 Elderly Care",
  description:
    "Vaidya 24 dedicated senior citizens care, routine vitals monitoring, and post-hospitalisation support in Bihar.",
};

export default async function ElderlyCarePage() {
  const [services, packages] = await Promise.all([
    listServices({ moduleType: "ELDERLY_CARE" }),
    listPackages(),
  ]);

  return (
    <ModuleLanding
      badgeText="वैद्य 24 · Dedicated Elder Care"
      title="Vaidya 24 Senior & Elderly Care"
      subtitle="Structured home check-ins, vitals tracking, medication adherence assistance, and family status updates for senior citizens living in Patna and across Bihar."
      highlights={[
        "Dedicated वैद्य 24 senior care workflows",
        "BP, blood glucose, SpO2 & temperature logging",
        "Medication organizer & adherence check-ins",
        "Family caregiver digital status summaries",
      ]}
      complianceNotice="Vaidya 24 Elderly Care plans and monthly subscription prices are currently in Draft – Pending Verification status while staff coverage across Patna sectors is finalised."
      isVaidya24
      services={services}
      packages={packages.filter((p) => p.moduleType === "ELDERLY_CARE")}
      illustrationSrc="/images/real-home-nursing.jpg"
    />
  );
}

