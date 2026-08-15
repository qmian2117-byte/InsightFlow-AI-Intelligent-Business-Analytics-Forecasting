import { NextResponse } from "next/server";
import { createStripeCheckoutSession } from "@/lib/stripe";

export async function POST(request: Request) {
  try {
    const { plan, organizationId, userEmail } = await request.json();
    const appUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

    const result = await createStripeCheckoutSession({
      plan,
      organizationId: organizationId || "org_01",
      userEmail,
      appUrl,
    });

    return NextResponse.json(result);
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Stripe checkout failed" }, { status: 500 });
  }
}
