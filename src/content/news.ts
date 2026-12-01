export type NewsItem = {
  readonly id: string;
  readonly tag: string;
  readonly title: string;
  readonly date: string;
  readonly excerpt: string;
  readonly href: string;
  readonly image?: {
    readonly src: string;
    readonly width: number;
    readonly height: number;
    readonly alt: string;
    readonly side: 'start' | 'end';
    readonly position?: string;
  };
  readonly wide?: boolean;
};

export const newsSection = {
  eyebrow: 'что у нас нового',
  title: 'Новости',
} as const;

export const news: readonly NewsItem[] = [
  {
    id: 'techweek-2026',
    tag: 'Мероприятия',
    title: 'Международные игры на TechWeek',
    date: '2026-11-18',
    excerpt:
      '20-е Венчурные игры прошли в международном формате на форуме TechWeek: стартапы сошлись в «Баттле достижений».',
    href: '#event-16',
    image: {
      src: '/img/events/16/1.jpg',
      width: 2400,
      height: 1599,
      alt: 'Участники «Баттла достижений» на международных Венчурных играх на форуме TechWeek',
      side: 'end',
    },
  },
  {
    id: 'investment-leaders-2026',
    tag: 'Мероприятия',
    title: 'Игры на форуме Investment Leaders',
    date: '2026-11-14',
    excerpt:
      'Daily Challenge провели на форуме трек «Новый русский венчур»: стендапы фаундеров и инвесторов, M&A-секцию и 19-е Венчурные игры.',
    href: '#event-15',
    image: {
      src: '/img/events/15/1.jpg',
      width: 2400,
      height: 1599,
      alt: 'Финалисты и ведущие 19-х Венчурных игр на форуме Investment Leaders',
      side: 'start',
    },
  },
  {
    id: 'ledentsov-2026',
    tag: 'Мероприятия',
    title: '18-е Венчурные игры на Премии Леденцова',
    date: '2026-09-28',
    excerpt:
      '18-е Венчурные игры от Daily Challenge прошли на Премии Христофора Леденцова: стартапы вышли на сцену перед экспертным жюри.',
    href: '#event-14',
    image: {
      src: '/img/events/14/1.jpg',
      width: 2400,
      height: 1399,
      alt: 'Участники и эксперты 18-х Венчурных игр на Премии Христофора Леденцова',
      side: 'start',
    },
  },
  {
    id: 'time-of-digital-2026',
    tag: 'Мероприятия',
    title: 'Венчурные игры на форуме Время Цифры',
    date: '2026-05-27',
    excerpt:
      '17-ые Венчурные игры прошли на форуме «Время Цифры»: стартапы представили проекты экспертам и инвесторам.',
    href: '#event-13',
    wide: true,
  },
];
