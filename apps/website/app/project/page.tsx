import { FloatingHeader } from '@/components/navigation/floating-header';
import { ScrollArea } from '@/components/scroll-area';
import { Section } from '@/components/section';
import Separator from '@/components/separator';
import { HalftoneWordmarkFooter } from '@/components/ui/halftone-wordmark-footer';
import { NotchedProjectCard } from '@/components/ui/notched-project-card';
import { ProgressiveBlur } from '@/components/ui/progressive-blur';
import { USER } from '@/config/user';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Projects',
  description: `Selected projects by ${USER.name}.`,
};

const projects = [
  {
    title: 'Hero Mobile Showcase',
    href: '/craft/hero-mobile-showcase-light.mp4',
    description:
      'A responsive product showcase with a focused mobile layout and smooth, polished interactions.',
    video: '/craft/hero-mobile-showcase-light.mp4',
    techStack: ['Next.js', 'React', 'Tailwind CSS', 'Motion'] as const,
  },
  {
    title: 'Models Carousel',
    href: '/craft/models-carousel-light.mp4',
    description:
      'An interactive carousel experience for browsing a visual collection across screen sizes.',
    video: '/craft/models-carousel-light.mp4',
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Motion'] as const,
  },
];

export default function ProjectPage() {
  return (
    <ScrollArea useScrollAreaId>
      <FloatingHeader scrollTitle="Projects" />

      <Separator />

      <ProgressiveBlur className="shrink-0">
        <Section>
          <div className="space-y-6">
            <div className="space-y-4">
              <h1 className="font-semibold text-3xl tracking-tight sm:text-4xl">
                Projects
              </h1>
              <p className="leading-relaxed text-foreground/70">
                A selection of projects exploring thoughtful interfaces,
                responsive experiences, and playful interactions.
              </p>
            </div>

            <div className="grid gap-x-5 gap-y-12 sm:grid-cols-2 lg:gap-x-8">
              {projects.map((project) => (
                <NotchedProjectCard
                  key={project.title}
                  href={project.href}
                  title={project.title}
                  description={project.description}
                  video={project.video}
                  tags={project.techStack}
                  surface="var(--color-background)"
                />
              ))}
            </div>
          </div>
        </Section>
      </ProgressiveBlur>

      <Separator />

      <ProgressiveBlur className="shrink-0">
        <Section className="px-0 py-0 sm:px-0 md:py-0">
          <HalftoneWordmarkFooter wordmark="Sairam" />
        </Section>
      </ProgressiveBlur>

      <Separator />
      <div className="h-[clamp(80px,10vh,200px)] shrink-0" />
    </ScrollArea>
  );
}
