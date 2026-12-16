"use client";

import * as React from "react";

interface HalftoneWordmarkFooterProps {
  wordmark?: string;
  className?: string;
}

const FONT_FAMILY =
  '"Inter Tight", "Inter Variable", "Inter", "Helvetica Neue", Arial, system-ui, sans-serif';

export function HalftoneWordmarkFooter({
  wordmark = "Sairam",
  className = "",
}: HalftoneWordmarkFooterProps) {
  const rootRef = React.useRef<HTMLElement>(null);
  const canvasRef = React.useRef<HTMLCanvasElement>(null);

  React.useEffect(() => {
    const root = rootRef.current;
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!root || !canvas || !context) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    let width = 1;
    let height = 1;
    let dpr = 1;
    let pointerX = -100000;
    let pointerY = -100000;
    let dots = new Float32Array();
    let animationFrame = 0;
    let visible = true;
    let ringX = 0;
    let ringY = 0;
    let ringStart = -100000;
    let ink = "#17150f";

    const updatePalette = () => {
      const themeRoot = document.documentElement;
      const dark =
        themeRoot.classList.contains("dark") ||
        themeRoot.dataset.theme === "dark";
      ink = dark ? "#e9e4da" : "#17150f";
    };

    const layout = () => {
      const rect = root.getBoundingClientRect();
      width = Math.max(1, Math.round(rect.width));
      height = Math.max(1, Math.round(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);

      const mask = document.createElement("canvas");
      mask.width = width;
      mask.height = height;
      const maskContext = mask.getContext("2d", {
        willReadFrequently: true,
      });
      if (!maskContext) return;

      maskContext.font = `800 100px ${FONT_FAMILY}`;
      const measuredWidth = maskContext.measureText(wordmark).width;
      const fontSize =
        measuredWidth > 0 ? (width * 0.99 * 100) / measuredWidth : 100;
      maskContext.font = `800 ${fontSize}px ${FONT_FAMILY}`;
      const textMetrics = maskContext.measureText(wordmark);
      maskContext.fillStyle = "#000";
      maskContext.textBaseline = "alphabetic";
      maskContext.fillText(
        wordmark,
        (width - textMetrics.width) / 2,
        height,
      );

      const pixels = maskContext.getImageData(0, 0, width, height).data;
      const gap = 6;
      const points: number[] = [];

      for (let row = 0; row < height / gap; row += 1) {
        for (let column = 0; column < width / gap; column += 1) {
          let coverage = 0;
          for (let sampleY = 0; sampleY < 3; sampleY += 1) {
            for (let sampleX = 0; sampleX < 3; sampleX += 1) {
              const x = Math.min(
                width - 1,
                Math.floor(column * gap + ((sampleX + 0.5) * gap) / 3),
              );
              const y = Math.min(
                height - 1,
                Math.floor(row * gap + ((sampleY + 0.5) * gap) / 3),
              );
              coverage += pixels[(y * width + x) * 4 + 3];
            }
          }
          coverage /= 9 * 255;
          if (coverage < 0.06) continue;

          const homeX = column * gap + gap / 2;
          const homeY = row * gap + gap / 2;
          points.push(homeX, homeY, 0, 0, homeX, homeY, Math.sqrt(coverage) * gap * 0.56);
        }
      }
      dots = new Float32Array(points);
    };

    const draw = (now: number) => {
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      context.clearRect(0, 0, width, height);
      let moving = false;

      for (let index = 0; index < dots.length; index += 7) {
        let x = dots[index];
        let y = dots[index + 1];
        let velocityX = dots[index + 2];
        let velocityY = dots[index + 3];
        const homeX = dots[index + 4];
        const homeY = dots[index + 5];

        if (!reducedMotion) {
          const ringAge = now - ringStart;
          if (ringAge < 900) {
            const dx = homeX - ringX;
            const dy = homeY - ringY;
            const distance = Math.hypot(dx, dy) + 0.001;
            const ringRadius = ringAge * 0.9;
            const band = 1 - Math.min(1, Math.abs(distance - ringRadius) / 26);
            if (band > 0) {
              const force = band * 3.2 * (1 - ringAge / 900);
              velocityX += (dx / distance) * force;
              velocityY += (dy / distance) * force;
            }
          }

          const dx = x - pointerX;
          const dy = y - pointerY;
          const distanceSquared = dx * dx + dy * dy;
          if (distanceSquared < 44 * 44) {
            const distance = Math.sqrt(distanceSquared) + 0.001;
            const force = (1 - distance / 44) * 5;
            velocityX += (dx / distance) * force;
            velocityY += (dy / distance) * force;
          }

          velocityX = (velocityX + (homeX - x) * 0.12) * 0.72;
          velocityY = (velocityY + (homeY - y) * 0.12) * 0.72;
          x += velocityX;
          y += velocityY;

          if (
            Math.abs(velocityX) + Math.abs(velocityY) > 0.02 ||
            Math.abs(x - homeX) + Math.abs(y - homeY) > 0.05
          ) {
            moving = true;
          } else {
            x = homeX;
            y = homeY;
            velocityX = 0;
            velocityY = 0;
          }
          dots[index] = x;
          dots[index + 1] = y;
          dots[index + 2] = velocityX;
          dots[index + 3] = velocityY;
        }

        context.fillStyle = ink;
        context.beginPath();
        context.arc(x, y, dots[index + 6], 0, Math.PI * 2);
        context.fill();
      }

      if (!reducedMotion && (moving || now - ringStart < 900)) {
        animationFrame = requestAnimationFrame(draw);
      } else {
        animationFrame = 0;
      }
    };

    const wake = () => {
      if (!animationFrame && visible) {
        animationFrame = requestAnimationFrame(draw);
      }
    };

    const onMove = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointerX = event.clientX - rect.left;
      pointerY = event.clientY - rect.top;
      wake();
    };
    const onLeave = () => {
      pointerX = -100000;
      pointerY = -100000;
      wake();
    };
    const onDown = (event: PointerEvent) => {
      if (reducedMotion) return;
      const rect = canvas.getBoundingClientRect();
      ringX = event.clientX - rect.left;
      ringY = event.clientY - rect.top;
      ringStart = performance.now();
      wake();
    };

    updatePalette();
    layout();
    draw(performance.now());

    const resizeObserver = new ResizeObserver(() => {
      layout();
      wake();
    });
    resizeObserver.observe(root);

    const intersectionObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) wake();
    });
    intersectionObserver.observe(root);

    const themeObserver = new MutationObserver(() => {
      updatePalette();
      wake();
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class", "data-theme"],
    });

    root.addEventListener("pointermove", onMove);
    root.addEventListener("pointerleave", onLeave);
    root.addEventListener("pointerdown", onDown);

    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        layout();
        wake();
      });
    }

    return () => {
      cancelAnimationFrame(animationFrame);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      themeObserver.disconnect();
      root.removeEventListener("pointermove", onMove);
      root.removeEventListener("pointerleave", onLeave);
      root.removeEventListener("pointerdown", onDown);
    };
  }, [wordmark]);

  return (
    <footer
      ref={rootRef}
      className={`hwf-root ${className}`}
      aria-label={`${wordmark} footer`}
    >
      <canvas ref={canvasRef} aria-hidden="true" />
      <span className="hwf-sr">{wordmark}</span>
      <style>{`
        .hwf-root {
          position: relative;
          width: 100%;
          max-width: 48rem;
          height: clamp(110px, 16vw, 180px);
          margin: 0 auto;
          flex-shrink: 0;
          overflow: hidden;
          color: var(--foreground);
        }
        .hwf-root canvas {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          display: block;
        }
        .hwf-sr {
          position: absolute;
          width: 1px;
          height: 1px;
          overflow: hidden;
          clip: rect(0 0 0 0);
        }
      `}</style>
    </footer>
  );
}
