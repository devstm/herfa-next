"use client";

import Link from "next/link";
import Image from "next/image";
import { useTranslation } from "react-i18next";
import { ArrowRight, CheckCircle } from "lucide-react";

export function JoinUs() {
  const { t } = useTranslation();

  const features = [t("join-feature-1"), t("join-feature-2"), t("join-feature-3")];

  return (
    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-600 via-indigo-700 to-purple-700 p-8 md:p-14 shadow-2xl shadow-indigo-500/30">
      <div className="absolute -top-16 -end-16 w-64 h-64 rounded-full bg-white/5 pointer-events-none" />
      <div className="absolute -bottom-24 -start-12 w-80 h-80 rounded-full bg-white/5 pointer-events-none" />
      <div className="absolute top-1/2 end-1/3 w-32 h-32 rounded-full bg-indigo-400/20 blur-2xl pointer-events-none" />

      <div className="relative flex flex-col md:flex-row items-center gap-10 lg:gap-16">
        <div className="flex-1 flex flex-col gap-6">
          <span className="inline-flex items-center gap-2 self-start px-4 py-1.5 rounded-full bg-white/15 border border-white/25 text-white text-xs font-semibold tracking-wide backdrop-blur-sm">
            <span className="w-2 h-2 rounded-full bg-white/80 animate-pulse" />
            {t("join-badge")}
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white leading-tight">
            {t("home-join-us")}
          </h2>
          <p className="text-indigo-200 leading-relaxed">{t("home-join-us-description")}</p>
          <ul className="flex flex-col gap-3">
            {features.map((feature) => (
              <li key={feature} className="flex items-start gap-3">
                <CheckCircle size={16} className="text-indigo-300 flex-shrink-0 mt-0.5" />
                <span className="text-indigo-100 text-sm">{feature}</span>
              </li>
            ))}
          </ul>
          <Link
            href="/auth/sign-up"
            className="inline-flex self-start items-center gap-2.5 px-7 py-3.5 rounded-2xl bg-white text-indigo-700 font-bold text-sm hover:bg-indigo-50 shadow-lg shadow-indigo-900/30 hover:shadow-xl hover:-translate-y-0.5 transition-all"
          >
            {t("home-join-us-button")}
            <ArrowRight size={16} />
          </Link>
        </div>

        <div className="flex-1 flex justify-center relative">
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-56 h-56 rounded-full bg-white/10 blur-2xl" />
          </div>
          <Image
            src="/images/join-home-page.svg"
            alt={t("join-us-illustration")}
            width={320}
            height={320}
            className="relative w-full max-w-xs drop-shadow-2xl animate-float"
          />
        </div>
      </div>
    </div>
  );
}
