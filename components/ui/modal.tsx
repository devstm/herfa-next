"use client";

import { useEffect } from "react";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";
import { HerfaButton } from "./herfa-button";

interface ModalProps {
  visible: boolean;
  title?: string;
  onOk?: () => void;
  onCancel: () => void;
  okText?: string;
  cancelText?: string;
  children: React.ReactNode;
  loading?: boolean;
  size?: "sm" | "md" | "lg";
}

const sizes = { sm: "max-w-sm", md: "max-w-md", lg: "max-w-2xl" };

export function Modal({
  visible,
  title,
  onOk,
  onCancel,
  okText = "OK",
  cancelText = "Cancel",
  children,
  loading,
  size = "md",
}: ModalProps) {
  useEffect(() => {
    document.body.style.overflow = visible ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [visible]);

  if (!visible) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
    >
      <div
        className="absolute inset-0 bg-black/30 backdrop-blur-sm"
        onClick={onCancel}
        role="button"
        tabIndex={-1}
        onKeyDown={(e) => e.key === "Escape" && onCancel()}
        aria-label="Close modal"
      />
      <div
        className={cn(
          "relative w-full bg-white/95 rounded-2xl shadow-2xl border border-white/60",
          "p-6 max-h-[90vh] overflow-y-auto",
          sizes[size],
        )}
      >
        <div className="flex items-center justify-between mb-5">
          {title && (
            <h3 className="text-lg font-semibold text-gray-800">{title}</h3>
          )}
          <button
            type="button"
            onClick={onCancel}
            className="ms-auto p-1.5 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        <div className="mb-6">{children}</div>

        {onOk && (
          <div className="flex justify-end gap-3">
            <HerfaButton variant="outline" onClick={onCancel}>
              {cancelText}
            </HerfaButton>
            <HerfaButton variant="primary" onClick={onOk} loading={loading}>
              {okText}
            </HerfaButton>
          </div>
        )}
      </div>
    </div>
  );
}
