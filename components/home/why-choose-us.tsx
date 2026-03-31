"use client";

import { useTranslation } from "react-i18next";
import { ShieldCheck, Banknote, MapPin, MessageSquare } from "lucide-react";

const features = [
  { icon: ShieldCheck, titleKey: "why-verified-title", descKey: "why-verified-desc", bg: "bg-indigo-50", iconColor: "text-indigo-600" },
  { icon: Banknote, titleKey: "why-free-title", descKey: "why-free-desc", bg: "bg-emerald-50", iconColor: "text-emerald-600" },
  { icon: MapPin, titleKey: "why-local-title", descKey: "why-local-desc", bg: "bg-amber-50", iconColor: "text-amber-600" },
  { icon: MessageSquare, titleKey: "why-fast-title", descKey: "why-fast-desc", bg: "bg-purple-50", iconColor: "text-purple-600" },
];

export function WhyChooseUs() {
  const { t } = useTranslation();

  return (
    <div>
      <div className="text-center mb-14">
        <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold bg-purple-100 text-purple-700 tracking-wide uppercase mb-4">
          {t("why-choose-us")}
        </span>
        <h2 className="headline-text">{t("why-choose-us")}</h2>
        <p className="mt-3 text-gray-500 max-w-xl mx-auto text-sm">{t("why-choose-us-subtitle")}</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {features.map((feature) => {
          const Icon = feature.icon;
          return (
            <div
              key={feature.titleKey}
              className="glass-card p-6 flex flex-col gap-4 hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
            >
              <div className={`w-12 h-12 rounded-xl ${feature.bg} flex items-center justify-center`}>
                <Icon size={24} className={feature.iconColor} strokeWidth={1.5} />
              </div>
              <div>
                <h3 className="font-semibold text-gray-800 text-sm">{t(feature.titleKey)}</h3>
                <p className="mt-1.5 text-xs text-gray-500 leading-relaxed">{t(feature.descKey)}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
