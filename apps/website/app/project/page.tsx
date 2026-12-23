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
    title: 'Agentic AI Assessment and Proctoring System',
    href : 'https://github.com/sairam5686/JatayuS5-TITANS' , 
    description:"AI-powered assessment platform featuring secure examinations, automated evaluation with human-in-the-loop review, real-time proctoring, and Third Eye, a mobile-based monitoring system for enhanced exam security."
    ,video: 'https://res.cloudinary.com/dawfv3niz/video/upload/v1797943014/Proctoring_Assessment_Walkthrough_Video_Short_cjo8ni.mp4',
    techStack: [ 'React', 'Tailwind CSS' , "TypeScript"  , "Python" , "FastAPI" , "MongoDB" , "WebRTC" , "Tensorflow" ] as const,
  },
  {
    title: 'Social Scheduler',
    href : 'https://github.com/sairam5686/Media_Schedular' , 
    description:
      'AI-powered social media scheduler with multi-platform post management, automated scheduling, performance tracking, AI-generated content, and content recommendations.',
    video: 'https://res.cloudinary.com/dawfv3niz/video/upload/v1797943039/Social_Scheduler_bze6ts.mp4',
    techStack: ['React', 'TypeScript', 'Tailwind CSS',  "Python"  , "Flask" , "Postpeer"  , 'Grok' , 'MySQL' , "MongoDB"] as const,
  },
  {
    title: 'Reactify',
    href: 'https://github.com/sairam5686/Reactify',
    description:
      'AI-powered code/website generation platform that converts natural-language prompts into React and full-stack applications, featuring automated code generation, an interactive code editor, and live previews using WebContainers.',
    techStack: ['React' , 'TypeScript' , 'Tailwind CSS' , 'Node.js' , 'Express' , 'Claude' , 'WebContainer'] as const,
  },
  {
    title: 'Multiple Diseases Analyzer',
    href: 'https://github.com/sairam5686/Multiple-disease-analyzer',
    description:
      'Developed a machine learning-based disease prediction platform that analyzes multiple health conditions using trained models, with an interactive Streamlit interface and data visualizations for prediction insights',
    techStack: ["Python" , "NumPy" , "Pandas" , "Streamlit" , "Scikit Learn" ] as const,
  },
  {
    title: 'Aritcal Summerizer',
    href: 'https://github.com/sairam5686/airizer',
    description:
      'Developed an AI-powered article summarization tool that extracts key information from articles and generates concise summaries, helping users quickly understand lengthy content.',
    techStack: [ 'React' , "JavaScript", "Node.js" , 'Claude' , 'Rapid Api'] as const,
  } , 
   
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
                My collection of projects showcasing my work, ideas, and
                 the solutions I've built to solve real-world problems.
              </p>
            </div>

            <div className="grid gap-x-5 gap-y-12 sm:grid-cols-2 lg:gap-x-8">
              {projects.map((project) => (
                <NotchedProjectCard
                  key={project.title}
                  href={project.href}
                  title={project.title}
                  description={project.description}
                  {...(project.video ? { video: project.video } : {})}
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
