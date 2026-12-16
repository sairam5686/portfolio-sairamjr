export interface SketchProps {
  roughness?: number;
  seed?: number;
  sketchColor?: string;
  bowing?: number;
  strokeWidth?: number;
  fillStyle?: "hachure" | "solid" | "zigzag" | "cross-hatch" | "dots" | "dashed";
  hachureGap?: number;
  hachureAngle?: number;
  fillWeight?: number;
}
