"use client";

import React, { useState, useEffect } from "react";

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
  const [hasError, setHasError] = useState(false);
  const [isSquare, setIsSquare] = useState(true);

  useEffect(() => {
    setHasError(false);
    setIsSquare(true);
  }, [icon]);

  const showCustomIcon = Boolean(icon) && !hasError;

  const handleLoad = (e: React.SyntheticEvent<HTMLImageElement>) => {
    const { naturalWidth, naturalHeight } = e.currentTarget;
    if (naturalWidth > 0 && naturalHeight > 0) {
      const ratioDiff =
        Math.abs(naturalWidth - naturalHeight) /
        Math.max(naturalWidth, naturalHeight);
      setIsSquare(ratioDiff < 0.15);
    }
  };

  return (
    <div
      className={`flex shrink-0 items-center justify-center overflow-hidden border border-white/10 bg-gradient-to-b from-zinc-800/80 to-zinc-950/90 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08)] ${SIZE_CLASSES[size]} ${className}`}
    >
      {showCustomIcon ? (
        <img
          src={icon}
          alt={`${title} Icon`}
          loading="lazy"
          onLoad={handleLoad}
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
          loading="lazy"
          className={`h-full w-full object-contain opacity-55 ${FALLBACK_PADDING[size]}`}
        />
      )}
    </div>
  );
};
