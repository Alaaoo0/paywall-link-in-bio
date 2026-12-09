import { createClient } from "@/app/lib/supabase/server";
import { notFound } from "next/navigation";
import { Lock, Unlock, ExternalLink } from "lucide-react";
import Link from "next/link";

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default async function PublicProfilePage({ params }: { params: Promise<{ username: string }> }) {
  const resolvedParams = await params;
  const username = resolvedParams.username;

  const supabase = await createClient();

  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("username", username)
    .maybeSingle();

  if (!profile) notFound();

  const { data: links } = await supabase
    .from("links")
    .select("*")
    .eq("user_id", profile.id)
    .order("created_at", { ascending: false });

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col items-center py-16 px-4">
      
      <div className="text-center mb-10">
        <div className="w-24 h-24 bg-indigo-600 rounded-full flex items-center justify-center text-4xl font-bold text-white mx-auto mb-4 border-4 border-slate-800">
          {profile.username.charAt(0).toUpperCase()}
        </div>
        <h1 className="text-2xl font-bold text-white">@{profile.username}</h1>
      </div>

      <div className="w-full max-w-md space-y-4">
        {links && links.length > 0 ? (
          links.map((link: any) => (
            <div key={link.id}>
              {link.is_paywalled === true || link.is_paywalled === "true" ? (
                <Link href={`/unlock/${link.id}`} className="flex items-center justify-between bg-slate-900 hover:bg-slate-800 border border-slate-800 p-4 rounded-xl transition group">
                  <div className="flex items-center gap-3">
                    <Lock className="text-amber-500" size={20} />
                    <div>
                      <h3 className="font-semibold text-white">{link.title}</h3>
                      <p className="text-xs text-amber-500/80">Premium Content</p>
                    </div>
                  </div>
                  <span className="bg-indigo-600 text-white text-xs px-3 py-1.5 rounded-md font-medium">Unlock</span>
                </Link>
              ) : (
                <a href={link.url} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between bg-slate-900 hover:bg-slate-800 border border-slate-800 p-4 rounded-xl transition group">
                  <div className="flex items-center gap-3">
                    <Unlock className="text-green-500" size={20} />
                    <h3 className="font-semibold text-white">{link.title}</h3>
                  </div>
                  <ExternalLink size={18} className="text-slate-500 group-hover:text-white transition" />
                </a>
              )}
            </div>
          ))
        ) : (
          <p className="text-center text-slate-500">No links added yet.</p>
        )}
      </div>
    </div>
  );
}
