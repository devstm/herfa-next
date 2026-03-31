"use client";

import { useTranslation } from "react-i18next";
import { MainServicesCard } from "./main-services-card";

interface ServiceItem {
  id: number;
  name: string;
}

interface MainServicesProps {
  services: ServiceItem[];
}

export function MainServices({ services }: MainServicesProps) {
  const { t } = useTranslation();

  return (
    <div>
      <div className="flex flex-col items-center gap-3 mb-12">
        <span className="px-4 py-1.5 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-600 text-xs font-semibold tracking-wide">
          {t("services-badge")}
        </span>
        <h2 className="headline-text mb-0">{t("home-main-services")}</h2>
        <p className="text-gray-400 text-sm text-center max-w-sm">{t("services-subtitle")}</p>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {services.map((item, index) => (
          <MainServicesCard key={item.name} service={item.name} id={item.id} index={index} />
        ))}
      </div>
    </div>
  );
}
