"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { useTranslation } from "react-i18next";
import { Search, ArrowRight } from "lucide-react";

export function SearchByName() {
  const { t } = useTranslation();
  const router = useRouter();
  const [searchValue, setSearchValue] = useState("");

  const handleSearch = () => {
    if (searchValue.trim()) {
      router.push(`/search?name=${encodeURIComponent(searchValue.trim())}`);
    }
  };

  return (
    <div className="relative">
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[600px] h-[600px] rounded-full border border-indigo-100/60" />
        <div className="absolute w-[450px] h-[450px] rounded-full border border-indigo-100/40" />
      </div>

      <div className="relative flex flex-col items-center gap-8 text-center">
        <span className="px-4 py-1.5 rounded-full bg-white border border-gray-200 text-gray-500 text-xs font-semibold shadow-sm">
          {t("search-section-badge")}
        </span>
        <div className="flex flex-col gap-3">
          <h2 className="headline-text mb-0">{t("home-search-name")}</h2>
          <p className="text-gray-400 text-sm max-w-md mx-auto">{t("search-section-subtitle")}</p>
        </div>

        <div className="w-full max-w-xl">
          <div className="flex items-center gap-3 p-2 ps-5 rounded-2xl bg-white border-2 border-gray-200 shadow-md focus-within:border-indigo-400 focus-within:shadow-lg focus-within:shadow-indigo-500/10 transition-all">
            <Search size={18} className="text-gray-400 flex-shrink-0" />
            <input
              type="text"
              placeholder={t("search-name")}
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSearch()}
              className="flex-1 bg-transparent text-sm text-gray-700 outline-none placeholder:text-gray-400"
            />
            <button
              type="button"
              onClick={handleSearch}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold transition-all hover:-translate-y-0.5 shadow-sm hover:shadow-indigo-500/30 hover:shadow-md flex-shrink-0"
            >
              {t("search")}
              <ArrowRight size={14} />
            </button>
          </div>
        </div>

        <div className="flex justify-center mt-2">
          <Image
            src="/images/searchByName.svg"
            alt={t("search-by-name-illustration")}
            width={320}
            height={320}
            className="w-full max-w-xs opacity-90 drop-shadow-md"
          />
        </div>
      </div>
    </div>
  );
}
