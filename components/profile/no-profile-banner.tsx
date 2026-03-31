"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { AlertCircle, X } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import type { User as SupabaseUser } from "@supabase/supabase-js";

export function NoProfileBanner() {
  const [user, setUser] = useState<SupabaseUser | null>(null);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const supabase = createClient();
    supabase.auth.getUser().then(({ data }) => setUser(data.user));
    const { data: listener } = supabase.auth.onAuthStateChange((_e, session) => {
      setUser(session?.user ?? null);
    });
    return () => listener.subscription.unsubscribe();
  }, []);

  const needsProfile =
    user && !user.user_metadata?.backend_id && !dismissed;

  if (!needsProfile) return null;

  return (
    <div className="bg-amber-50 border-b border-amber-200 px-4 py-2.5">
      <div className="max-w-6xl mx-auto flex items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-amber-800 text-sm">
          <AlertCircle size={15} className="shrink-0 text-amber-500" />
          <span>Your account is set up but you have no craftsman profile yet.</span>
          <Link
            href={`/user/${user.id}`}
            className="font-semibold underline underline-offset-2 hover:text-amber-900"
          >
            Create your profile
          </Link>
        </div>
        <button
          type="button"
          onClick={() => setDismissed(true)}
          className="text-amber-500 hover:text-amber-700 shrink-0"
          aria-label="Dismiss"
        >
          <X size={15} />
        </button>
      </div>
    </div>
  );
}
