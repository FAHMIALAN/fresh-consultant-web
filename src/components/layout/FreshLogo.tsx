import React from "react";
import { cn } from "@/lib/utils";

interface FreshLogoProps {
  variant?: "color" | "white";
  className?: string;
}

/**
 * Logo resmi FRESH Consultant (lengkung gelombang oval + tipografi Playfair Display FRESH & Consultant).
 */
export function FreshLogo({ variant = "color", className }: FreshLogoProps) {
  const isWhite = variant === "white";

  return (
    <span
      className={cn("inline-flex items-center select-none", className)}
      aria-label="FRESH Consultant"
    >
      <svg
        width="136"
        height="46"
        viewBox="0 0 136 46"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-10 w-auto"
      >
        {/* Garis Lengkung Atas Luar */}
        <path
          d="M20 18.5C29 6.5 64 2 96 4.5C114 6 123 11.5 117 18"
          stroke={isWhite ? "#FFFFFF" : "#1E88E5"}
          strokeWidth="2.1"
          strokeLinecap="round"
        />
        {/* Garis Aksen Atas Dalam */}
        <path
          d="M34 11.5C54 5.5 85 5 104 9"
          stroke={isWhite ? "rgba(255,255,255,0.45)" : "#93C5FD"}
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        {/* Garis Lengkung Bawah Luar */}
        <path
          d="M108 31C93 41 52 44.5 24 41.5C12 40 9 35 16 29.5"
          stroke={isWhite ? "#FFFFFF" : "#135296"}
          strokeWidth="2.1"
          strokeLinecap="round"
        />
        {/* Teks Logo FRESH */}
        <text
          x="68"
          y="24.5"
          textAnchor="middle"
          fill={isWhite ? "#FFFFFF" : "#135296"}
          style={{
            fontFamily: "var(--font-playfair-display), Georgia, serif",
            fontSize: "19px",
            fontWeight: 800,
            letterSpacing: "0.06em",
          }}
        >
          FRESH
        </text>
        {/* Teks Logo Consultant */}
        <text
          x="68"
          y="35.5"
          textAnchor="middle"
          fill={isWhite ? "#E2E8F0" : "#0F3D73"}
          style={{
            fontFamily: "var(--font-plus-jakarta-sans), sans-serif",
            fontSize: "11.5px",
            fontWeight: 800,
            letterSpacing: "0.02em",
          }}
        >
          Consultant
        </text>
      </svg>
    </span>
  );
}
