import { useRouter } from "next/router";
import { useEffect, useState } from "react";

export default function Predict() {
  const router = useRouter();
  const { fullName, phone } = router.query;

  const [winner, setWinner] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (router.isReady && (!fullName || !phone)) {
      router.replace("/details");
    }
  }, [router, fullName, phone]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!winner) {
      setError("Please choose a winner.");
      return;
    }

    try {
      setLoading(true);

      const res = await fetch("/api/prediction", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          fullName,
          phone,
          winner,
        }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.message || "Failed to submit prediction.");
      }

      setSuccess("Your prediction has been sent successfully!");
    } catch (err) {
      console.error(err);
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#020617] text-white flex items-center justify-center px-4">
      <div className="max-w-md w-full bg-white/5 border border-white/10 rounded-3xl p-6 shadow-xl">
        <h1 className="text-xl font-bold mb-4 text-center">
          Match Prediction
        </h1>

        {fullName && phone && (
          <p className="text-xs text-white/60 mb-4 text-center">
            Playing as <span className="font-semibold">{fullName}</span> ({phone})
          </p>
        )}

        {/* Match card */}
        <div className="bg-white/5 rounded-2xl p-4 mb-4">
          <p className="text-xs uppercase text-white/50 mb-2 text-center">
            Who will win?
          </p>
          <div className="flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => setWinner("team_a")}
              className={`flex-1 rounded-2xl px-3 py-3 text-center text-sm border ${
                winner === "team_a"
                  ? "bg-[#22c55e] border-[#22c55e] text-black font-semibold"
                  : "bg-black/20 border-white/20 text-white/80"
              }`}
            >
              Team A
            </button>
            <button
              type="button"
              onClick={() => setWinner("team_b")}
              className={`flex-1 rounded-2xl px-3 py-3 text-center text-sm border ${
                winner === "team_b"
                  ? "bg-[#22c55e] border-[#22c55e] text-black font-semibold"
                  : "bg-black/20 border-white/20 text-white/80"
              }`}
            >
              Team B
            </button>
          </div>
        </div>

        {error && (
          <p className="text-xs text-red-400 mb-2 text-center">
            {error}
          </p>
        )}

        {success && (
          <p className="text-xs text-emerald-400 mb-2 text-center">
            {success}
          </p>
        )}

        <form onSubmit={handleSubmit}>
          <button
            type="submit"
            disabled={loading}
            className="block w-full text-center bg-[#22c55e] hover:bg-[#16a34a] disabled:opacity-60 disabled:cursor-not-allowed text-sm font-semibold py-3 rounded-2xl transition-colors mt-2"
          >
            {loading ? "Submitting..." : "Submit prediction"}
          </button>
        </form>
      </div>
    </div>
  );
}
