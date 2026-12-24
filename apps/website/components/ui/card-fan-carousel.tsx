'use client';

import gsap from 'gsap';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';

export type GalleryCard = {
  imgUrl: string;
  alt: string;
};

const MAX_VISIBLE = 7;
const HALF = 3;

const FAN_POSITIONS = [
  { rotation: -21, scale: 0.7756, x: -10, y: 3.5, zIndex: 1 },
  { rotation: -14, scale: 0.8498, x: -7, y: 2, zIndex: 2 },
  { rotation: -7, scale: 0.9346, x: -3.5, y: 0.75, zIndex: 3 },
  { rotation: 0, scale: 1, x: 0, y: 0, zIndex: 10 },
  { rotation: 7, scale: 0.9346, x: 3.5, y: 0.75, zIndex: 3 },
  { rotation: 14, scale: 0.8498, x: 7, y: 2, zIndex: 2 },
  { rotation: 21, scale: 0.7756, x: 10, y: 3.5, zIndex: 1 },
];

function getResponsiveMultiplier(width: number) {
  if (width < 480) return 0.28;
  if (width < 640) return 0.38;
  if (width < 768) return 0.5;
  if (width < 1024) return 0.75;
  return 1;
}

function getHeightMultiplier(width: number) {
  const idealHeight =
    width < 480
      ? 22 * 16
      : width < 640
        ? 26 * 16
        : width < 768
          ? 28 * 16
          : width < 1024
            ? 34 * 16
            : 38 * 16;
  const availableHeight = window.innerHeight * 0.7;
  return Math.min(1, availableHeight / idealHeight);
}

function getSlotConfig(totalCards: number, slot: number) {
  if (totalCards >= MAX_VISIBLE) {
    return FAN_POSITIONS[slot] ?? FAN_POSITIONS[HALF];
  }

  const center = totalCards >> 1;
  const distance = totalCards > 1 ? (slot - center) / center : 0;
  const absoluteDistance = Math.abs(distance);

  return {
    rotation: distance * 21,
    scale: 1 - 0.2244 * absoluteDistance * absoluteDistance,
    x: distance * 10,
    y: absoluteDistance * absoluteDistance * 3.5,
    zIndex: 10 - Math.abs(slot - center),
  };
}

