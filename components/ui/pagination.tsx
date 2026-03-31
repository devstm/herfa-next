"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface PaginationProps {
  current: number;
  total: number;
  pageSize?: number;
  onChange: (page: number) => void;
}

export function Pagination({
  current,
  total,
  pageSize = 5,
  onChange,
}: PaginationProps) {
  const totalPages = Math.ceil(total / pageSize);
  if (totalPages <= 1) return null;

  const pages: (number | string)[] = [];
  if (totalPages <= 7) {
    for (let i = 1; i <= totalPages; i += 1) pages.push(i);
  } else {
    pages.push(1);
    if (current > 3) pages.push("dots-start");
    for (
      let i = Math.max(2, current - 1);
      i <= Math.min(totalPages - 1, current + 1);
      i += 1
    ) {
      pages.push(i);
    }
    if (current < totalPages - 2) pages.push("dots-end");
    pages.push(totalPages);
  }

  return (
    <div className="flex items-center gap-1">
      <button
        type="button"
        onClick={() => current > 1 && onChange(current - 1)}
        disabled={current === 1}
        className={cn(
          "p-2 rounded-lg border transition-all text-sm",
          current === 1
            ? "border-gray-100 text-gray-300 cursor-not-allowed"
            : "border-gray-200 text-gray-600 hover:border-indigo-400 hover:text-indigo-600",
        )}
      >
        <ChevronLeft size={14} />
      </button>

      {pages.map((page) => {
        if (typeof page === "string") {
          return (
            <span key={page} className="px-2 text-gray-400 text-sm">
              …
            </span>
          );
        }
        return (
          <button
            key={page}
            type="button"
            onClick={() => onChange(page)}
            className={cn(
              "w-9 h-9 rounded-lg border text-sm font-medium transition-all",
              page === current
                ? "bg-indigo-600 border-indigo-600 text-white shadow-sm"
                : "border-gray-200 text-gray-600 hover:border-indigo-400 hover:text-indigo-600",
            )}
          >
            {page}
          </button>
        );
      })}

      <button
        type="button"
        onClick={() => current < totalPages && onChange(current + 1)}
        disabled={current === totalPages}
        className={cn(
          "p-2 rounded-lg border transition-all text-sm",
          current === totalPages
            ? "border-gray-100 text-gray-300 cursor-not-allowed"
            : "border-gray-200 text-gray-600 hover:border-indigo-400 hover:text-indigo-600",
        )}
      >
        <ChevronRight size={14} />
      </button>
    </div>
  );
}
