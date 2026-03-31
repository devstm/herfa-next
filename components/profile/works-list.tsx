"use client";

import { Inbox, Loader2 } from "lucide-react";
import { useTranslation } from "react-i18next";
import { WorkCard, type WorkItem } from "./work-card";
import { Pagination } from "@/components/ui/pagination";

interface WorksListProps {
  works: WorkItem[];
  page: number;
  onPageChange: (page: number) => void;
  resultCount: number;
  isAuth: boolean;
  isLoading: boolean;
  error: string;
  updateWork: (id: number, work: any) => void;
  deleteWork: (id: number) => void;
}

export function WorksList({
  works,
  page,
  onPageChange,
  resultCount,
  isAuth,
  isLoading,
  error,
  updateWork,
  deleteWork,
}: WorksListProps) {
  const { t } = useTranslation();

  return (
    <div className="mt-6">
      {isLoading ? (
        <div className="flex justify-center py-16">
          <Loader2 size={32} className="animate-spin text-indigo-500" />
        </div>
      ) : error ? (
        <div className="glass-card p-6 text-center text-red-500 text-sm">
          {error}
        </div>
      ) : works?.length ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {works.map((work) => (
            <WorkCard
              key={work.id}
              work={work}
              isAuth={isAuth}
              updateWork={updateWork}
              deleteWork={deleteWork}
            />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-16 gap-3 text-gray-400">
          <Inbox size={40} className="opacity-40" />
          <p className="text-sm">{t("no-data")}</p>
        </div>
      )}

      {works?.length > 0 && (
        <div className="flex justify-center mt-8">
          <Pagination
            current={page}
            total={resultCount}
            pageSize={5}
            onChange={onPageChange}
          />
        </div>
      )}
    </div>
  );
}
