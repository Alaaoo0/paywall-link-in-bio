import Link from "next/link";
import { Lock, Link as LinkIcon, CreditCard } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-950 text-white selection:bg-indigo-500/30">
      
      {/* Navbar */}
      <nav className="flex items-center justify-between px-6 py-4 border-b border-slate-800/50 max-w-5xl mx-auto">
        <div className="flex items-center gap-2">
          <Lock className="text-indigo-500" size={24} />
          <span className="text-xl font-bold tracking-tight">LinkLock</span>
        </div>
        <div className="flex gap-4 items-center">
          <Link href="/login" className="text-sm text-slate-300 hover:text-white transition">
            Log in
          </Link>
          <Link href="/register" className="text-sm bg-indigo-600 hover:bg-indigo-500 px-4 py-2 rounded-lg font-medium transition">
            Get Started
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="max-w-5xl mx-auto px-6 pt-24 pb-16 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-400 text-sm font-medium mb-8">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
          </span>
          The Future of Creator Monetization
        </div>
        
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 leading-tight">
          Your links,<br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">
            your rules.
          </span>
        </h1>
        
        <p className="text-lg md:text-xl text-slate-400 mb-10 max-w-2xl mx-auto">
          The only Link-in-bio platform that lets you lock premium links behind a monthly subscription. 
          Build your audience, share your content, and get paid.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link href="/register" className="w-full sm:w-auto px-8 py-3 bg-indigo-600 hover:bg-indigo-500 rounded-lg font-bold text-lg transition shadow-[0_0_20px_rgba(79,70,229,0.3)]">
            Claim your link
          </Link>
          <Link href="/login" className="w-full sm:w-auto px-8 py-3 bg-slate-900 hover:bg-slate-800 border border-slate-700 rounded-lg font-medium text-lg transition">
            Go to Dashboard
          </Link>
        </div>
      </main>

      {/* Features */}
      <section className="max-w-5xl mx-auto px-6 py-20">
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-slate-900/50 p-8 rounded-2xl border border-slate-800/50">
            <div className="w-12 h-12 bg-indigo-500/20 rounded-xl flex items-center justify-center mb-6 text-indigo-400">
              <LinkIcon size={24} />
            </div>
            <h3 className="text-xl font-bold mb-3">One Link</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Bring all your content into a single, beautifully designed page. No coding required.
            </p>
          </div>
          
          <div className="bg-slate-900/50 p-8 rounded-2xl border border-slate-800/50 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 blur-3xl rounded-full"></div>
            <div className="w-12 h-12 bg-indigo-500/20 rounded-xl flex items-center justify-center mb-6 text-indigo-400">
              <Lock size={24} />
            </div>
            <h3 className="text-xl font-bold mb-3">Paywalled Links</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Lock your best courses, files, or Discord servers behind a monthly paywall.
            </p>
          </div>
          
          <div className="bg-slate-900/50 p-8 rounded-2xl border border-slate-800/50">
            <div className="w-12 h-12 bg-indigo-500/20 rounded-xl flex items-center justify-center mb-6 text-indigo-400">
              <CreditCard size={24} />
            </div>
            <h3 className="text-xl font-bold mb-3">Recurring Revenue</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Turn your followers into subscribers. Get paid every month for the value you provide.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800/50 py-8 text-center text-slate-500 text-sm">
        © {new Date().getFullYear()} LinkLock. All rights reserved.
      </footer>
    </div>
  );
}
