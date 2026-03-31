"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

interface StarRatingProps {
  value: number;
  onChange?: (value: number) => void;
  disabled?: boolean;
  size?: "sm" | "md" | "lg";
  allowHalf?: boolean;
}

const sizes = { sm: 14, md: 18, lg: 24 };

export function StarRating({
  value,
  onChange,
  disabled = false,
  size = "md",
  allowHalf = false,
}: StarRatingProps) {
  const [hovered, setHovered] = useState<number>(0);
  const px = sizes[size];
  const total = 5;

  const getStarFill = (starIndex: number, displayValue: number) => {
    const full = starIndex <= Math.floor(displayValue);
    const half =
      allowHalf &&
      !full &&
      starIndex === Math.ceil(displayValue) &&
      displayValue % 1 >= 0.5;
    return { full, half };
  };

  const displayValue = hovered || value;

  return (
    <div
      className="inline-flex gap-0.5"
      onMouseLeave={() => !disabled && setHovered(0)}
    >
      {Array.from({ length: total }, (_, i) => {
        const star = i + 1;
        const { full, half } = getStarFill(star, displayValue);
        let clipPath = "inset(0 100% 0 0)";
        if (full) clipPath = "none";
        else if (half) clipPath = "inset(0 50% 0 0)";

        return (
          <span
            key={star}
            className={cn(
              "relative select-none",
              !disabled && onChange && "cursor-pointer",
            )}
            onMouseMove={(e) => {
              if (disabled || !onChange) return;
              const rect = e.currentTarget.getBoundingClientRect();
              const isLeft = e.clientX - rect.left < rect.width / 2;
              setHovered(allowHalf && isLeft ? star - 0.5 : star);
            }}
            onClick={(e) => {
              if (disabled || !onChange) return;
              const rect = e.currentTarget.getBoundingClientRect();
              const isLeft = e.clientX - rect.left < rect.width / 2;
              const v = allowHalf && isLeft ? star - 0.5 : star;
              onChange(v);
            }}
            onKeyDown={(e) => {
              if (disabled || !onChange) return;
              if (e.key === "Enter" || e.key === " ") onChange(star);
            }}
            role={onChange && !disabled ? "button" : undefined}
            tabIndex={onChange && !disabled ? 0 : undefined}
          >
            <svg width={px} height={px} viewBox="0 0 24 24" fill="none">
              <path
                d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
                stroke="#d1d5db"
                strokeWidth="1.5"
                fill="#f3f4f6"
              />
            </svg>
            <svg
              width={px}
              height={px}
              viewBox="0 0 24 24"
              fill="none"
              className="absolute inset-0"
              style={{ clipPath }}
            >
              <path
                d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
                fill="#f59e0b"
                stroke="#f59e0b"
                strokeWidth="1.5"
              />
            </svg>
          </span>
        );
      })}
    </div>
  );
}
