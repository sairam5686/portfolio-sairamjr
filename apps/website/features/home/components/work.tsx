import { ArrowUpRightIcon } from 'lucide-react';
import Link from 'next/link';

import { NotchedProjectCard } from '@/components/ui/notched-project-card';

const featuredWork = [
  {
    title: 'Agentic AI Assessment and Proctoring System',
    link : 'https://github.com/sairam5686/JatayuS5-TITANS' , 
    description:
      'A responsive product showcase with a focused mobile layout and smooth, polished interactions.',
    video: 'https://res.cloudinary.com/dawfv3niz/video/upload/v1797943014/Proctoring_Assessment_Walkthrough_Video_Short_cjo8ni.mp4',
    tags: ['Next.js', 'React', 'Tailwind CSS', 'Motion'] as const,
  },
  {
    title: 'Social Scheduler',
    link : '' , 
    description:
      'An interactive carousel experience for browsing a visual collection across screen sizes.',
    video: 'https://res.cloudinary.com/dawfv3niz/video/upload/v1797943039/Social_Scheduler_bze6ts.mp4',
    tags: ['React', 'TypeScript', 'Tailwind CSS', 'Motion'] as const,
  },
];

export function Work() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="font-mono text-sm tracking-widest text-muted-foreground uppercase">
          Featured work
        </h2>
        <Link
          href="/project"
          className="inline-flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          View my work
          <ArrowUpRightIcon aria-hidden="true" className="size-4" />
        </Link>
      </div>

      <div className="grid gap-x-5 gap-y-12 sm:grid-cols-2 lg:gap-x-8">
        {featuredWork.map((item) => (
          <NotchedProjectCard
            key={item.title}
            href={item.link}
            title={item.title}
            description={item.description}
            video={item.video}
            tags={item.tags}
            surface="var(--color-background)"
          />
        ))}
      </div>
    </div>
  );
}
