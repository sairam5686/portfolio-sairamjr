"use client";

import React, { useState, useRef } from "react";
import {
  motion,
  useTransform,
  AnimatePresence,
  useMotionValue,
  useSpring,
} from "motion/react";
import { cn } from "@/lib/utils";

export const AnimatedTooltip = ({
  items,
  variant = "popover",
}: {
  items: {
    id: number;
    name: string;
    designation?: string;
    image?: string;
    imageClassName?: string;
  }[];
  variant?: "popover" | "compact";
}) => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [expandedWidth, setExpandedWidth] = useState(36);
  const springConfig = { stiffness: 100, damping: 15 };
  const x = useMotionValue(0);
  const animationFrameRef = useRef<number | null>(null);

  const rotate = useSpring(
    useTransform(x, [-100, 100], [-45, 45]),
    springConfig,
  );
  const translateX = useSpring(
    useTransform(x, [-100, 100], [-50, 50]),
    springConfig,
  );

  const handleMouseMove = (event: any) => {
    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current);
    }

    animationFrameRef.current = requestAnimationFrame(() => {
      const halfWidth = event.target.offsetWidth / 2;
      x.set(event.nativeEvent.offsetX - halfWidth);
    });
  };

  return (
    <>
      {items.map((item) => (
        <motion.div
          animate={
            variant === "compact"
              ? { width: hoveredIndex === item.id ? expandedWidth : 36 }
              : undefined
          }
          transition={{
            width: {
              duration: 0.35,
              ease: [0.4, 0, 0.2, 1],
            },
          }}
          className={cn(
            "group relative shrink-0",
            variant === "compact" ? "-mr-2 h-9 w-9" : "-mr-4",
            variant === "compact" && hoveredIndex === item.id && "z-30",
          )}
          key={item.id}
          onMouseEnter={(event) => {
            if (variant === "compact") {
              const label = event.currentTarget.querySelector<HTMLElement>(
                "[data-tooltip-label]",
              );
              if (label) {
                setExpandedWidth(54 + label.scrollWidth);
              }
            }
            setHoveredIndex(item.id);
          }}
          onMouseLeave={() => setHoveredIndex(null)}
        >
          <AnimatePresence>
            {variant === "popover" && hoveredIndex === item.id && (
              <motion.div
                initial={{ opacity: 0, y: 20, scale: 0.6 }}
                animate={{
                  opacity: 1,
                  y: 0,
                  scale: 1,
                  transition: {
                    type: "spring",
                    stiffness: 260,
                    damping: 10,
                  },
                }}
                exit={{ opacity: 0, y: 20, scale: 0.6 }}
                style={{
                  translateX: translateX,
                  rotate: rotate,
                  whiteSpace: "nowrap",
                }}
                className="absolute -top-16 left-1/2 z-50 flex -translate-x-1/2 flex-col items-center justify-center rounded-md bg-background/50 px-4 py-2 text-xs text-foreground shadow-xl ring-1 ring-foreground/20 backdrop-blur-xl backdrop-saturate-150"
              >
                <div className="absolute inset-x-10 -bottom-px z-30 h-px w-[20%] bg-gradient-to-r from-transparent via-emerald-500 to-transparent" />
                <div className="absolute -bottom-px left-10 z-30 h-px w-[40%] bg-gradient-to-r from-transparent via-sky-500 to-transparent" />
                <div className="relative z-30 text-base font-bold text-foreground">
                  {item.name}
                </div>
                {item.designation && (
                  <div className="text-xs text-foreground">{item.designation}</div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
          {variant === "compact" ? (
            <motion.div
              initial={false}
              animate={{
                clipPath:
                  hoveredIndex === item.id
                    ? "inset(0 0 0 0 round 9999px)"
                    : "inset(0 calc(100% - 36px) 0 0 round 9999px)",
              }}
              transition={{
                clipPath: {
                  duration: 0.35,
                  ease: [0.4, 0, 0.2, 1],
                },
              }}
              className={cn(
                "absolute left-0 top-0 z-30 flex h-9 w-max items-center gap-1.5 overflow-hidden rounded-full pr-3 transition-colors",
                hoveredIndex === item.id
                  ? "bg-background/50 text-foreground shadow-lg ring-1 ring-foreground/20 backdrop-blur-xl backdrop-saturate-150"
                  : "bg-transparent",
              )}
            >
              {item.image ? (
                <img
                  height={36}
                  width={36}
                  src={item.image}
                  alt={item.name}
                  className={cn(
                    "relative !m-0 h-9 w-9 shrink-0 rounded-full border-2 border-white object-cover object-top !p-0",
                    item.imageClassName,
                  )}
                />
              ) : (
                <span
                  role="img"
                  aria-label={item.name}
                  className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 border-border bg-muted font-medium text-foreground text-xs"
                >
                  {item.name.slice(0, 1).toUpperCase()}
                </span>
              )}
              <span
                data-tooltip-label
                aria-hidden="true"
                className="pointer-events-none absolute invisible whitespace-nowrap pr-1 font-medium text-foreground text-xs"
              >
                {item.name}
              </span>
              <AnimatePresence initial={false}>
                {hoveredIndex === item.id && (
                  <motion.span
                    initial={{ opacity: 0, clipPath: "inset(0 100% 0 0)" }}
                    animate={{ opacity: 1, clipPath: "inset(0 0% 0 0)" }}
                    transition={{
                      duration: 0.3,
                      delay: 0.03,
                      ease: [0.4, 0, 0.2, 1],
                    }}
                    exit={{
                      opacity: 0,
                      clipPath: "inset(0 100% 0 0)",
                      transition: {
                        duration: 0.2,
                        ease: [0.4, 0, 1, 1],
                      },
                    }}
                    className="whitespace-nowrap pr-1 font-medium text-foreground text-xs"
                  >
                    {item.name}
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.div>
          ) : (
            item.image ? (
              <img
                onMouseMove={handleMouseMove}
                height={100}
                width={100}
                src={item.image}
                alt={item.name}
                className={cn(
                  "relative !m-0 h-9 w-9 rounded-full border-2 border-white object-cover object-top !p-0 transition duration-500 group-hover:z-30 group-hover:scale-105",
                  item.imageClassName,
                )}
              />
            ) : (
              <span
                role="img"
                aria-label={item.name}
                className="relative flex h-9 w-9 items-center justify-center rounded-full border-2 border-border bg-muted font-medium text-foreground text-xs transition duration-500 group-hover:z-30 group-hover:scale-105"
              >
                {item.name.slice(0, 1).toUpperCase()}
              </span>
            )
          )}
        </motion.div>
      ))}
    </>
  );
};
