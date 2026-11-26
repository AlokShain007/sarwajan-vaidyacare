import crypto from "node:crypto";

export interface RazorpayConfigStatus {
  enabled: boolean;
  keyIdConfigured: boolean;
  message: string;
}

export function getRazorpayStatus(): RazorpayConfigStatus {
  const flagEnabled = process.env.NEXT_PUBLIC_RAZORPAY_ENABLED === "true";
  const keyId = process.env.RAZORPAY_KEY_ID || "";
  const keySecret = process.env.RAZORPAY_KEY_SECRET || "";
  const enabled = flagEnabled && keyId.length > 0 && keySecret.length > 0;

  return {
    enabled,
    keyIdConfigured: keyId.length > 0,
    message: enabled
      ? "Razorpay online checkout is active."
      : "Online payment gateway is disabled until Razorpay merchant KYC and API keys are configured.",
  };
}

export async function createRazorpayOrderStub(params: {
  bookingCode: string;
  amountInr: number;
}): Promise<{
  gatewayEnabled: boolean;
  orderId: string | null;
  amountPaise: number;
  currency: "INR";
  message: string;
}> {
  const status = getRazorpayStatus();
  const amountPaise = Math.max(0, Math.round(params.amountInr * 100));

  if (!status.enabled) {
    return {
      gatewayEnabled: false,
      orderId: null,
      amountPaise,
      currency: "INR",
      message: status.message,
    };
  }

  // When merchant KYC is completed and keys are added in Vercel/env,
  // call https://api.razorpay.com/v1/orders with Basic auth here.
  const credentials = Buffer.from(
    `${process.env.RAZORPAY_KEY_ID}:${process.env.RAZORPAY_KEY_SECRET}`
  ).toString("base64");

  const res = await fetch("https://api.razorpay.com/v1/orders", {
    method: "POST",
    headers: {
      Authorization: `Basic ${credentials}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      amount: amountPaise,
      currency: "INR",
      receipt: params.bookingCode,
    }),
  });

  if (!res.ok) {
    throw new Error(`Razorpay order creation failed with status ${res.status}`);
  }

  const data = (await res.json()) as { id: string };
  return {
    gatewayEnabled: true,
    orderId: data.id,
    amountPaise,
    currency: "INR",
    message: "Razorpay order initialized.",
  };
}

export function verifyRazorpaySignature(params: {
  orderId: string;
  paymentId: string;
  signature: string;
}): boolean {
  const secret = process.env.RAZORPAY_KEY_SECRET;
  if (!secret) return false;
  const expected = crypto
    .createHmac("sha256", secret)
    .update(`${params.orderId}|${params.paymentId}`)
    .digest("hex");

  const a = Buffer.from(expected);
  const b = Buffer.from(params.signature);
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

