import Link from "next/link";
import { useEffect, useState } from "react";

export default function Home() {
  const [predictionsOpen, setPredictionsOpen] = useState(null); // null = loading
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchStatus = async () => {
      try {
        const res = await fetch("/api/status");
        const data = await res.json();
        setPredictionsOpen(data.predictionsOpen);
      } catch (err) {
        console.error("Error fetching status:", err);
        setError("Cannot check game status right now.");
        setPredictionsOpen(false);
      }
    };

    fetchStatus();
  }, []);

  const isLoading = predictionsOpen === null;

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#020617] to-[#020817] text-white flex items-center justify-center px-4">
      <div className="max-w-md w-full bg-white/5 border border-white/10 rounded-3xl p-6 shadow-xl">
        {/* Logo / Branding */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-full bg-white/10" />
            <div>
              <p className="text-xs uppercase tracking-widest text-white/60">
                Safwa Islamic Bank
              </p>
              <p className="text-xs text-white/50">Arab Cup Offer</p>
            </div>
          </div>
          <div className="w-10 h-10 rounded-full bg-white/10" />
        </div>

        {/* Main Text */}
        <h1 className="text-2xl font-bold mb-2">
          Predict &amp; Win
        </h1>
        <p className="text-sm text-white/70 mb-4">
          Predict the winner of the match and get a chance to win with Safwa Islamic Bank.
        </p>

        {/* Match Info (placeholder) */}
        <div className="bg-white/5 rounded-2xl p-4 mb-6">
          <p className="text-xs uppercase text-white/50 mb-2">
            Next Match
          </p>
          <div className="flex items-center justify-between">
            <div className="flex flex-col items-center">
              <div className="w-10 h-10 rounded-full bg-white/10 mb-1" />
              <p className="text-xs font-medium">Team A</p>
            </div>
            <span className="text-xs text-white/60">vs</span>
            <div className="flex flex-col items-center">
              <div className="w-10 h-10 rounded-full bg-white/10 mb-1" />
              <p className="text-xs font-medium">Team B</p>
            </div>
          </div>
        </div>

        {/* Status message */}
        {isLoading && (
          <p className="text-xs text-white/60 mb-3 text-center">
            Checking game status...
          </p>
        )}

        {!isLoading && predictionsOpen && (
          <p className="text-xs text-emerald-400 mb-3 text-center">
            Predictions are open. Good luck!
          </p>
        )}

        {!isLoading && !predictionsOpen && (
          <p className="text-xs text-red-400 mb-3 text-center">
            Predictions are closed for this match.
          </p>
        )}

        {error && (
          <p className="text-[11px] text-red-400 mb-2 text-center">
            {error}
          </p>
        )}

        {/* CTA Button */}
        {predictionsOpen ? (
          <Link
            href="/details"
            className="block w-full text-center bg-[#22c55e] hover:bg-[#16a34a] text-sm font-semibold py-3 rounded-2xl transition-colors"
          >
            Let&apos;s Start
          </Link>
        ) : (
          <button
            disabled
            className="block w-full text-center bg-gray-600/60 text-sm font-semibold py-3 rounded-2xl cursor-not-allowed"
          >
            Game Closed
          </button>
        )}

        {/* Small note */}
        <p className="text-[11px] text-white/50 mt-3 text-center">
          By continuing, you agree to the terms and conditions of this game.
        </p>
      </div>
    </div>
  );
}
