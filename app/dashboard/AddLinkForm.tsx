"use client";

import { useRef, useState } from "react";
import { addLink } from "./actions";

export default function AddLinkForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [error, setError] = useState<string | null>(null);

  return (
    <form 
      ref={formRef}
      action={async (formData) => {
        setError(null);
        const res = await addLink(formData);
        if (res?.error) setError(res.error);
        else formRef.current?.reset();
      }} 
      className="bg-slate-900 p-6 rounded-xl border border-slate-800 mb-8 space-y-4"
    >
      <h2 className="text-xl font-bold text-white mb-4">Add New Link</h2>
      
      {error && <div className="bg-red-500/10 text-red-400 p-3 rounded-lg text-sm border border-red-500/20">{error}</div>}

      <div>
        <label className="block text-sm text-slate-400 mb-1">Link Title</label>
        <input name="title" required className="w-full p-2 rounded bg-slate-950 border border-slate-800 text-white" placeholder="My Awesome Course" />
      </div>
      
      <div>
        <label className="block text-sm text-slate-400 mb-1">URL</label>
        <input name="url" type="url" required className="w-full p-2 rounded bg-slate-950 border border-slate-800 text-white" placeholder="https://..." />
      </div>

      <div>
        <label className="block text-sm text-slate-400 mb-1">Price ($) - only if Premium</label>
        <input name="price" type="number" step="0.01" defaultValue="5" className="w-full p-2 rounded bg-slate-950 border border-slate-800 text-white" placeholder="5.00" />
      </div>

      <div className="flex items-center gap-2">
        <input type="checkbox" name="is_paywalled" id="is_paywalled" className="w-4 h-4 rounded bg-slate-950 border-slate-800" />
        <label htmlFor="is_paywalled" className="text-sm font-medium text-slate-300">Make this link Premium (Require Email)</label>
      </div>

      <button type="submit" className="w-full py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded font-medium transition">
        Save Link
      </button>
    </form>
  );
}
