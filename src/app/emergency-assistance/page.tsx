import React from "react";
import type { Metadata } from "next";
import { listPackages, listServices } from "@/lib/store";
import { ModuleLanding } from "@/components/ModuleLanding";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Vaidya 24 Emergency Assistance",
  description:
    "Vaidya 24 urgent care triage coordination and 108/112 emergency escalation guidance in Bihar.",
};

export default async function EmergencyAssistancePage() {
  const [services, packages] = await Promise.all([
    listServices({ moduleType: "EMERGENCY_ASSISTANCE" }),
    listPackages(),
  ]);

  return (
    <ModuleLanding
      badgeText="वैद्य 24 · Urgent Care Coordination"
      title="Vaidya 24 Emergency Assistance & Triage"
      subtitle="Structured urgent-response coordination, family guidance, and ambulance/hospital escalation support—designed to complement official 108 and 112 emergency services in Bihar."
      highlights={[
        "Immediate 112 / 108 escalation banner for acute emergencies",
        "Structured triage intake for faster coordination",
        "Hospital admission & family communication support",
        "Clear non-hospital care coordination disclosure",
      ]}
      complianceNotice="Important: Emergency Assistance is currently in Pending Licensing & Clinical Protocol Check status. It is NOT a replacement for 108/112 ambulance services or hospital emergency rooms."
      isVaidya24
      isEmergency
      services={services}
      packages={packages.filter((p) => p.moduleType === "EMERGENCY_ASSISTANCE")}
    />
  );
}

