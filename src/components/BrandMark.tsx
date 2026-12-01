import React from "react";
import Image from "next/image";

interface BrandMarkProps {
  showStatus?: boolean;
  size?: "sm" | "md";
}

export function BrandMark({ showStatus = false, size = "md" }: BrandMarkProps) {
  const heightClass = size === "sm" ? "h-7 w-auto sm:h-8" : "h-9 w-auto sm:h-10";

  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <Image
        src="/logo-frdoc.png"
        alt="FRdoc"
        width={949}
        height={184}
        preload={size === "md"}
        className={`${heightClass} object-contain`}
      />
      {showStatus ? (
        <span className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-sky-200/80 bg-gradient-to-r from-emerald-50 to-sky-50 px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-emerald-700">
          <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-emerald-500 to-sky-500" />
          2.0
        </span>
      ) : null}
    </span>
  );
}
