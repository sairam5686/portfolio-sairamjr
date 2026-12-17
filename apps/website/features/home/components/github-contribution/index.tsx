import { type PhysicsTag, PhysicsTags } from '@/components/ui/physics-tags';

const techGroups = [
  {
    name: 'Frontend',
    technologies: [
      { name: 'HTML', logo: '/tech-stack/html.svg' },
      { name: 'CSS', logo: '/tech-stack/css.svg' },
      { name: 'Tailwind CSS', logo: '/tech-stack/tailwind-css.svg' },
      { name: 'JavaScript', logo: '/tech-stack/javascript.svg' },
      { name: 'TypeScript', logo: '/tech-stack/typescript.svg' },
      { name: 'React', logo: '/tech-stack/react.svg' },
    ],
  },
  {
    name: 'Backend',
    technologies: [
      { name: 'Node.js', logo: '/tech-stack/node-js.svg' },
      { name: 'Python', logo: '/tech-stack/python.svg' },
      { name: 'Java', logo: '/tech-stack/java.svg' },
      { name: 'Flask', logo: '/tech-stack/flask.svg' },
      { name: 'FastAPI', logo: '/tech-stack/fastapi.svg' },
    ],
  },
  {
    name: 'Data',
    technologies: [
      { name: 'MongoDB', logo: '/tech-stack/mongodb.svg' },
      { name: 'MySQL', logo: '/tech-stack/mysql.svg' },
      { name: 'NumPy', logo: '/tech-stack/numpy.svg' },
      { name: 'Pandas', logo: '/tech-stack/pandas.svg' },
    ],
  },
  {
    name: 'Developer tools',
    technologies: [
      { name: 'GitHub', logo: '/tech-stack/github.svg' },
      { name: 'GitHub Actions', logo: '/tech-stack/github-actions.svg' },
    ],
  },
];

const technologies: PhysicsTag[] = techGroups.flatMap(({ technologies }) =>
  technologies.map(({ name, logo }) => ({ name, icon: logo }))
);

export function GitHubContribution() {
  return (
    <div className="space-y-6">
      <h2 className="font-mono text-sm tracking-widest text-muted-foreground uppercase">
      Tech Stack
      </h2>
      <PhysicsTags tags={technologies} />
    </div>
  );
}
