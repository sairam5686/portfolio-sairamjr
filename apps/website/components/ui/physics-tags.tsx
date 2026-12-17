'use client';

import Matter from 'matter-js';
import { useEffect, useRef } from 'react';

export type PhysicsTag = {
  name: string;
  icon: string;
};

export function PhysicsTags({ tags }: { tags: PhysicsTag[] }) {
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = box.current;
    if (!host) return;

    const elements = [...host.querySelectorAll<HTMLElement>('[data-tag]')];
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      host.dataset.still = '';
      return;
    }

    const { Bodies, Body, Composite, Engine, Mouse, MouseConstraint, Sleeping } =
      Matter;
    const engine = Engine.create({
      gravity: { x: 0, y: 1, scale: 0.001 },
      enableSleeping: true,
    });
    let bodies: Matter.Body[] = [];
    let walls: Matter.Body[] = [];
    let sizes: [number, number][] = [];
    let animationFrame = 0;
    let started = false;
    let visible = false;
    let running = false;
    let lastFrame = 0;
    let accumulator = 0;

    const build = () => {
      Composite.clear(engine.world, false);
      const { clientWidth: width, clientHeight: height } = host;
      const wallSize = 200;
      walls = [
        Bodies.rectangle(
          width / 2,
          height + wallSize / 2,
          width * 3,
          wallSize,
          { isStatic: true },
        ),
        Bodies.rectangle(
          -wallSize / 2,
          height / 2,
          wallSize,
          height * 4,
          { isStatic: true },
        ),
        Bodies.rectangle(
          width + wallSize / 2,
          height / 2,
          wallSize,
          height * 4,
          { isStatic: true },
        ),
      ];
      sizes = elements.map((element) => [
        element.offsetWidth,
        element.offsetHeight,
      ]);
      bodies = sizes.map(([width, height], index) => {
        const x =
          width / 2 + Math.random() * Math.max(1, host.clientWidth - width);
        const y = -height - index * height * 0.9 - Math.random() * 80;
        const body = Bodies.rectangle(x, y, width, height, {
          chamfer: { radius: height / 2 },
          restitution: 0.35,
          friction: 0.3,
          frictionAir: 0.012,
          density: 0.002,
        });
        Body.setAngle(body, (Math.random() - 0.5) * 0.8);
        return body;
      });
      Composite.add(engine.world, [...walls, ...bodies]);
    };

    const stepDuration = 1000 / 60;
    const tick = (now: number) => {
      if (!visible) {
        running = false;
        return;
      }

      accumulator = Math.min(
        accumulator + (now - lastFrame),
        stepDuration * 4,
      );
      lastFrame = now;
      while (accumulator >= stepDuration) {
        Engine.update(engine, stepDuration);
        accumulator -= stepDuration;
      }

      bodies.forEach((body, index) => {
        const [width, height] = sizes[index];
        elements[index].style.transform = `translate(${body.position.x - width / 2}px, ${body.position.y - height / 2}px) rotate(${body.angle}rad)`;
      });

      if (bodies.every((body) => body.isSleeping)) {
        running = false;
      } else {
        animationFrame = requestAnimationFrame(tick);
      }
    };

    const wake = () => {
      if (!started || running || !visible) return;
      running = true;
      lastFrame = performance.now();
      accumulator = 0;
      animationFrame = requestAnimationFrame(tick);
    };

    const stir = () => {
      bodies.forEach((body) => Sleeping.set(body, false));
      wake();
    };

    const start = () => {
      if (started) return;
      started = true;
      build();
      if (mouse) {
        Composite.add(
          engine.world,
          MouseConstraint.create(engine, {
            mouse,
            constraint: { stiffness: 0.2, render: { visible: false } },
          }),
        );
      }
      host.dataset.live = '';
      wake();
    };

    const mouse = window.matchMedia('(pointer: fine)').matches
      ? Mouse.create(host)
      : null;
    if (mouse) {
      const mouseWithWheel = mouse as Matter.Mouse & {
        mousewheel?: EventListener;
      };
      if (mouseWithWheel.mousewheel) {
        host.removeEventListener('wheel', mouseWithWheel.mousewheel);
        host.removeEventListener('mousewheel', mouseWithWheel.mousewheel);
        host.removeEventListener('DOMMouseScroll', mouseWithWheel.mousewheel);
      }
    }

    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible && !started) start();
        else wake();
      },
      { threshold: 0.3 },
    );
    intersectionObserver.observe(host);

    const resizeObserver = new ResizeObserver(() => {
      if (!started) return;
      const { clientWidth: width, clientHeight: height } = host;
      Body.setPosition(walls[0], { x: width / 2, y: height + 100 });
      Body.setPosition(walls[2], { x: width + 100, y: height / 2 });
      stir();
    });
    resizeObserver.observe(host);

    if (mouse) {
      host.addEventListener('pointerdown', stir);
      host.addEventListener('pointermove', wake);
    }

    return () => {
      intersectionObserver.disconnect();
      resizeObserver.disconnect();
      cancelAnimationFrame(animationFrame);
      host.removeEventListener('pointerdown', stir);
      host.removeEventListener('pointermove', wake);
      Engine.clear(engine);
      if (mouse) Mouse.clearSourceEvents(mouse);
    };
  }, [tags]);

  return (
    <div
      ref={box}
      role="group"
      className="group relative h-[360px] overflow-hidden rounded-[2rem] border border-border/70 bg-muted/20 select-none sm:h-[320px]"
      aria-label="Interactive technology stack. Drag a card to move it."
    >
      <ul className="contents group-data-[still]:flex group-data-[still]:flex-wrap group-data-[still]:items-end group-data-[still]:justify-center group-data-[still]:gap-2">
        {tags.map((tag) => (
          <li
            key={tag.name}
            data-tag
            className="absolute top-0 left-0 flex cursor-grab items-center gap-2 whitespace-nowrap rounded-xl border border-border/70 bg-background px-2.5 py-2 text-sm font-medium text-foreground shadow-sm opacity-0 will-change-transform group-data-[live]:opacity-100 group-data-[still]:static group-data-[still]:opacity-100 active:cursor-grabbing"
          >
            <span className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-white p-1">
              <img
                src={tag.icon}
                alt=""
                aria-hidden="true"
                className="size-full object-contain"
              />
            </span>
            <span>{tag.name}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
