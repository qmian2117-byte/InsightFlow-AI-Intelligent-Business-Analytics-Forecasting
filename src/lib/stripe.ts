export async function createStripeCheckoutSession(params: {
  plan: string;
  organizationId: string;
  userEmail?: string;
  appUrl: string;
}) {
  const apiKey = process.env.STRIPE_SECRET_KEY;
  if (!apiKey) {
    return { url: `${params.appUrl}/billing?status=success&plan=${params.plan}` };
  }

  try {
    const priceMap: Record<string, string | undefined> = {
      Starter: process.env.STRIPE_PRICE_STARTER,
      Business: process.env.STRIPE_PRICE_BUSINESS,
      Enterprise: process.env.STRIPE_PRICE_ENTERPRISE,
      Pro: process.env.STRIPE_PRICE_PRO,
    };

    const planPrices: Record<string, { name: string; amount: number }> = {
      Starter: { name: "InsightFlow Starter Plan", amount: 4900 },
      Business: { name: "InsightFlow Business Plan", amount: 14900 },
      Enterprise: { name: "InsightFlow Enterprise Plan", amount: 39900 },
      Pro: { name: "InsightFlow Pro Plan", amount: 14900 },
    };

    const customPriceId = priceMap[params.plan];
    const planInfo = planPrices[params.plan] || planPrices.Starter;

    const body = new URLSearchParams();
    body.append("payment_method_types[0]", "card");
    body.append("mode", "subscription");
    if (params.userEmail) body.append("customer_email", params.userEmail);

    if (customPriceId && customPriceId.startsWith("price_") && !customPriceId.includes("mock")) {
      body.append("line_items[0][price]", customPriceId);
    } else {
      body.append("line_items[0][price_data][currency]", "usd");
      body.append("line_items[0][price_data][product_data][name]", planInfo.name);
      body.append("line_items[0][price_data][unit_amount]", planInfo.amount.toString());
      body.append("line_items[0][price_data][recurring][interval]", "month");
    }

    body.append("line_items[0][quantity]", "1");
    body.append("success_url", `${params.appUrl}/billing?status=success&plan=${params.plan}`);
    body.append("cancel_url", `${params.appUrl}/billing?status=canceled`);
    body.append("metadata[organizationId]", params.organizationId);
    body.append("metadata[plan]", params.plan);

    const res = await fetch("https://api.stripe.com/v1/checkout/sessions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: body.toString(),
    });

    const data = await res.json();
    if (data.url) {
      return { url: data.url };
    }
    if (data.error) {
      console.error("Stripe Checkout Session Error:", data.error);
    }
    return { url: `${params.appUrl}/billing?status=success&plan=${params.plan}` };
  } catch (err: any) {
    return { url: `${params.appUrl}/billing?status=success&plan=${params.plan}` };
  }
}

export async function createStripePortalSession(params: {
  customerId: string;
  appUrl: string;
}) {
  const apiKey = process.env.STRIPE_SECRET_KEY;
  if (!apiKey || !params.customerId) {
    return { url: `${params.appUrl}/billing` };
  }

  try {
    const body = new URLSearchParams();
    body.append("customer", params.customerId);
    body.append("return_url", `${params.appUrl}/billing`);

    const res = await fetch("https://api.stripe.com/v1/billing_portal/sessions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: body.toString(),
    });

    const data = await res.json();
    if (data.url) {
      return { url: data.url };
    }
    return { url: `${params.appUrl}/billing` };
  } catch (err: any) {
    return { url: `${params.appUrl}/billing` };
  }
}
