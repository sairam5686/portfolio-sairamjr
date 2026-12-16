import { FloatingHeader } from '@/components/navigation/floating-header';
import { ScrollArea } from '@/components/scroll-area';
import { Section } from '@/components/section';
import { SairamMascot } from '@/components/sairam-mascot';
import Separator from '@/components/separator';
import { USER } from '@/config/user';
import { GitHubContribution } from '@/features/home/components/github-contribution';
import Info from '@/features/home/components/info';
import { Experiences } from '@/features/home/components/experiences';
import { Work } from '@/features/home/components/work';
import { HalftoneWordmarkFooter } from '@/components/ui/halftone-wordmark-footer';
import { ProgressiveBlur } from '@/components/ui/progressive-blur';
import { createOgImage } from '@/lib/createOgImage';
import { JsonLd, Organization, WithContext } from '@/lib/seo/json-ld';
import { createMetadata } from '@/lib/seo/metadata';
import type { Metadata } from 'next/types';

// Force static generation at build time
export const dynamic = 'force-static';

export async function generateMetadata(): Promise<Metadata> {
  const title = USER.tagline;
  const description = USER.description;
  const image = createOgImage({
    title: title,
    meta: description,
  });
  return createMetadata({
    title: title,
    description: description,
    image: image,
  });
}

export default async function Page() {
  const jsonLd: WithContext<Organization> = {
    '@type': 'Organization',
    '@context': 'https://schema.org',
  };

  return (
    <>
      <JsonLd code={jsonLd} />
      <Info show={['time', 'screen']} />
      <ScrollArea useScrollAreaId className="">
        <FloatingHeader scrollTitle="Home" />

        <Separator />

        {/* Hero Section */}
        <ProgressiveBlur className="shrink-0">
          <Section>
            {/* Name and Title */}
            <div className="space-y-4">
              <SairamMascot />
              <div className="space-y-1">
                <h1 className="font-semibold text-2xl">J.R.Sairam</h1>
                <p className="font-mono text-sm tracking-wider text-muted-foreground uppercase">
                  {USER.jobTitle}
                </p>
              </div>
            </div>

            {/* Description */}
            <div className="mt-6 space-y-3 text-foreground/70">
              <p className="leading-relaxed">
                I'm a software developer who enjoys building websites and 
                applications that are simple, useful, and easy to use. 
                I like turning ideas into real products using code and creativity.
              </p>
              <p className="leading-relaxed">
              I work with frontend, backend, and AI technologies. 
              I'm always learning new things, exploring ideas, and building projects
               that solve real problems.
              </p>
            </div>
          </Section>
        </ProgressiveBlur>

        <Separator />

        {/* Featured Work Section */}
        <ProgressiveBlur className="shrink-0">
          <Section>
            <Work />
          </Section>
        </ProgressiveBlur>

        <Separator />

        {/* GitHub Contribution Section */}
        <ProgressiveBlur className="shrink-0">
          <Section>
            <GitHubContribution />
          </Section>
        </ProgressiveBlur>

        <Separator />

        {/* Experiences Section */}
        <ProgressiveBlur className="shrink-0">
          <Section>
            <Experiences />
          </Section>
        </ProgressiveBlur>

        <Separator />

        {/* Wordmark Footer */}
        <ProgressiveBlur className="shrink-0">
          <Section className="px-0 py-0 sm:px-0 md:py-0">
            <HalftoneWordmarkFooter wordmark="Sairam" />
          </Section>
        </ProgressiveBlur>

        <Separator />
        {/* Bottom spacing — matches dock height */}
        <div className="h-[clamp(80px,10vh,200px)] shrink-0" />
      </ScrollArea>
    </>
  );
}
