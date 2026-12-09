import { NextResponse } from "next/server";
import { createClient } from "@/app/lib/supabase/server";

export async function POST(req: Request) {
  try {
    const { linkId, linkTitle, linkUrl } = await req.json();
    
    const supabase = await createClient();
    const { data: link } = await supabase.from("links").select("user_id, price").eq("id", linkId).single();
    
    const priceToCharge = link?.price && link.price > 0 ? link.price : 15;

    const res = await fetch("https://api.nowpayments.io/v1/invoice", {
      method: "POST",
      headers: {
        "x-api-key": process.env.NOWPAYMENTS_API_KEY!,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        price_amount: priceToCharge,
        price_currency: "usd",
        pay_currency: "usdttrc20",
        order_id: linkId,
        order_description: `Access to: ${linkTitle}`,
        ipn_callback_url: `${req.headers.get("origin")}/api/webhook`,
        success_url: `${req.headers.get("origin")}/success?url=${encodeURIComponent(linkUrl)}`,
        cancel_url: `${req.headers.get("origin")}/unlock/${linkId}`,
      }),
    });

    const data = await res.json();

    if (data.invoice_url) {
      return NextResponse.json({ url: data.invoice_url });
    } else {
      return NextResponse.json({ error: data.message || "Failed to create invoice" }, { status: 500 });
    }
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
