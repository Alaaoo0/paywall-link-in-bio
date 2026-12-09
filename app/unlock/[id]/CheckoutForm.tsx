"use client";
import { useState } from "react";

export default function CheckoutForm({ linkId, linkTitle, linkUrl, price }: { linkId: string, linkTitle: string, linkUrl: string, price: number }) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubscribe = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ linkId, linkTitle, linkUrl }),
      });
      const data = await res.json();
      
      if (data.url) {
        window.location.href = data.url;
      } else {
        setError(data.error || "Something went wrong");
        setLoading(false);
      }
    } catch (err) {
      setError("Failed to connect to Payment Gateway");
      setLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      {error && <div className="bg-red-500/10 text-red-400 p-2 rounded text-sm">{error}</div>}
      <button 
        onClick={handleSubscribe}
        disabled={loading}
        className="w-full py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg font-bold text-lg transition disabled:opacity-50"
      >
        {loading ? "Generating Invoice..." : `Subscribe for $${price} (USDT)`}
      </button>
    </div>
  );
}
