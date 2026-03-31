"use client";

import { useRouter } from "next/navigation";
import Image from "next/image";
import { useTranslation } from "react-i18next";
import { MapPin, CheckCircle } from "lucide-react";

interface LocationItem {
  id: number;
  city: string;
}

interface WelcomeSearchProps {
  locations: LocationItem[];
  usersCount: number;
  servicesCount: number;
}

export function WelcomeSearch({ locations, usersCount, servicesCount }: WelcomeSearchProps) {
  const { t } = useTranslation();
  const router = useRouter();

  const stats = [
    { value: usersCount, label: t("stat-professionals") },
    { value: servicesCount, label: t("stat-services") },
    { value: locations.length, label: t("stat-locations") },
  ];

  const trustBadges = [t("home-trust-verified"), t("home-trust-rated"), t("home-trust-fast")];

  return (
    <div className="relative py-16 md:py-24">
      <div className="absolute top-0 start-0 w-96 h-96 bg-indigo-400/20 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/4 animate-blob pointer-events-none" />
      <div className="absolute bottom-0 end-0 w-96 h-96 bg-purple-400/20 rounded-full blur-3xl translate-x-1/2 translate-y-1/4 animate-blob animation-delay-2000 pointer-events-none" />
      <div className="absolute top-1/2 start-1/2 w-64 h-64 bg-pink-300/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 animate-blob animation-delay-4000 pointer-events-none" />

      <div className="relative flex flex-col md:flex-row items-center gap-12 lg:gap-20">
        {/* Text + CTA */}
        <div className="flex-1 flex flex-col gap-7">
          <span className="inline-flex items-center gap-2 self-start px-4 py-2 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-700 text-xs font-semibold tracking-wide shadow-sm">
            <span className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse" />
            {t("home-platform-badge")}
          </span>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 leading-tight">
            {t("home-welcome-search")}
          </h1>

          <div className="flex items-center gap-2">
            <div className="w-12 h-1.5 rounded-full bg-indigo-500" />
            <div className="w-4 h-1.5 rounded-full bg-purple-400" />
            <div className="w-2 h-1.5 rounded-full bg-pink-300" />
          </div>

          <div className="relative max-w-xs">
            <MapPin size={16} className="absolute start-3.5 top-1/2 -translate-y-1/2 text-indigo-500 pointer-events-none z-10" />
            <select
              defaultValue=""
              onChange={(e) => {
                if (e.target.value) router.push(`/search?location=${e.target.value}`);
              }}
              className="w-full ps-10 pe-10 py-3.5 rounded-2xl border-2 border-gray-200 bg-white text-gray-700 text-sm appearance-none outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all shadow-sm font-medium cursor-pointer hover:border-indigo-300 hover:shadow-md"
            >
              <option value="" disabled>{t("city")}</option>
              {locations.map((item) => (
                <option key={item.city} value={item.id}>{t(item.city)}</option>
              ))}
            </select>
            <span className="pointer-events-none absolute end-3.5 top-1/2 -translate-y-1/2 text-gray-400 text-xs">▼</span>
          </div>

          <div className="flex flex-wrap gap-3">
            {trustBadges.map((label) => (
              <span key={label} className="inline-flex items-center gap-1.5 text-xs text-gray-500 font-medium">
                <CheckCircle size={13} className="text-emerald-500 flex-shrink-0" />
                {label}
              </span>
            ))}
          </div>

          <div className="flex gap-8 pt-2 border-t border-gray-100">
            {stats.map((s, i) => (
              <div key={s.label} className="flex items-center gap-8">
                {i > 0 && <div className="w-px bg-gray-200 self-stretch" />}
                <div className="flex flex-col gap-0.5">
                  <span className="text-2xl font-extrabold text-indigo-600">
                    {s.value}{s.value > 0 ? "+" : ""}
                  </span>
                  <span className="text-xs text-gray-500 font-medium">{s.label}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Illustration */}
        <div className="flex-1 flex justify-center relative">
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-72 h-72 rounded-full bg-gradient-to-br from-indigo-200/40 to-purple-200/40 blur-2xl" />
          </div>
          <Image
            src="/images/welcome-page.svg"
            alt={t("home-welcome-illustration")}
            width={448}
            height={448}
            className="relative w-full max-w-md drop-shadow-xl animate-float"
            priority
          />
        </div>
      </div>
    </div>
  );
}
