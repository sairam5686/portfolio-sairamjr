import { USER } from '@/config/user';
import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = USER.website ?? `https://${USER.domain}`;
  const lastModified = new Date();

  return [
    {
      url: siteUrl,
      lastModified,
    },
    {
      url: new URL('/about', siteUrl).toString(),
      lastModified,
    },
  ];
}
