'use client';

import * as React from 'react';
import { ArrowUpRight } from 'lucide-react';

import { AnimatedTooltip } from '@/components/ui/animated-tooltip';
import { SilkBackground } from '@/components/ui/silk-background';
import { cn } from '@/lib/utils';

const technologyLogos = {
  Accessibility: '/tech-stack/accessibility.svg',
  CSS: '/tech-stack/css.svg',
  'Design Systems': '/tech-stack/design-systems.svg',
  Express: '/tech-stack/Express.svg',
  FastAPI: '/tech-stack/fastapi.svg',
  Flask: '/tech-stack/flask.svg',
  GitHub: '/tech-stack/github.svg',
  'GitHub Actions': '/tech-stack/github-actions.svg',
  HTML: '/tech-stack/html.svg',
  Java: '/tech-stack/java.svg',
  JavaScript: '/tech-stack/javascript.svg',
  MongoDB: '/tech-stack/mongodb.svg',
  Motion: 'https://cdn.simpleicons.org/framer/0055FF',
  MySQL: '/tech-stack/mysql.svg',
  'Next.js': '/tech-stack/next-js.svg',
  'Node.js': '/tech-stack/node-js.svg',
  NumPy: '/tech-stack/numpy.svg',
  Pandas: '/tech-stack/pandas.svg',
  Python: '/tech-stack/python.svg',
  React: '/tech-stack/react.svg',
  'Tailwind CSS': '/tech-stack/tailwind-css.svg',
  TypeScript: '/tech-stack/typescript.svg',
  WebRTC: '/tech-stack/webrtc-svgrepo-com.svg',
  Tensorflow : '/tech-stack/TensorFlow.svg' , 
  Postpeer: '/tech-stack/Postpeer.png' , 
    Grok: '/tech-stack/grok.svg' , 
  Openai: '/tech-stack/openai.svg'  ,
  Claude: '/tech-stack/claude.svg'  ,  
  WebContainer: '/tech-stack/Webcontainer.svg' , 
  Streamlit: '/tech-stack/Streamlit.svg' , 
  "Scikit Learn": '/tech-stack/scikit-learn.svg' , 
  "Rapid Api": '/tech-stack/Rapidapi.svg'




} as const;

type ProjectTechnology = keyof typeof technologyLogos;

type NotchedProjectCardCover =
  | {
      image: string;
      imageAlt?: string;
      video?: never;
    }
  | {
      video?: string | undefined;
      image?: never;
      imageAlt?: never;
    };

export type NotchedProjectCardProps = {
  href: string;
  title: string;
  description?: string;
  badge?: string;
  tags?: readonly ProjectTechnology[];
  screen?: { src: string; alt: string; className?: string };
  dim?: number;
  monochrome?: boolean;
  surface?: string;
  accent?: string;
  accentForeground?: string;
  className?: string;
} & NotchedProjectCardCover;

const DISC = 64;
const BLOCK = 80;
const FILLET = 28;

export function NotchedProjectCard(props: NotchedProjectCardProps) {
  const {
    href,
    title,
    description,
    badge,
    tags = [],
    screen,
    monochrome = false,
    surface = 'var(--color-background)',
    accent,
    accentForeground = '#0a0a0a',
    className,
  } = props;
  const dim = props.dim ?? (screen ? 0.45 : 0);

  const tone = monochrome
    ? 'grayscale transition-[filter,scale] duration-500 group-hover:grayscale-0 group-focus-visible:grayscale-0'
    : 'transition-[scale] duration-500';

  return (
    <a
      href={href}
      className={cn(
        'group flex flex-col rounded-[28px] outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background',
        className
      )}
    >
      <div className="relative">
        <div className="relative aspect-[4/3] overflow-hidden rounded-[28px] bg-muted">
          {props.video !== undefined ? (
            <video
              autoPlay
              loop
              muted
              playsInline
              preload="metadata"
              aria-hidden="true"
              className={cn('absolute inset-0 h-full w-full object-cover', tone)}
            >
              <source src={props.video} type="video/mp4" />
            </video>
          ) : props.image !== undefined ? (
            <img
              src={props.image}
              alt={screen ? '' : (props.imageAlt ?? '')}
              className={cn(
                'absolute inset-0 h-full w-full object-cover',
                tone,
                !screen && 'group-hover:scale-[1.04]'
              )}
            />
          ) : (
            <div
              aria-hidden="true"
              className="absolute inset-0 overflow-hidden bg-gradient-to-br from-amber-950 via-orange-900 to-rose-950 text-zinc-900"
            >
              <SilkBackground />
              <div className="relative flex h-full flex-col justify-between p-8 sm:p-10">
                <div className="space-y-3">
                  <p className="max-w-[18ch] text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
                    {title}
                  </p>
                </div>
              </div>
            </div>
          )}
          {dim > 0 && (
            <div
              aria-hidden
              className="absolute inset-0"
              style={{ backgroundColor: `rgb(0 0 0 / ${dim})` }}
            />
          )}
          {screen && (
            <img
              src={screen.src}
              alt={screen.alt}
              className={cn(
                'absolute right-0 bottom-0 w-[82%] origin-bottom-right drop-shadow-[0_18px_40px_rgba(0,0,0,0.5)] group-hover:scale-[1.07]',
                tone,
                screen.className
              )}
            />
          )}
          {badge && (
            <div className="pointer-events-none absolute inset-x-0 top-0 flex justify-center pt-4">
              <span className="rounded-full border border-white/40 bg-black/30 px-2.5 py-1 font-medium text-[11px] text-white backdrop-blur-md">
                {badge}
              </span>
            </div>
          )}
        </div>

        <div
          aria-hidden
          className="absolute right-0 bottom-0"
          style={{
            width: BLOCK,
            height: BLOCK,
            borderTopLeftRadius: BLOCK - DISC / 2,
            background: surface,
          }}
        />
        {[
          { bottom: BLOCK, right: 0 },
          { bottom: 0, right: BLOCK },
        ].map((position, index) => (
          <div
            key={index}
            aria-hidden
            className="absolute"
            style={{
              ...position,
              width: FILLET,
              height: FILLET,
              background: `radial-gradient(circle at top left, transparent ${FILLET - 0.5}px, ${surface} ${FILLET}px)`,
            }}
          />
        ))}

        <span
          aria-hidden
          className={cn(
            'absolute right-0 bottom-0 flex items-center justify-center rounded-full bg-secondary text-secondary-foreground transition-[background-color,color,scale] duration-300 group-hover:scale-105',
            accent
              ? 'group-hover:bg-[var(--card-accent)] group-hover:text-[var(--card-accent-fg)]'
              : 'group-hover:bg-primary group-hover:text-primary-foreground'
          )}
          style={
            {
              width: DISC,
              height: DISC,
              '--card-accent': accent,
              '--card-accent-fg': accentForeground,
            } as React.CSSProperties
          }
        >
          <ArrowUpRight className="size-8 transition-transform duration-300 group-hover:rotate-45" />
        </span>
      </div>

      <h2 className="mt-5 font-medium text-2xl tracking-tight text-foreground">
        {title}
      </h2>
      {description && (
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          {description}
        </p>
      )}
      {tags.length > 0 && (
        <div
          role="group"
          aria-label={`${title} tech stack`}
          className="mt-4 flex items-center"
        >
          <AnimatedTooltip
            variant="compact"
            items={tags.map((tag, id) => ({
              id,
              name: tag,
              image: technologyLogos[tag],
              imageClassName: 'border-border bg-background p-2 object-contain',
            }))}
          />
        </div>
      )}
    </a>
  );
}

export default NotchedProjectCard;
