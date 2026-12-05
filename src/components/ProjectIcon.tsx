"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";

interface ProjectIconProps {
  icon?: string;
  title: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const SIZE_CLASSES: Record<NonNullable<ProjectIconProps["size"]>, string> = {
  sm: "h-9 w-9 rounded-lg",
  md: "h-10 w-10 rounded-xl",
  lg: "h-12 w-12 sm:h-14 sm:w-14 rounded-2xl",
};

const FALLBACK_PADDING: Record<NonNullable<ProjectIconProps["size"]>, string> = {
  sm: "p-1",
  md: "p-1.5",
  lg: "p-2",
};

export const ProjectIcon: React.FC<ProjectIconProps> = ({
  icon,
  title,
  size = "md",
  className = "",
}) => {
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [hasError, setHasError] = useState(false);
  const [isSquare, setIsSquare] = useState(false);

  const evaluateAspect = useCallback((img: HTMLImageElement | null) => {
    if (!img || img.naturalWidth === 0 || img.naturalHeight === 0) return;
    const ratioDiff =
      Math.abs(img.naturalWidth - img.naturalHeight) /
      Math.max(img.naturalWidth, img.naturalHeight);
    setIsSquare(ratioDiff < 0.15);
  }, []);

  useEffect(() => {
    setHasError(false);
    setIsSquare(false);
    if (imgRef.current && imgRef.current.complete) {
      evaluateAspect(imgRef.current);
    }
  }, [icon, evaluateAspect]);

  const showCustomIcon = Boolean(icon) && !hasError;

  return (
    <div
      className={`flex shrink-0 items-center justify-center overflow-hidden border border-white/10 bg-gradient-to-b from-zinc-800/80 to-zinc-950/90 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08)] ${SIZE_CLASSES[size]} ${className}`}
    >
      {showCustomIcon ? (
        <img
          ref={imgRef}
          src={icon}
          alt={`${title} Icon`}
          onLoad={(e) => evaluateAspect(e.currentTarget)}
          onError={() => setHasError(true)}
          className={
            isSquare
              ? "h-full w-full object-cover scale-[1.02]"
              : "h-full w-full object-contain p-1"
          }
        />
      ) : (
        <img
          src="/assets/mellow-mark-2d-white.png"
          alt="Mellow Solutions"
          className={`h-full w-full object-contain opacity-55 ${FALLBACK_PADDING[size]}`}
        />
      )}
    </div>
  );
};
