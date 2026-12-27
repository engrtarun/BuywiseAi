"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2, ShieldAlert } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useGuestAccess } from "@/hooks/useGuestAccess";

export default function AuthPage() {
  const router = useRouter();
  const { enterGuestMode } = useGuestAccess();
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const code = new URLSearchParams(window.location.search).get("error");
    if (!code) return;
    const messages: Record<string, string> = {
      oauth_config: "Google sign-in is not configured yet.",
      oauth_denied: "Google sign-in was cancelled.",
      oauth_state: "Sign-in session expired. Please try again.",
      oauth_failed: "Google sign-in failed. Please try again.",
    };
    setError(messages[code] || "Sign-in failed. Please try again.");
  }, []);

  const handleGoogle = () => {
    setLoading(true);
    window.location.href = "/api/auth/google?next=/";
  };

  const handleGuest = () => {
    enterGuestMode();
    router.push("/");
  };

  return (
    <div className="flex min-h-dvh flex-col items-center justify-center bg-ink-deeper px-4 py-12 text-text-ondark">
      <div className="w-full max-w-md bg-ink-deep border border-line-ondark rounded-3xl p-6 sm:p-8 shadow-xl flex flex-col gap-6">
        <div className="flex flex-col gap-2">
          <h1 className="font-heading font-extrabold text-2xl tracking-tight text-text-ondark">
            Create your account
          </h1>
          <p className="text-sm font-sans text-text-dim-ondark">
            Sign up with Google to start shopping smarter with BuyWise AI.
          </p>
        </div>

        {error && (
          <div className="px-4 py-3 bg-chili/10 border border-chili/30 rounded-xl text-chili text-xs flex items-start gap-2.5">
            <ShieldAlert className="size-4 shrink-0 mt-0.5" />
            <span className="font-sans leading-relaxed flex-1">{error}</span>
          </div>
        )}

        <Button
          type="button"
          onClick={handleGoogle}
          disabled={loading}
          className="w-full h-12 bg-marigold text-ink-deeper hover:bg-marigold-dark rounded-xl font-sans font-bold text-sm tracking-wide transition-all duration-200 shadow-md flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
        >
          {loading ? <Loader2 className="size-5 animate-spin" /> : "Continue with Google"}
        </Button>

        <button
          type="button"
          onClick={handleGuest}
          className="text-sm font-sans text-text-dim-ondark hover:text-text-ondark transition-colors cursor-pointer"
        >
          Continue as guest
        </button>

        <div className="text-center text-xs font-sans text-text-dim-ondark">
          Already have an account? 
          <a href="/login" className="text-marigold hover:underline font-bold">
            Sign in
          </a>
        </div>
      </div>
    </div>
  );
}
