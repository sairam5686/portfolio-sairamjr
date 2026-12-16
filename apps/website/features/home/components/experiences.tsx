'use client';

import {
  ArrowUpRightIcon,
  BriefcaseIcon,
  BriefcaseBusinessIcon,
  ChevronDownIcon,
  Code2Icon,
  GraduationCapIcon,
  LightbulbIcon,
  PaletteIcon,
  type LucideIcon,
} from 'lucide-react';
import Link from 'next/link';

import { AnimatedTooltip } from '@/components/ui/animated-tooltip';
import { experiences } from '@/config/experience';
import {
  CollapsibleContent,
  CollapsibleTrigger,
  CollapsibleWithContext,
} from '@repo/design-system/components/ui/collapsible';
import type { ExperiencePositionIcon } from '@/config/experience';

const experienceIcons: Record<ExperiencePositionIcon, LucideIcon> = {
  code: Code2Icon,
  design: PaletteIcon,
  education: GraduationCapIcon,
  business: BriefcaseBusinessIcon,
  idea: LightbulbIcon,
};

export function Experiences() {
  return (
    <div className="space-y-6">
      <h2 className="font-mono text-sm tracking-widest text-muted-foreground uppercase">
        Experience
      </h2>

      <div className="space-y-6">
        {experiences.map((experience) => (
          <CollapsibleWithContext
            key={experience.id}
            defaultOpen={experience.isCurrentEmployer}
          >
            <div className="group/exp">
              <CollapsibleTrigger className="flex w-full cursor-pointer items-start gap-4 text-left">
                {experience.companyLogo ? (
                  <img
                    src={experience.companyLogo}
                    alt={experience.companyName}
                    width={40}
                    height={40}
                    className="size-10 shrink-0 rounded-lg object-contain"
                  />
                ) : (
                  (() => {
                    const CompanyIcon = experience.companyIcon
                      ? experienceIcons[experience.companyIcon]
                      : BriefcaseIcon;
                    return (
                      <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-muted text-muted-foreground">
                        <CompanyIcon className="size-5" aria-hidden="true" />
                      </div>
                    );
                  })()
                )}

                <div className="flex-1 space-y-1 pt-1">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1">
                      <h3 className="font-medium text-foreground">
                        {experience.companyName}
                      </h3>
                      <Link
                        href={experience.companyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group/link flex items-center justify-center rounded-md p-1 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <ArrowUpRightIcon className="size-4" />
                      </Link>
                    </div>
                    <ChevronDownIcon className="size-4 text-muted-foreground transition-transform duration-200 [[data-state=open]_&]:rotate-180" />
                  </div>
                  <p className="text-sm text-foreground/60 leading-relaxed">
                    {experience.positions[0]?.employmentPeriod.start}
                    {' — '}
                    {experience.positions[0]?.employmentPeriod.end || '∞'}
                  </p>
                </div>
              </CollapsibleTrigger>

              <CollapsibleContent className="overflow-hidden data-[state=closed]:animate-collapsible-up data-[state=open]:animate-collapsible-down">
                <div className="ml-14 mt-3 space-y-3 border-l-2 border-muted pl-4">
                  {experience.positions.map((position) => (
                    <div key={position.id} className="space-y-2">
                      <div className="flex items-center gap-2">
                        {position.icon &&
                          (() => {
                            const PositionIcon =
                              experienceIcons[position.icon];
                            return (
                              <PositionIcon
                                className="size-4 shrink-0 text-muted-foreground"
                                aria-hidden="true"
                              />
                            );
                          })()}
                        <p className="text-sm font-medium text-foreground">
                          {position.title}
                          {position.employmentType && (
                            <span className="text-foreground/60">
                              {' '}
                              · {position.employmentType}
                            </span>
                          )}
                        </p>
                      </div>
                      {position.description && (
                        <p className="text-sm text-foreground/60 leading-relaxed">
                          {position.description}
                        </p>
                      )}
                      {position.skills && position.skills.length > 0 && (
                        <div className="flex items-center">
                          <AnimatedTooltip
                            variant="compact"
                            items={position.skills.map((skill, id) => ({
                              id,
                              name: skill.name,
                              image: skill.image,
                              imageClassName: 'border-border bg-background object-contain p-1',
                            }))}
                          />
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </CollapsibleContent>
            </div>
          </CollapsibleWithContext>
        ))}
      </div>
    </div>
  );
}
