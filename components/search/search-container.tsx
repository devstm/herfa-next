"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { Inbox, Loader2 } from "lucide-react";
import { useTranslation } from "react-i18next";
import { FilterSection } from "./filter-section";
import { UserCard, type UserData } from "./user-card";
import { Pagination } from "@/components/ui/pagination";

type LocationItem = { id: number; city: string };
type ServiceItem = { id: number; name: string };

interface SearchContainerProps {
  locations: LocationItem[];
  services: ServiceItem[];
}

export function SearchContainer({ locations, services }: SearchContainerProps) {
  const { t } = useTranslation();
  const searchParams = useSearchParams();

  const initialLocation = Number(searchParams.get("location") ?? 0);
  const initialService = Number(searchParams.get("service") ?? 0);
  const initialName = searchParams.get("name") ?? "";

  const [users, setUsers] = useState<UserData[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [page, setPage] = useState(1);
  const [resultCount, setResultCount] = useState(0);

  const handleResults = (data: UserData[], count: number) => {
    setUsers(data);
    setResultCount(count);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row gap-6">
        {/* Filter sidebar */}
        <aside className="w-full md:w-64 shrink-0">
          <FilterSection
            locations={locations}
            services={services}
            initialLocation={initialLocation}
            initialService={initialService}
            initialName={initialName}
            onResults={handleResults}
            onLoading={setIsLoading}
            onError={setError}
            page={page}
            setPage={setPage}
          />
        </aside>

        {/* Results */}
        <div className="flex-1 min-w-0">
          {isLoading ? (
            <div className="flex justify-center items-center py-20">
              <Loader2 size={32} className="animate-spin text-indigo-500" />
            </div>
          ) : error ? (
            <div className="glass-card p-6 text-center text-red-500 text-sm">
              {error}
            </div>
          ) : users.length > 0 ? (
            <div className="flex flex-col gap-4">
              {users.map((user) => (
                <UserCard key={user.id} user={user} />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-20 gap-3 text-gray-400">
              <Inbox size={48} className="opacity-30" />
              <p className="text-sm">{t("no-data")}</p>
            </div>
          )}

          {users.length > 0 && (
            <div className="flex justify-center mt-8">
              <Pagination
                current={page}
                total={resultCount}
                pageSize={5}
                onChange={setPage}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
