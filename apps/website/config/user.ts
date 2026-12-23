import { type Experience, experiences } from './experience';

export type User = {
  firstName: string;
  lastName: string;
  name: string;
  email: string;
  location: string;
  domain: string;
  website?: string;
  description: string;
  jobTitle: string;
  twitterHandle: string;
  namePronunciationUrl: string;
  username: string;
  tagline: string;
  social: {
    twitter: string;
    github: string;
    linkedin: string;
    bluesky: string;
  };
  image: {
    profile: string;
  };
  flipSentences: string[];
  experiences?: Experience[];
};

const USER: User = {
  firstName: 'J.R.Sairam',
  lastName: '',
  name: 'Sairam',
  email: 'jrsairam5686@gmail.com',
  domain: process.env.NEXT_PUBLIC_SITE_URL
    ? new URL(process.env.NEXT_PUBLIC_SITE_URL).host
    : 'localhost:6969',
  jobTitle: 'Software Developer',
  username: 'Sairam',
  tagline: 'Sairam — Crafting tools people actually want to use',
  twitterHandle: '',
  location: 'India',
  description:
    'Notes on building thoughtful products, navigating frontend architecture, and figuring out what good software really looks like.',
  namePronunciationUrl: '',
  social: {
    twitter: '',
    github: 'https://github.com/sairam5686',
    linkedin: 'https://www.linkedin.com/in/sairam-j-r',
    bluesky: '',
  },
  flipSentences: [
    'Crafting tools people actually want to use.',
    'Frontend architecture & design systems.',
    'Developer tooling, done thoughtfully.',
    'Building with intention.',
    'A UI engineering studio.',
  ],
  image: {
    profile: 'https://res.cloudinary.com/dawfv3niz/image/upload/v1796477661/Sairam_Photo_Latest_gxuotl.jpg',
  },
  experiences: experiences,
};

USER.website = `https://${USER.domain}`;

export { USER };
