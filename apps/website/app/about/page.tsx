import { FloatingHeader } from '@/components/navigation/floating-header';
import { ScrollArea } from '@/components/scroll-area';
import { Section } from '@/components/section';
import Separator from '@/components/separator';
import {
  CardFanCarousel,
  type GalleryCard,
} from '@/components/ui/card-fan-carousel';
import { HalftoneWordmarkFooter } from '@/components/ui/halftone-wordmark-footer';
import { ProgressiveBlur } from '@/components/ui/progressive-blur';
import { SquigglyText } from '@/components/ui/squiggly-text';
import { Underline } from '@/components/ui/typography';
import { USER } from '@/config/user';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About',
  description: `A little more about ${USER.name}.`,
};

const education = [
  {
    qualification: 'Bachelor of Engineering in Computer Science and Engineering',
    institution: 'Rajalakshmi Institute of Technology',
    period: '2022 — 2026',
  },
  {
    qualification: 'Primary & Higher Secondary Education',
    institution: 'SKNS PMC Vivekananda Vidyalaya Junior College',
    period: '2009 - 2021',
  },
];

const achievements = [
  {
    title: 'Finalist - Jatayu Season 5',
    organization: 'Virtusa',
    year: '2026',
    description:'Recognized among the Top 27 teams out of 3,500+ participating teams in Virtusa Jatayu Season 5 for developing an end to end Agentic Assessment and Proctoring Systems .',
  },

    {
    title: 'IIT PALS Innowah Challenge',
    organization: 'IIT Madras',
    year: '2024',
    description: "Secured 2nd place among 400+ participating teams in the IIT PALS Innowah Challenge for developing an innovative Brake Pad Monitoring System, showcasing practical problem-solving and engineering innovation.",
  },

  {
    title: 'IIT Startup Incubation Program',
    organization: 'IIT Madras - Nirmaan',
    year: '2024',
    description:
      'Our prototype on Brake Pad monitoring System was selected under the IIT Madras Lab to Market program, leading to an opportunity to be part of Nirmaan s pre-incubation ecosystem.',
  },
];

const galleryCards: GalleryCard[] = [
  {
    imgUrl: '/carosel_photos/Photo1.jpeg',
    alt: 'Gallery photo 1',
  },
  {
    imgUrl: '/carosel_photos/Photo2.jpeg',
    alt: 'Gallery photo 2',
  },
  {
    imgUrl: '/carosel_photos/Photo3.jpeg',
    alt: 'Gallery photo 3',
  },
  {
    imgUrl: '/carosel_photos/Photo4.jpeg',
    alt: 'Gallery photo 4',
  },
  {
    imgUrl: '/carosel_photos/Photo5.jpeg',
    alt: 'Gallery photo 5',
  },
  {
    imgUrl: '/carosel_photos/Photo6.jpeg',
    alt: 'Gallery photo 6',
  },
  {
    imgUrl: '/carosel_photos/Photo7.jpeg',
    alt: 'Gallery photo 7',
  },
   {
    imgUrl: '/carosel_photos/Photo1.jpeg',
    alt: 'Gallery photo 1',
  },
  {
    imgUrl: '/carosel_photos/Photo2.jpeg',
    alt: 'Gallery photo 2',
  },
  {
    imgUrl: '/carosel_photos/Photo3.jpeg',
    alt: 'Gallery photo 3',
  },
];

export default function AboutPage() {
  return (
    <ScrollArea useScrollAreaId>
      <FloatingHeader scrollTitle="About" />

      <Separator />

      <ProgressiveBlur className="shrink-0">
        <Section>
          <div className="space-y-6">
            <div className="space-y-4">
              <h1 className="font-semibold text-3xl tracking-tight sm:text-4xl">
                About{' '}
                <SquigglyText
                  scale={5}
                  >
                  Me
                </SquigglyText>
              </h1>
              <div className="max-w-2xl space-y-3 text-pretty text-foreground/70 leading-7">
                <p>
                  I&apos;m Sairam, a Computer Science graduate and 
                  a Software developer passionate about both{' '}
                  <Underline
                    sketchColor="#60a5fa"
                    roughness={1.2}
                  >
                    Frontend{' '}and{' '}backend{' '}development.
                  </Underline>{' '}
                </p>
                <p>
                  I enjoy building  applications, exploring new technologies,
                  and bringing complex ideas to life. I&apos;m also a tech enthusiast
                  who has loves participated in hackathons and ideathons,
                  always looking for opportunities to learn, experiment, and grow.
                </p>
              </div>
            </div>

            <div className="mt-8">
              <CardFanCarousel cards={galleryCards} />
            </div>
          </div>
        </Section>
      </ProgressiveBlur>

      <Separator />

      <ProgressiveBlur className="shrink-0">
        <Section>
          <div className="space-y-6">
            <h2 className="font-mono text-sm tracking-widest text-muted-foreground uppercase">
              Education
            </h2>
            {education.map((item) => (
              <article
                key={`${item.institution}-${item.qualification}`}
                className="space-y-2"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <h3 className="font-medium">{item.qualification}</h3>
                  <p className="font-mono text-xs text-muted-foreground">
                    {item.period}
                  </p>
                </div>
                <p className="text-sm text-foreground/70">{item.institution}</p>
              </article>
            ))}
          </div>
        </Section>
      </ProgressiveBlur>

      <Separator />

      <ProgressiveBlur className="shrink-0">
        <Section>
          <div className="space-y-6">
            <h2 className="font-mono text-sm tracking-widest text-muted-foreground uppercase">
              Achievements
            </h2>
            {achievements.map((item) => (
              <article
                key={`${item.organization}-${item.title}`}
                className="space-y-2"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <h3 className="font-medium">{item.title}</h3>
                  <p className="font-mono text-xs text-muted-foreground">
                    {item.year}
                  </p>
                </div>
                <p className="text-sm text-foreground/70">{item.organization}</p>
                <p className="text-sm leading-relaxed text-foreground/60">
                  {item.description}
                </p>
              </article>
            ))}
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
