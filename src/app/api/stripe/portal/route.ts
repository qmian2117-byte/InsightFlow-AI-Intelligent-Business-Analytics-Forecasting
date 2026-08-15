import { NextResponse } from "next/server";
import { createStripePortalSession } from "@/lib/stripe";

export async function POST(request: Request) {
  try {
    const { customerId } = await request.json();
    const appUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

    const result = await createStripePortalSession({
      customerId,
      appUrl,
    });

    return NextResponse.json(result);
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Stripe portal failed" }, { status: 500 });
  }
}
