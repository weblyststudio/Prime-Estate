"use client";

import Image, { type ImageProps } from "next/image";
import { useState } from "react";

/**
 * next/image with a soft architectural gradient fallback —
 * if Unsplash is slow or blocked, the card still looks intentional.
 */
export default function SmartImage({ alt, className = "", ...props }: ImageProps) {
  const [failed, setFailed] = useState(false);

  return (
    <div className="absolute inset-0 overflow-hidden bg-gradient-to-br from-slate-200 via-emerald-50 to-slate-300">
      {/* Fallback pattern (visible while loading or on error) */}
      <div className="bg-blueprint absolute inset-0 opacity-60" aria-hidden />
      {!failed && (
        <Image
          alt={alt}
          className={`object-cover ${className}`}
          onError={() => setFailed(true)}
          fill
          {...props}
        />
      )}
    </div>
  );
}
