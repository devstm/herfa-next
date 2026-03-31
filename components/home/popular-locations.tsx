"use client";

import { useRouter } from "next/navigation";
import { useTranslation } from "react-i18next";
import { MapPin, ArrowRight } from "lucide-react";

interface LocationItem {
  id: number;
  city: string;
}

interface PopularLocationsProps {
  locations: LocationItem[];
}

const cardColors = [
  "from-indigo-500/10 to-indigo-500/5 border-indigo-200 hover:border-indigo-400",
  "from-purple-500/10 to-purple-500/5 border-purple-200 hover:border-purple-400",
  "from-pink-500/10 to-pink-500/5 border-pink-200 hover:border-pink-400",
  "from-amber-500/10 to-amber-500/5 border-amber-200 hover:border-amber-400",
  "from-emerald-500/10 to-emerald-500/5 border-emerald-200 hover:border-emerald-400",
  "from-sky-500/10 to-sky-500/5 border-sky-200 hover:border-sky-400",
];
const iconColors = ["text-indigo-500", "text-purple-500", "text-pink-500", "text-amber-500", "text-emerald-500", "text-sky-500"];

export function PopularLocations({ locations }: PopularLocationsProps) {
  const { t } = useTranslation();
  const router = useRouter();

  return (
    <div>
      <div className="text-center mb-14">
        <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-700 tracking-wide uppercase mb-4">
          {t("popular-locations")}
        </span>
        <h2 className="headline-text">{t("popular-locations")}</h2>
        <p className="mt-3 text-gray-500 max-w-xl mx-auto text-sm">{t("popular-locations-subtitle")}</p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        {locations.map((loc, index) => {
          const colorClass = cardColors[index % cardColors.length];
          const iconClass = iconColors[index % iconColors.length];
          return (
            <button
              type="button"
              key={loc.id}
              onClick={() => router.push(`/search?location=${loc.id}`)}
              className={`group relative bg-gradient-to-br ${colorClass} border rounded-2xl p-5 text-start transition-all duration-300 hover:shadow-md hover:-translate-y-0.5`}
            >
              <MapPin size={20} className={`${iconClass} mb-3`} strokeWidth={1.5} />
              <p className="text-sm font-medium text-gray-800">{t(loc.city)}</p>
              <span className={`mt-2 inline-flex items-center gap-1 text-xs ${iconClass} opacity-0 group-hover:opacity-100 transition-opacity`}>
                {t("explore-location")}
                <ArrowRight size={12} />
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
