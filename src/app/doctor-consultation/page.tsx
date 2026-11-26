import React from "react";
import type { Metadata } from "next";
import { listPackages, listServices } from "@/lib/store";
import { ModuleLanding } from "@/components/ModuleLanding";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Doctor Consultation",
  description:
    "Tele-doctor consultations and nurse-assisted home evaluations aligned with NMC Telemedicine Practice Guidelines.",
};

export default async function DoctorConsultationPage() {
  const [services, packages] = await Promise.all([
    listServices({ moduleType: "DOCTOR_CONSULTATION" }),
    listPackages(),
  ]);

  return (
    <ModuleLanding
      badgeText="Medical Consultation Module"
      title="Doctor Consultation & Assisted Home Checkups"
      subtitle="Connect with registered medical practitioners via structured video tele-consultation or schedule a nurse-assisted home clinical evaluation with vitals capture."
      highlights={[
        "Aligned with Telemedicine Practice Guidelines (2020)",
        "Vitals captured before remote physician review",
        "Clear digital consultation summary & follow-up notes",
        "Seamless escalation to in-person hospital care if needed",
      ]}
      complianceNotice="Doctor consultation rates and practitioner schedules are pending final onboarding and compliance verification before public activation."
      services={services}
      packages={packages.filter((p) => p.moduleType === "DOCTOR_CONSULTATION")}
      illustrationSrc="/images/real-doctor-consult.jpg"
    />
  );
}

