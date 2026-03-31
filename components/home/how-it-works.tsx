"use client";

import { useTranslation } from "react-i18next";
import { Search, UserCircle, MessageCircle } from "lucide-react";

const steps = [
  { icon: Search, key: "step-1", color: "bg-indigo-100 text-indigo-600" },
  { icon: UserCircle, key: "step-2", color: "bg-purple-100 text-purple-600" },
  { icon: MessageCircle, key: "step-3", color: "bg-pink-100 text-pink-600" },
];

export function HowItWorks() {
  const { t } = useTranslation();

  return (
    <div>
      <div className="text-center mb-14">
        <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold bg-indigo-100 text-indigo-700 tracking-wide uppercase mb-4">
          {t("how-it-works")}
        </span>
        <h2 className="headline-text">{t("how-it-works")}</h2>
        <p className="mt-3 text-gray-500 max-w-xl mx-auto text-sm">{t("how-it-works-subtitle")}</p>
      </div>

      <div className="relative grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="hidden md:block absolute top-10 start-1/6 end-1/6 h-px bg-gradient-to-r from-indigo-200 via-purple-200 to-pink-200" />
        {steps.map((step, index) => {
          const Icon = step.icon;
          return (
            <div key={step.key} className="relative flex flex-col items-center text-center gap-4">
              <div className="relative">
                <div className={`w-20 h-20 rounded-2xl flex items-center justify-center shadow-md ${step.color} z-10 relative`}>
                  <Icon size={32} strokeWidth={1.5} />
                </div>
                <span className="absolute -top-2 -end-2 w-6 h-6 rounded-full bg-white border-2 border-indigo-300 text-indigo-600 text-xs font-bold flex items-center justify-center shadow-sm">
                  {index + 1}
                </span>
              </div>
              <div>
                <h3 className="text-base font-semibold text-gray-800">{t(`${step.key}-title`)}</h3>
                <p className="mt-1.5 text-sm text-gray-500 leading-relaxed">{t(`${step.key}-desc`)}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
