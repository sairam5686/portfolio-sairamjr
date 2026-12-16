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
]

export function GitHubContribution() {
  return (
    <div className="space-y-6">
      <h2 className="font-mono text-sm tracking-widest text-muted-foreground uppercase">
        Tech stack and stats
      </h2>
      <div className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
        {techGroups.map(({ name, technologies }) => (
          <div key={name} className="min-w-0 space-y-3">
            <h3 className="font-mono text-xs tracking-wider text-muted-foreground uppercase">
              {name}
            </h3>
            <ul className="flex flex-wrap gap-2">
              {technologies.map(({ name: technology, logo }) => (
                <li
                  key={technology}
                  className="flex items-center gap-2 rounded-lg border border-border/60 px-3 py-2"
                >
                  <span className="flex size-6 shrink-0 items-center justify-center rounded-md bg-white p-0.5">
                    <img
                      src={logo}
                      alt=""
                      aria-hidden="true"
                      className="size-full object-contain"
                    />
                  </span>
                  <span className="text-sm font-medium text-foreground">
                    {technology}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  )
}
