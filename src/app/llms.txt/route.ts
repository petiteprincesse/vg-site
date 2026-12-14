import { audiences } from '@/content/audiences';
import { faq } from '@/content/faq';
import { hero } from '@/content/hero';
import { historyEvents } from '@/content/history';
import { partners } from '@/content/partners';
import { site } from '@/content/site';
import { teamGroups } from '@/content/team';

export const dynamic = 'force-static';

const longDate = new Intl.DateTimeFormat('ru-RU', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

const clean = (text: string) => text.replace(/\s+/g, ' ').trim();

export function GET() {
  const people = teamGroups.flatMap((group) => group.members);

  const lines = [
    `# ${site.name}`,
    '',
    `> ${site.seoDescription}`,
    '',
    ...hero.paragraphs.map(clean),
    '',
    `Организатор — ${site.organizer.name} (${site.organizer.url}). Сайт: ${site.url}/`,
    '',
    '## Кому подходят игры',
    '',
    ...audiences.flatMap((item) => [`- ${item.title}`, ...item.points.map((point) => `  - ${clean(point).replace(/\.?$/, '.')}`)]),
    '',
    '## Проведённые игры',
    '',
    ...historyEvents.map(
      (event) => `- ${event.date ? `${longDate.format(new Date(event.date))} — ` : `${event.year} — `}${event.title}. ${clean(event.summary).replace(/\s*\([^)]*\d{4}\)$/, '')}`,
    ),
    '',
    '## Частые вопросы',
    '',
    ...faq.flatMap((item) => [`### ${item.question}`, '', item.answer, '']),
    '## Команда',
    '',
    ...people.map((person) => `- ${person.name}${person.role ? ` — ${person.role}` : ''}`),
    '',
    '## Партнёры',
    '',
    ...partners.map((partner) => `- ${partner.name}${partner.href ? ` (${partner.href})` : ''}`),
    '',
    '## Ссылки',
    '',
    `- [Главная страница](${site.url}/): описание проекта, история игр, команда, партнёры и FAQ`,
    `- [Подать заявку](${site.url}/#contact): форма для фаундеров, экспертов, партнёров и инвесторов`,
    `- [Карта сайта](${site.url}/sitemap.xml)`,
    '',
  ];

  return new Response(lines.join('\n'), {
    headers: { 'content-type': 'text/markdown; charset=utf-8' },
  });
}
