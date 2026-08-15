import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabaseClient";

export async function POST(request: Request) {
  try {
    const signature = request.headers.get("stripe-signature");
    const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;
    const stripeKey = process.env.STRIPE_SECRET_KEY;

    if (webhookSecret && signature && stripeKey) {
      try {
        const Stripe = (await import("stripe")).default;
        const stripe = new Stripe(stripeKey, { apiVersion: "2023-10-16" as any });
        const rawBody = await request.text();

        const event = stripe.webhooks.constructEvent(rawBody, signature, webhookSecret);

        switch (event.type) {
          case "checkout.session.completed": {
            const session = event.data.object as any;
            const organizationId = session.metadata?.organizationId;
            const plan = session.metadata?.plan || "Business";

            if (organizationId) {
              await supabase.from("subscriptions").upsert({
                organization_id: organizationId,
                stripe_customer_id: session.customer,
                stripe_subscription_id: session.subscription,
                plan,
                status: "active",
                updated_at: new Date().toISOString(),
              });

              await supabase.from("organizations").update({ plan }).eq("id", organizationId);
            }
            break;
          }

          case "invoice.payment_failed": {
            const invoice = event.data.object as any;
            await supabase
              .from("subscriptions")
              .update({ status: "past_due", updated_at: new Date().toISOString() })
              .eq("stripe_customer_id", invoice.customer);
            break;
          }

          case "customer.subscription.deleted": {
            const subscription = event.data.object as any;
            await supabase
              .from("subscriptions")
              .update({ status: "canceled", plan: "Free", updated_at: new Date().toISOString() })
              .eq("stripe_subscription_id", subscription.id);
            break;
          }
        }
      } catch (err: any) {
        return NextResponse.json({ error: `Webhook handling error: ${err.message}` }, { status: 400 });
      }
    }

    return NextResponse.json({ received: true });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Webhook processing failed" }, { status: 500 });
  }
}
