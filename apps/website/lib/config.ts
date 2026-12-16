import { Icons } from '@/components/icons';
import { SOURCE_CODE_GITHUB_URL } from '@/config/site';
import { USER } from '@/config/user';

export const DockConfig = {
  navbar: [
    { href: '/', icon: Icons.home, label: 'Home' },
    { href: '/about', icon: Icons.about, label: 'About me' },
    { href: '/project', icon: Icons.project, label: 'Projects' },
    // { href: '/guestbook', icon: Icons.guestbook, label: 'Guestbook' },
    // { href: "/resume", icon: Icons.resume, label: "Resume" },
  ],
  contact: {
    social: {
      GitHub: {
        name: 'GitHub',
        url: SOURCE_CODE_GITHUB_URL,
        icon: Icons.github,
      },
      LinkedIn: {
        name: 'LinkedIn',
        url: USER.social.linkedin,
        icon: Icons.linkedin,
      },
      X: {
        name: 'X',
        url: USER.social.twitter,
        icon: Icons.x,
      },
      email: {
        name: 'Send Email',
        url: `mailto:${USER.email}`,
        icon: Icons.email,
      },
      // Bluesky: {
      //   name: 'Bluesky',
      //   url: USER.social.bluesky,
      //   icon: Icons.bluesky,
      // },
    },
  },
};
