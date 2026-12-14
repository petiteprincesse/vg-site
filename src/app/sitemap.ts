import type { MetadataRoute } from 'next';
import { site } from '@/content/site';
import { historyEvents, lastEventDate } from '@/content/history';
import { teamGroups } from '@/content/team';
import { isUpcoming, upcomingGame } from '@/content/upcoming';

export const revalidate = 3600;

export default function sitemap(): MetadataRoute.Sitemap {
  const images = [
    '/img/hero.jpg',
    ...(isUpcoming(upcomingGame) ? [upcomingGame.poster.src] : []),
    ...historyEvents.flatMap((event) => event.gallery.flatMap((media) => (media.kind === 'image' ? [media.src] : []))),
    ...teamGroups.flatMap((group) => group.members.map((member) => member.photo.src)),
  ].map((src) => `${site.url}${src}`);

  return [{ url: `${site.url}/`, lastModified: lastEventDate, changeFrequency: 'monthly', priority: 1, images }];
}
