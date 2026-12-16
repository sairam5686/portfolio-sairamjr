"use client";

import { useEffect, useRef } from "react";
import rough from "roughjs";

import type { SketchProps } from "./types";

interface RoughSvgProps extends SketchProps {
  shape: "rectangle" | "path" | "line-vertical";
  path?: string;
  fill?: string;
  width?: number;
  height?: number;
}

export function RoughSvg({
  shape,
  path,
  roughness = 1.2,
  seed = 1,
  sketchColor = "currentColor",
  fill,
  fillStyle = "solid",
  bowing = 0.8,
  strokeWidth = 1.2,
  hachureGap,
  hachureAngle,
  fillWeight,
}: RoughSvgProps) {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;

    svg.replaceChildren();
    const rc = rough.svg(svg, { options: { seed, roughness, bowing } });
    const options = {
      roughness,
      bowing,
      stroke: sketchColor,
      strokeWidth,
      fill,
      fillStyle,
      hachureGap,
      hachureAngle,
      fillWeight,
    };

    let node: SVGElement;
    if (shape === "rectangle") {
      node = rc.rectangle(1, 1, 98, 28, options) as unknown as SVGElement;
    } else if (shape === "line-vertical") {
      node = rc.line(3, 2, 3, 38, options) as unknown as SVGElement;
    } else {
      node = rc.path(
        path ?? "M 2 4 Q 40 1 80 5 T 160 3",
        options,
      ) as unknown as SVGElement;
    }

    svg.appendChild(node);
  }, [
    bowing,
    fill,
    fillStyle,
    fillWeight,
    hachureAngle,
    hachureGap,
    path,
    roughness,
    seed,
    shape,
    sketchColor,
    strokeWidth,
  ]);

  return (
    <svg
      ref={svgRef}
      aria-hidden="true"
      viewBox={shape === "line-vertical" ? "0 0 6 40" : "0 0 100 30"}
      preserveAspectRatio="none"
      className="h-full w-full"
    />
  );
}
