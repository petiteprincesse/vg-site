import { historyEvents, historySection } from '@/content/history';
import { Accordion, type AccordionItemModel } from '@/components/ui/Accordion';
import { Section } from '@/components/layout/Section';
import { SectionHeading } from '@/components/layout/SectionHeading';
import { Reveal } from '@/components/motion/Reveal';
import { Typewriter } from '@/components/motion/Typewriter';
import grid from '@/styles/grid.module.css';
import { cn } from '@/lib/cn';
import { EventGallery } from './EventGallery';
import styles from './History.module.css';

const items: AccordionItemModel[] = historyEvents.map((event) => ({
  id: event.id,
  aside: event.date ? <time dateTime={event.date}>{event.year}</time> : event.year,
  title: event.title,
  panel: (
    <div className={styles.panel}>
      <div className={styles.details}>
        <p className={styles.summary}>{event.summary}</p>
        {event.description ? <p className={styles.description}>{event.description}</p> : null}
        {event.highlights?.length ? (
          <ul className={styles.highlights} aria-label="Программа">
            {event.highlights.map((item) => (
              <li key={item} className={styles.highlight}>
                {item}
              </li>
            ))}
          </ul>
        ) : null}
      </div>

      <EventGallery title={event.title} gallery={event.gallery} />
    </div>
  ),
}));

export function History() {
  return (
    <Section id="history" labelledBy="history-title">
      <SectionHeading id="history-title" eyebrow={historySection.eyebrow} title={historySection.title} />

      <div className={grid.grid}>
        <div className={cn(grid.colRightHalf, styles.intro)}>
          {historySection.body.map((paragraph, index) => (
            <Typewriter key={index} parts={[{ text: paragraph }]} delay={0.1 + index * 1.2} maxDuration={1.8} />
          ))}
        </div>
      </div>

      <Reveal y={32}>
        <Accordion items={items} defaultOpenId={historySection.defaultOpenId} className={styles.list} />
      </Reveal>
    </Section>
  );
}
