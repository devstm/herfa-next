"use client";

import Link from "next/link";
import Image from "next/image";
import { useTranslation } from "react-i18next";

interface ServiceCardProps {
  service: string;
  id: number;
  index: number;
}

const COLORS = [
  { icon: "bg-indigo-50 group-hover:bg-indigo-100", border: "hover:border-indigo-200", text: "group-hover:text-indigo-600" },
  { icon: "bg-violet-50 group-hover:bg-violet-100", border: "hover:border-violet-200", text: "group-hover:text-violet-600" },
  { icon: "bg-pink-50 group-hover:bg-pink-100", border: "hover:border-pink-200", text: "group-hover:text-pink-600" },
  { icon: "bg-amber-50 group-hover:bg-amber-100", border: "hover:border-amber-200", text: "group-hover:text-amber-600" },
  { icon: "bg-teal-50 group-hover:bg-teal-100", border: "hover:border-teal-200", text: "group-hover:text-teal-600" },
  { icon: "bg-sky-50 group-hover:bg-sky-100", border: "hover:border-sky-200", text: "group-hover:text-sky-600" },
  { icon: "bg-rose-50 group-hover:bg-rose-100", border: "hover:border-rose-200", text: "group-hover:text-rose-600" },
  { icon: "bg-emerald-50 group-hover:bg-emerald-100", border: "hover:border-emerald-200", text: "group-hover:text-emerald-600" },
];

export function MainServicesCard({ service, id, index }: ServiceCardProps) {
  const { t } = useTranslation();
  const color = COLORS[index % COLORS.length];

  return (
    <Link
      href={`/search?service=${id}`}
      className={`group flex flex-col items-center gap-3 p-5 rounded-2xl bg-white border border-gray-100 shadow-sm transition-all duration-300 hover:shadow-lg hover:-translate-y-1.5 cursor-pointer ${color.border}`}
    >
      <div className={`w-16 h-16 rounded-2xl flex items-center justify-center p-3 transition-colors duration-300 ${color.icon}`}>
        <Image src={`/images/${id}.png`} alt={t(service)} width={64} height={64} className="w-full h-full object-contain" />
      </div>
      <p className={`text-sm font-semibold text-gray-600 text-center transition-colors duration-200 ${color.text}`}>
        {t(service)}
      </p>
    </Link>
  );
}