export function CardFanCarousel({ cards }: { cards: GalleryCard[] }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const isAnimating = useRef(false);
  const hasEntered = useRef(false);
  const directionRef = useRef<'left' | 'right' | null>(null);
  const previousVisible = useRef<Set<number>>(new Set());
  const totalCards = cards.length;
  const needsPagination = totalCards > MAX_VISIBLE;
  const [centerIndex, setCenterIndex] = useState(() =>
    totalCards ? Math.min(HALF, totalCards >> 1) : 0
  );

  const getVisibleMap = useCallback(
    (center: number) => {
      const visible = new Map<number, number>();

      if (!needsPagination) {
        cards.forEach((_, index) => visible.set(index, index));
        return visible;
      }

      for (let slot = 0; slot < MAX_VISIBLE; slot++) {
        const index = (center + slot - HALF + totalCards) % totalCards;
        visible.set(index, slot);
      }

      return visible;
    },
    [cards, needsPagination, totalCards]
  );
  const visibleIndices = getVisibleMap(centerIndex);

  const moveTo = useCallback(
    (index: number) => {
      if (isAnimating.current || index === centerIndex) return;

      const rightDistance = (index - centerIndex + totalCards) % totalCards;
      const leftDistance = (centerIndex - index + totalCards) % totalCards;
      directionRef.current = rightDistance <= leftDistance ? 'right' : 'left';
      isAnimating.current = true;
      setCenterIndex(index);
    },
    [centerIndex, totalCards]
  );

  const cycle = useCallback(
    (direction: 'left' | 'right') => {
      if (isAnimating.current || !needsPagination) return;

      directionRef.current = direction;
      isAnimating.current = true;
      setCenterIndex((current) =>
        direction === 'right'
          ? (current + 1) % totalCards
          : (current - 1 + totalCards) % totalCards
      );
    },
    [needsPagination, totalCards]
  );

  useEffect(() => {
    const container = containerRef.current;
    if (!container || !totalCards) return;

    const cardElements = Array.from(
      container.querySelectorAll<HTMLElement>('[data-fan-card]')
    );
    if (!cardElements.length) return;

    const visibleMap = getVisibleMap(centerIndex);
    const wasVisible = previousVisible.current;
    const direction = directionRef.current;
    const isFirstMount = !hasEntered.current;
    const multiplier = getResponsiveMultiplier(window.innerWidth);
    const heightMultiplier = getHeightMultiplier(window.innerWidth);
    const slotCount = needsPagination ? MAX_VISIBLE : totalCards;
    const config = (slot: number) => getSlotConfig(slotCount, slot);

    if (isFirstMount) isAnimating.current = true;
    if (isFirstMount) {
      gsap.set(cardElements, {
        xPercent: -50,
        yPercent: -50,
        transformOrigin: '50% 50%',
        opacity: 0,
        scale: 0.5,
        x: 0,
        y: 0,
        rotation: 0,
        zIndex: 0,
      });
    }

    let completedCount = 0;
    const onCardDone = () => {
      completedCount += 1;
      if (completedCount >= visibleMap.size) {
        isAnimating.current = false;
        if (isFirstMount) hasEntered.current = true;
      }
    };

    cardElements.forEach((card, cardIndex) => {
      const slot = visibleMap.get(cardIndex);
      const wasPreviouslyVisible = wasVisible.has(cardIndex);

      if (slot === undefined) return;

      const { x, y, rotation, scale, zIndex } = config(slot);
      const target = {
        x: `${x * multiplier}rem`,
        y: `${y * heightMultiplier}rem`,
        rotation,
        scale,
        opacity: 1,
        zIndex,
      };

      if (isFirstMount) {
        gsap.set(card, {
          xPercent: -50,
          yPercent: -50,
          y: `${12 * heightMultiplier}rem`,
          scale: 0.5,
          opacity: 0,
        });
        gsap.to(card, {
          ...target,
          duration: 1.2,
          ease: 'elastic.out(1.05,.78)',
          delay: 0.2 + slot * 0.06,
          onComplete: onCardDone,
        });
      } else if (wasPreviouslyVisible) {
        gsap.to(card, {
          ...target,
          duration: 0.5,
          ease: 'power2.out',
          onComplete: onCardDone,
        });
      } else {
        const enteringFromRight = direction === 'right';
        gsap.set(card, {
          xPercent: -50,
          yPercent: -50,
          x: `${enteringFromRight ? 40 : -40}rem`,
          y: target.y,
          rotation: enteringFromRight ? 30 : -30,
          scale: 0.5,
          opacity: 0,
        });
        gsap.to(card, {
          ...target,
          duration: 0.6,
          ease: 'power2.out',
          onComplete: onCardDone,
        });
      }
    });

    cardElements.forEach((card, cardIndex) => {
      if (!visibleMap.has(cardIndex) && wasVisible.has(cardIndex)) {
        const exitingToRight = direction === 'left';
        gsap.to(card, {
          x: `${exitingToRight ? 40 : -40}rem`,
          opacity: 0,
          scale: 0.5,
          rotation: exitingToRight ? 30 : -30,
          duration: 0.4,
          ease: 'power2.in',
          zIndex: 0,
        });
      }
    });

    previousVisible.current = new Set(visibleMap.keys());

    const visibleEntries = Array.from(visibleMap.entries())
      .map(([index, slot]) => ({ element: cardElements[index], slot }))
      .filter(
        (entry): entry is { element: HTMLElement; slot: number } =>
          entry.element !== undefined
      )
      .sort((a, b) => a.slot - b.slot);
    const centerSlot = visibleEntries.length >> 1;
    let activeSlot: number | null = null;
    let leaveTimer: ReturnType<typeof setTimeout> | null = null;

    const updateHoverLayout = (hoveredSlot: number | null) => {
      const responsiveMultiplier = getResponsiveMultiplier(window.innerWidth);
      const responsiveHeight = getHeightMultiplier(window.innerWidth);

      visibleEntries.forEach(({ element, slot }) => {
        const base = config(slot);
        let targetX = base.x * responsiveMultiplier;
        let targetY = base.y * responsiveHeight;
        let targetRotation = base.rotation;
        let targetScale = base.scale;
        let delay = 0;

        if (hoveredSlot !== null) {
          const distance = Math.abs(slot - hoveredSlot);
          delay = distance * 0.02;

          if (slot === hoveredSlot) {
            targetY -= 1.5 * responsiveHeight;
            targetScale *= 1.08;
          } else {
            const normalized =
              centerSlot > 0 ? (slot - centerSlot) / centerSlot : 0;
            const pushStrength =
              2.5 *
              (1 - Math.abs(normalized)) *
              (1 + 0.2 * Math.max(0, 3 - distance));

            if (slot < hoveredSlot) {
              targetX -= pushStrength * responsiveMultiplier;
              targetRotation -= 3 / (distance + 1);
            } else {
              targetX += pushStrength * responsiveMultiplier;
              targetRotation += 3 / (distance + 1);
            }

            if (
              slot === visibleEntries.length - 1 &&
              hoveredSlot < centerSlot
            ) {
              targetY -= responsiveHeight;
            }
            if (slot === 0 && hoveredSlot > centerSlot) {
              targetY -= responsiveHeight;
            }
          }
        } else {
          delay = Math.abs(slot - centerSlot) * 0.02;
        }

        gsap.to(element, {
          x: `${targetX}rem`,
          y: `${targetY}rem`,
          rotation: targetRotation,
          scale: targetScale,
          duration: 0.5,
          delay,
          ease: 'elastic.out(1,.75)',
          overwrite: 'auto',
        });
        gsap.set(element, { zIndex: base.zIndex });
      });
    };

    const enterHandlers = visibleEntries.map(({ element, slot }) => {
      const handler = () => {
        if (isAnimating.current) return;
        if (leaveTimer) {
          clearTimeout(leaveTimer);
          leaveTimer = null;
        }
        if (activeSlot !== slot) {
          activeSlot = slot;
          updateHoverLayout(slot);
        }
      };
      element.addEventListener('mouseenter', handler);
      return { element, handler };
    });

    const onMouseLeave = () => {
      if (isAnimating.current) return;
      if (leaveTimer) clearTimeout(leaveTimer);
      leaveTimer = setTimeout(() => {
        activeSlot = null;
        updateHoverLayout(null);
      }, 50);
    };
    const onResize = () => {
      if (!isAnimating.current) updateHoverLayout(activeSlot);
    };

    container.addEventListener('mouseleave', onMouseLeave);
    window.addEventListener('resize', onResize);

    return () => {
      enterHandlers.forEach(({ element, handler }) =>
        element.removeEventListener('mouseenter', handler)
      );
      container.removeEventListener('mouseleave', onMouseLeave);
      window.removeEventListener('resize', onResize);
      if (leaveTimer) clearTimeout(leaveTimer);
    };
  }, [centerIndex, getVisibleMap, needsPagination, totalCards]);

  if (!totalCards) return null;

  return (
    <section
      aria-label="Photo gallery"
      className="relative z-20 flex w-full flex-col items-center px-4 py-4 md:px-8 lg:py-8"
    >
      <div className="flex w-full max-w-[90rem] items-center justify-center">
        <div
          ref={containerRef}
          className="relative flex h-[22rem] w-full max-w-[80rem] items-center justify-center overflow-hidden sm:h-[30rem]"
        >
          {cards.map((card, index) => {
            const isHidden = !visibleIndices.has(index);
            const image = (
              <img
                key={`${card.imgUrl}-image`}
                src={card.imgUrl}
                loading="lazy"
                alt={card.alt}
                draggable={false}
                className="h-full w-full object-cover"
              />
            );
            const className =
              'absolute left-1/2 top-1/2 h-[clamp(13rem,58vw,20rem)] w-[clamp(9rem,40vw,15rem)] overflow-hidden rounded-xl border border-foreground/10 bg-muted opacity-0 shadow-2xl outline-none focus-visible:ring-2 focus-visible:ring-ring sm:h-[clamp(9rem,25vw,21rem)] sm:w-[clamp(6.5rem,18vw,15rem)]';

            return (
              <div
                key={`${card.imgUrl}-${index}`}
                data-fan-card
                aria-hidden={isHidden}
                className={className}
              >
                {image}
              </div>
            );
          })}
        </div>
      </div>

      {needsPagination && (
        <div className="z-30 mt-4 flex items-center justify-center gap-4 md:mt-6">
          <button
            type="button"
            className="flex size-10 shrink-0 items-center justify-center rounded-full border border-border bg-background/70 text-muted-foreground shadow-sm backdrop-blur transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring md:size-12"
            onClick={() => cycle('left')}
            aria-label="Previous image"
          >
            <ChevronLeft className="size-5" />
          </button>
          <fieldset
            aria-label="Choose gallery image"
            className="flex items-center gap-2 border-0 p-0"
          >
            {cards.map((card, index) => (
              <button
                key={`${card.imgUrl}-dot-${index}`}
                type="button"
                className={`size-2 rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                  index === centerIndex
                    ? 'scale-[1.3] bg-foreground/70'
                    : 'bg-foreground/15 hover:bg-foreground/40'
                }`}
                onClick={() => moveTo(index)}
                aria-label={`Show image ${index + 1}`}
                aria-current={index === centerIndex ? 'true' : undefined}
              />
            ))}
          </fieldset>
          <button
            type="button"
            className="flex size-10 shrink-0 items-center justify-center rounded-full border border-border bg-background/70 text-muted-foreground shadow-sm backdrop-blur transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring md:size-12"
            onClick={() => cycle('right')}
            aria-label="Next image"
          >
            <ChevronRight className="size-5" />
          </button>
        </div>
      )}
      <p className="sr-only" aria-live="polite">
        Image {centerIndex + 1} of {totalCards}
      </p>
    </section>
  );
}
