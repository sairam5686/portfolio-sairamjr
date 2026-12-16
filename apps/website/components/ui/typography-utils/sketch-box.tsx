"use client";

import type { HTMLAttributes, ReactNode } from "react";

import type { SketchProps } from "./types";
import { RoughSvg } from "./rough-svg";

interface SketchBoxProps
  extends HTMLAttributes<HTMLSpanElement>,
    SketchProps {
  children: ReactNode;
  contentStyle?: React.CSSProperties;
  fill?: string;
  animate?: boolean;
}

export function SketchBox({
  children,
  className,
  style,
  contentStyle,
  fill,
  roughness,
  seed,
  sketchColor,
  bowing,
  fillStyle,
  strokeWidth,
  hachureGap,
  hachureAngle,
  fillWeight,
}: SketchBoxProps) {
  return (
    <span className={className} style={{ position: "relative", ...style }}>
      <span
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 0,
        }}
      >
        <RoughSvg
          shape="rectangle"
          roughness={roughness}
          seed={seed}
          sketchColor={sketchColor}
          fill={fill}
          fillStyle={fillStyle}
          bowing={bowing}
          strokeWidth={strokeWidth}
          hachureGap={hachureGap}
          hachureAngle={hachureAngle}
          fillWeight={fillWeight}
        />
      </span>
      <span style={{ position: "relative", zIndex: 1, ...contentStyle }}>
        {children}
      </span>
    </span>
  );
}
