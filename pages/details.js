import { useState } from "react";
import { useRouter } from "next/router";

export default function Details() {
  const router = useRouter();
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    // Simple validation
    if (!fullName.trim()) {
      setError("Please enter your full name.");
      return;
    }

    // Keep only digits from the phone input
    const digits = phone.replace(/\D/g, "");

    // Very simple Jordan mobile check: starts with 7 and 9 digits (7 + 8 more)
    if (!/^7\d{8}$/.test(digits)) {
      setError("Please enter a valid mobile number starting with 7 and 9 digits total.");
      return;
    }

    // Build the full phone with country code
    const fullPhone = `+962${digits}`;

    // Go to /predict and send the name + phone in the URL
    router.push({
      pathname: "/predict",
      query: {
        fullName,
        phone: fullPhone,
      },
    });
  };

  return (
    <div className="min-h-screen bg-[#020617] text-white flex items-center justify-center px-4">
      <div className="max-w-md w-full bg-white/5 border border-white/10 rounded-3xl p-6 shadow-xl">
        <h1 className="text-xl font-bold mb-4 text-center">
          Enter your details
        </h1>

        <form className="space-y-4" onSubmit={handleSubmit}>
          <div>
            <label className="block text-xs mb-1 text-white/70">
              Full name (Arabic)
            </label>
            <input
              type="text"
              className="w-full rounded-2xl bg-black/20 border border-white/20 px-3 py-2 text-sm outline-none focus:border-[#22c55e]"
              placeholder="اكتب اسمك الثلاثي"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
            />
          </div>

          <div>
            <label className="block text-xs mb-1 text-white/70">
              Mobile number
            </label>
            <div className="flex gap-2">
              <div className="px-3 py-2 rounded-2xl bg-black/30 border border-white/20 text-sm flex items-center">
                +962
              </div>
              <input
                type="tel"
                className="flex-1 rounded-2xl bg-black/20 border border-white/20 px-3 py-2 text-sm outline-none focus:border-[#22c55e]"
                placeholder="7XXXXXXXX"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </div>
          </div>

          {error && (
            <p className="text-xs text-red-400 mt-1">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="block w-full text-center bg-[#22c55e] hover:bg-[#16a34a] text-sm font-semibold py-3 rounded-2xl transition-colors mt-4"
          >
            Continue
          </button>
        </form>
      </div>
    </div>
  );
}
