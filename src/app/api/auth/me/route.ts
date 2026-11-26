import { NextResponse } from "next/server";
import { getCurrentSession } from "@/lib/auth";
import { findUserById, listNotificationsForUser } from "@/lib/store";

export async function GET() {
  const session = await getCurrentSession();
  if (!session) {
    return NextResponse.json({ user: null, notifications: [] });
  }

  const user = await findUserById(session.userId);
  if (!user) {
    return NextResponse.json({ user: null, notifications: [] });
  }

  const notifications = await listNotificationsForUser(user.id);

  return NextResponse.json({
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      phone: user.phone,
      role: user.role,
      city: user.city,
      address: user.address,
      pincode: user.pincode,
    },
    notifications,
  });
}

