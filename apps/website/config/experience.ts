export type ExperiencePositionIcon =
  /** Icon key used to render the position category in the UI. */
  'code' | 'design' | 'education' | 'business' | 'idea';

export type ExperienceSkill = {
  name: string;
  /** SVG or image path shown in the skill tooltip. */
  image: string;
};

export type ExperiencePosition = {
  id: string;
  title: string;
  /**
   * Employment period of the position.
   * Use "MM.YYYY" or "YYYY" format. Omit `end` for current roles.
   */
  employmentPeriod: {
    /** Start date (e.g., "10.2022" or "2020"). */
    start: string;
    /** End date; leave undefined for "Present". */
    end?: string;
  };
  /** Full-time | Part-time | Contract | Internship, etc. */
  employmentType?: string;
  description?: string;
  /** UI icon to represent the role type. */
  icon?: ExperiencePositionIcon;
  skills?: ExperienceSkill[];
  /** Whether the position is expanded by default in the UI. */
  isExpanded?: boolean;
};

export type Experience = {
  id: string;
  companyName: string;
  companyUrl: string;
  city: string;
  /** URL to the company logo (absolute URL or path under /public). */
  companyLogo?: string;
  /** Fallback icon when a company logo is not available. */
  companyIcon?: ExperiencePositionIcon;
  /** Roles held at this company; keep newest first for display. */
  positions: ExperiencePosition[];
  /** Marks the company as the current employer for highlighting. */
  isCurrentEmployer?: boolean;
};

export const experiences: Experience[] = [
  {
    id: 'Virtusa',
    companyName: 'Virtusa',
    companyUrl: 'https://www.virtusa.com',
    city: 'Chennai',
    companyLogo: '/assets/image.png',
    companyIcon: 'code',
    positions: [
      {
        id: 'Virtusa',
        title: 'Full stack',
        employmentPeriod: { start: 'January(2026)', end:'july(2026)' },
        employmentType: 'Internship',
        description:
          'Placeholder experience entry for preview. Replace with your real role before publishing.',
        icon: 'code',
        skills: [       
                 { name: 'React', image: '/tech-stack/react.svg' },
                 { name: 'Tailwind CSS', image: '/tech-stack/tailwind-css.svg'} ,
                 { name: 'Javascript', image: '/tech-stack/javascript.svg'} , 
                 { name: 'Typescript', image: '/tech-stack/typescript.svg'} ,
                 {name: 'Python' , image:'/tech-stack/python.svg'} ,
                 {name: 'Fastapi' , image:'/tech-stack/fastapi.svg'} , 
                 {name: 'WebRTC' , image:'/tech-stack/webrtc-svgrepo-com.svg'} , 

                 {name: 'MySQL' , image:'/tech-stack/mysql.svg'} , 
                 {name : 'Mongo DB' , image:'/tech-stack/mongodb.svg'} , 
        ],
      },
    ],

  },
  {
    id: 'Derelle-intern',
    companyName: 'Derelle Consulting Private Limited',
    companyUrl: 'https://example.com',
    city: 'Chennai',
    companyIcon: 'business',
    positions: [
      {
        id: 'intern',
        title: 'Full Stack',
        employmentPeriod: { start: 'October(2024)', end: 'December(2024)' },
        employmentType: 'Internship',
        description:
          'Placeholder experience entry for preview. Replace with your real role before publishing.',
        icon: 'code',
        skills: [
                 { name: 'React', image: '/tech-stack/react.svg' },
                 { name: 'Tailwind CSS', image: '/tech-stack/tailwind-css.svg'} ,
                 { name: 'Typescript', image: '/tech-stack/typescript.svg'} , 
                 { name: 'Node ', image: '/tech-stack/node-js.svg' },
                 { name: 'Express', image: '/tech-stack/Express.svg' },
                 {name : 'Mongo DB' , image:'/tech-stack/mongodb.svg'} , 
                 {name: 'SQL' , image:'/tech-stack/mysql.svg'}


              ],
      },
    ],
  },
];
