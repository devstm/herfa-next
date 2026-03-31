"use client";

import { useState, useRef, useEffect } from "react";
import { ChevronDown, X } from "lucide-react";
import { cn } from "@/lib/utils";

interface Option {
  value: number;
  label: string;
}

interface MultiSelectProps {
  label?: string;
  placeholder?: string;
  options: Option[];
  value: number[];
  onChange: (values: number[]) => void;
  disabled?: boolean;
  error?: string;
}

export function MultiSelect({
  label,
  placeholder,
  options,
  value,
  onChange,
  disabled,
  error,
}: MultiSelectProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  const toggle = (id: number) => {
    if (value.includes(id)) {
      onChange(value.filter((v) => v !== id));
    } else {
      onChange([...value, id]);
    }
  };

  const remove = (id: number, e: React.MouseEvent) => {
    e.stopPropagation();
    onChange(value.filter((v) => v !== id));
  };

  const selectedLabels = options.filter((o) => value.includes(o.value));

  return (
    <div className="flex flex-col gap-1 w-full relative" ref={ref}>
      {label && (
        <span className="text-sm font-medium text-gray-700">{label}</span>
      )}
      <div
        role="button"
        tabIndex={0}
        onClick={() => !disabled && setOpen((v) => !v)}
        onKeyDown={(e) =>
          e.key === "Enter" && !disabled && setOpen((v) => !v)
        }
        className={cn(
          "min-h-[38px] w-full px-3 py-1.5 pe-8 rounded-lg border bg-white/80",
          "flex flex-wrap gap-1 items-center cursor-pointer",
          "transition-all duration-200 outline-none text-sm",
          disabled && "opacity-50 cursor-not-allowed",
          open
            ? "border-indigo-500 ring-2 ring-indigo-500/20"
            : error
              ? "border-red-400"
              : "border-gray-200",
        )}
      >
        {selectedLabels.length === 0 && (
          <span className="text-gray-400">{placeholder}</span>
        )}
        {selectedLabels.map((opt) => (
          <span
            key={opt.value}
            className="inline-flex items-center gap-1 bg-indigo-100 text-indigo-700 rounded-md px-2 py-0.5 text-xs font-medium"
          >
            {opt.label}
            <button
              type="button"
              onClick={(e) => remove(opt.value, e)}
              className="hover:text-indigo-900"
            >
              <X size={10} />
            </button>
          </span>
        ))}
        <ChevronDown
          size={14}
          className={cn(
            "absolute end-2.5 top-1/2 -translate-y-1/2 text-gray-400 transition-transform",
            open && "rotate-180",
          )}
        />
      </div>

      {open && !disabled && (
        <div className="absolute z-50 top-full mt-1 w-full bg-white rounded-xl border border-gray-200 shadow-lg max-h-52 overflow-y-auto">
          {options.length === 0 ? (
            <p className="px-3 py-2 text-sm text-gray-400">No options</p>
          ) : (
            options.map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => toggle(opt.value)}
                className={cn(
                  "w-full text-start px-3 py-2 text-sm hover:bg-indigo-50 transition-colors",
                  value.includes(opt.value) &&
                    "bg-indigo-50 text-indigo-700 font-medium",
                )}
              >
                {opt.label}
              </button>
            ))
          )}
        </div>
      )}
      {error && <p className="text-xs text-red-500">{error}</p>}
    </div>
  );
}
