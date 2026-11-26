import { NextResponse } from "next/server";
import { isPostgresConfigured } from "@/lib/prisma";
import { getRazorpayStatus } from "@/lib/razorpay";

export async function GET() {
  const razorpay = getRazorpayStatus();
  return NextResponse.json({
    ok: true,
    service: "Sarwajan VaidyaCare Platform API",
    databaseMode: isPostgresConfigured() ? "postgresql-prisma" : "local-dev-json",
    razorpayEnabled: razorpay.enabled,
    timestamp: new Date().toISOString(),
  });
}

