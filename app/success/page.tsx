import Link from "next/link";
import { CheckCircle, ExternalLink } from "lucide-react";

export default async function SuccessPage({ searchParams }: { searchParams: Promise<{ url?: string }> }) {
  const resolvedSearchParams = await searchParams;
  const actualUrl = resolvedSearchParams.url;

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-4">
      <div className="max-w-md w-full bg-slate-900 border border-slate-800 p-8 rounded-2xl text-center shadow-2xl">
        <div className="w-20 h-20 bg-green-500/10 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle className="text-green-500" size={40} />
        </div>
        <h1 className="text-2xl font-bold text-white mb-2">Payment Successful!</h1>
        <p className="text-slate-400 mb-8">Thank you for subscribing. Your premium link is now unlocked.</p>
        
        {actualUrl ? (
          <a 
            href={actualUrl} 
            target="_blank" 
            rel="noopener noreferrer"
            className="w-full flex items-center justify-center gap-2 py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg font-bold text-lg transition mb-4"
          >
            Go to Content <ExternalLink size={18} />
          </a>
        ) : (
          <p className="text-amber-500 text-sm mb-4">Content URL missing.</p>
        )}
        
        <Link href="/" className="text-sm text-slate-500 hover:text-white transition">Go to Home</Link>
      </div>
    </div>
  );
}
