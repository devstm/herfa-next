"use client";

import { useState, useEffect } from "react";
import { Search, SlidersHorizontal } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Select } from "@/components/ui/select";
import { MultiSelect } from "@/components/ui/multi-select";
import type { UserData } from "./user-card";

type LocationItem = { id: number; city: string };
type ServiceItem = { id: number; name: string };
type SubServiceItem = { id: number; name: string };

interface FilterSectionProps {
  locations: LocationItem[];
  services: ServiceItem[];
  initialLocation: number;
  initialService: number;
  initialName: string;
  onResults: (users: UserData[], count: number) => void;
  onLoading: (loading: boolean) => void;
  onError: (error: string) => void;
  page: number;
  setPage: (page: number) => void;
}

export function FilterSection({
  locations,
  services,
  initialLocation,
  initialService,
  initialName,
  onResults,
  onLoading,
  onError,
  page,
  setPage,
}: FilterSectionProps) {
  const { t } = useTranslation();

  const [mainServiceId, setMainServiceId] = useState<number>(initialService);
  const [subService, setSubService] = useState<number[]>([]);
  const [name, setName] = useState<string>(initialName);
  const [locationInput, setLocationInput] = useState<number>(initialLocation);
  const [subServices, setSubServices] = useState<SubServiceItem[]>([]);

  useEffect(() => {
    const serviceId = mainServiceId || initialService;
    if (!serviceId) return;
    fetch(`/api/v1/subservices/${serviceId}`)
      .then((r) => r.json())
      .then((data) => setSubServices(Array.isArray(data) ? data : []))
      .catch(() => setSubServices([]));
  }, [mainServiceId, initialService]);

  useEffect(() => {
    const params = new URLSearchParams();
    const serviceQuery = mainServiceId || initialService;
    const locationQuery = locationInput || initialLocation;
    if (serviceQuery) params.set("service", String(serviceQuery));
    if (subService.length) params.set("subservice", subService.join(","));
    if (locationQuery) params.set("location", String(locationQuery));
    if (name) params.set("name", name);
    params.set("page", String(page));

    onLoading(true);
    fetch(`/api/v1/provider?${params.toString()}`)
      .then(async (r) => {
        if (!r.ok) {
          const text = await r.text();
          throw new Error(`API error ${r.status}: ${text.slice(0, 120)}`);
        }
        return r.json();
      })
      .then((data) => {
        onError("");
        onResults(data.data ?? [], data.count ?? 0);
        onLoading(false);
      })
      .catch((err: Error) => {
        onError(err.message);
        onLoading(false);
      });
  }, [mainServiceId, subService, locationInput, page, name]);

  return (
    <div className="glass-card p-6 h-fit">
      <div className="flex items-center gap-2 mb-5">
        <SlidersHorizontal size={18} className="text-indigo-600" />
        <h2 className="text-base font-semibold text-gray-800">
          {t("filter-heading")}
        </h2>
      </div>

      <div className="flex flex-col gap-4">
        {/* Name search */}
        <div className="flex flex-col gap-1">
          <label
            htmlFor="filter-name"
            className="text-sm font-medium text-gray-700"
          >
            {t("home-search-name")}
          </label>
          <div className="relative">
            <Search
              size={14}
              className="absolute start-3 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              id="filter-name"
              type="text"
              placeholder={t("search-name")}
              defaultValue={initialName}
              onChange={(e) => {
                setName(e.target.value);
                setPage(1);
              }}
              className="w-full ps-8 pe-3 py-2 rounded-lg border border-gray-200 bg-white/80 text-sm text-gray-700 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition-all"
            />
          </div>
        </div>

        {/* Main service */}
        <Select
          label={t("search-by-main-service")}
          placeholder={t("service")}
          options={services.map((s) => ({ value: s.id, label: t(s.name) }))}
          value={mainServiceId || initialService || ""}
          onChange={(val) => {
            setMainServiceId(+val);
            setSubService([]);
            setPage(1);
          }}
        />

        {/* Sub services */}
        <MultiSelect
          label={t("search-by-sub-service")}
          placeholder={t("subService")}
          options={subServices.map((s) => ({ value: s.id, label: t(s.name) }))}
          value={subService}
          onChange={(val) => {
            setSubService(val);
            setPage(1);
          }}
          disabled={!mainServiceId && !initialService}
        />

        {/* Location */}
        <Select
          label={t("home-search-location")}
          placeholder={t("city")}
          options={locations.map((l) => ({ value: l.id, label: t(l.city) }))}
          value={locationInput || initialLocation || ""}
          onChange={(val) => {
            setLocationInput(+val);
            setPage(1);
          }}
        />
      </div>
    </div>
  );
}
