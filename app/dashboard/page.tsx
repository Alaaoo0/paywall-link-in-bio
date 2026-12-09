import { createClient } from "@/app/lib/supabase/server";
import { redirect } from "next/navigation";
import Link from "next/link";
import AddLinkForm from "./AddLinkForm";
import { logout, deleteLink } from "./actions";
import { Lock, Unlock, ExternalLink, LogOut, Trash2 } from "lucide-react";

export const dynamic = 'force-dynamic';

export default async function DashboardPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  let { data: profile } = await supabase.from("profiles").select("*").eq("id", user.id).maybeSingle();

  if (!profile) {
    const newUsername = user.email?.split('@')[0] || "user";
    const { data: newProfile } = await supabase.from("profiles").insert([{ id: user.id, username: newUsername }]).select().single();
    profile = newProfile;
  }

  const { data: links } = await supabase.from("links").select("*").eq("user_id", user.id).order("created_at", { ascending: false });
  
  // بنجيب المشتركين عشان تشوف الإيميلات
  const { data: subscribers } = await supabase.from("subscribers").select("*").eq("creator_id", user.id).order("created_at", { ascending: false });

  return (
    <div className="min-h-screen bg-slate-950 text-white p-6">
      <div className="max-w-5xl mx-auto">
        
        <div className="flex justify-between items-center mb-8 border-b border-slate-800 pb-4">
          <div>
            <h1 className="text-2xl font-bold">Dashboard</h1>
            <p className="text-slate-400 text-sm">@{profile?.username}</p>
          </div>
          <form action={logout}>
            <button className="flex items-center gap-2 text-sm text-red-400 hover:text-red-300 bg-red-500/10 px-3 py-2 rounded-lg transition">
              <LogOut size={16} /> Logout
            </button>
          </form>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          
          <div className="md:col-span-1">
            <AddLinkForm />
            <div className="bg-indigo-600/10 border border-indigo-500/20 p-4 rounded-xl text-sm text-indigo-300">
              <strong>Pro Tip:</strong> Share your public page at <br/>
              <Link href={`/${profile?.username}`} className="underline text-white" target="_blank">
                /{profile?.username}
              </Link>
            </div>
          </div>

          <div className="md:col-span-2 space-y-8">
            <div>
              <h2 className="text-xl font-bold mb-4">Your Links</h2>
              {links && links.length > 0 ? (
                <div className="space-y-3">
                  {links.map((link: any) => (
                    <div key={link.id} className="bg-slate-900 border border-slate-800 p-4 rounded-lg flex justify-between items-center">
                      <div>
                        <h3 className="font-semibold">{link.title}</h3>
                        <p className="text-xs text-slate-500 truncate max-w-[200px]">{link.url}</p>
                      </div>
                      <div className="flex items-center gap-3">
                        {link.is_paywalled ? (
                          <span className="flex items-center gap-1 text-xs bg-amber-500/10 text-amber-400 px-2 py-1 rounded">
                            <Lock size={12} /> ${link.price}
                          </span>
                        ) : (
                          <span className="flex items-center gap-1 text-xs bg-green-500/10 text-green-400 px-2 py-1 rounded">
                            <Unlock size={12} /> Free
                          </span>
                        )}
                        <form action={deleteLink}>
                          <input type="hidden" name="id" value={link.id} />
                          <button className="text-red-400 hover:text-red-300 p-1"><Trash2 size={16} /></button>
                        </form>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center p-8 border border-dashed border-slate-800 rounded-xl text-slate-500">No links yet.</div>
              )}
            </div>

            {/* قائمة المشتركين */}
            <div>
              <h2 className="text-xl font-bold mb-4">Your Subscribers ({subscribers?.length || 0})</h2>
              <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
                {subscribers && subscribers.length > 0 ? (
                  <table className="w-full text-sm text-left">
                    <thead className="bg-slate-950 text-slate-400 border-b border-slate-800">
                      <tr><th className="px-4 py-3">Email</th><th className="px-4 py-3">Date</th></tr>
                    </thead>
                    <tbody>
                      {subscribers.map((sub: any) => (
                        <tr key={sub.id} className="border-b border-slate-800 last:border-0">
                          <td className="px-4 py-3 text-white">{sub.email}</td>
                          <td className="px-4 py-3 text-slate-400">{new Date(sub.created_at).toLocaleDateString()}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                ) : (
                  <p className="p-4 text-slate-500 text-sm text-center">No subscribers yet.</p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
