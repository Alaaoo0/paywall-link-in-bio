import Link from "next/link";
import { Lock, ArrowLeft } from "lucide-react";
import { createClient } from "@/app/lib/supabase/server";
import { notFound } from "next/navigation";
import CheckoutForm from "./CheckoutForm";

export default async function UnlockPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  const supabase = await createClient();

  const { data: link } = await supabase.from("links").select("*").eq("id", resolvedParams.id).single();
  if (!link) notFound();

  const { data: profile } = await supabase.from("profiles").select("username").eq("id", link.user_id).single();
  const username = profile?.username || "";
  
  // هون السر: بنمرر السعر للزر (إذا ما كان محدد، بنخليه 15)
  const displayPrice = link.price && link.price > 0 ? link.price : 15;

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-4">
      <div className="max-w-md w-full bg-slate-900 border border-slate-800 p-8 rounded-2xl text-center shadow-2xl">
        <div className="w-20 h-20 bg-amber-500/10 rounded-full flex items-center justify-center mx-auto mb-6">
          <Lock className="text-amber-500" size={40} />
        </div>
        <h1 className="text-2xl font-bold text-white mb-2">Premium Content</h1>
        <p className="text-slate-400 mb-8">"{link.title}" is locked. Subscribe to get full access.</p>
        
        {/* هون ضفنا price */}
        <CheckoutForm linkId={link.id} linkTitle={link.title} linkUrl={link.url} price={displayPrice} />
        
        <Link href={`/${username}`} className="flex items-center justify-center gap-2 text-sm text-slate-500 hover:text-white transition mt-6">
          <ArrowLeft size={16} /> Go back to @{username}
        </Link>
      </div>
    </div>
  );
}
