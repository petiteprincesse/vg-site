'use client';

import Image, { getImageProps } from 'next/image';
import { useEffect, useMemo, useRef, useState, type CSSProperties } from 'react';
import type { HistoryMedia } from '@/content/history';
import { useAccordionItem } from '@/components/ui/Accordion';
import { ExpandIcon } from '@/components/ui/icons';
import { Lightbox } from '@/components/ui/Lightbox';
import styles from './History.module.css';

type ImageMedia = Extract<HistoryMedia, { kind: 'image' }>;
type VideoMedia = Extract<HistoryMedia, { kind: 'video' }>;

const SHOT_RATIO = 425 / 356;

function thumbSizes(ratio: number, featured: boolean) {
  const cover = Math.max(1, ratio / SHOT_RATIO);
  const phone = Math.ceil((featured ? 92 : 46) * cover);
  const tablet = Math.ceil(31 * cover);
  const desktop = Math.ceil(Math.max(23, 18.54 * ratio));
  const wide = Math.ceil(Math.max(430, 356 * ratio));
  return `(max-width: 639px) ${phone}vw, (max-width: 1279px) ${tablet}vw, (max-width: 1919px) ${desktop}vw, ${wide}px`;
}

function posterUrl(src: string) {
  return getImageProps({ src, alt: '', width: 480, height: 360 }).props.src;
}

function GalleryVideo({ media, playing }: { media: VideoMedia; playing: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (playing) video.play().catch(() => undefined);
    else video.pause();
  }, [playing]);

  return (
    <video
      ref={ref}
      className={styles.shotImage}
      src={media.src}
      poster={posterUrl(media.poster)}
      aria-label={media.alt}
      muted
      loop
      playsInline
      preload="none"
    />
  );
}

export function EventGallery({ title, gallery }: { title: string; gallery: readonly HistoryMedia[] }) {
  const { open, visited } = useAccordionItem();
  const [viewing, setViewing] = useState<number | null>(null);
  const images = useMemo(() => gallery.filter((media): media is ImageMedia => media.kind === 'image'), [gallery]);
  const featured = gallery.length % 2 === 1;

  return (
    <>
      <ul className={styles.gallery} style={{ '--cols': Math.max(3, gallery.length) } as CSSProperties}>
        {gallery.map((media, index) => (
          <li key={media.src} className={styles.shot} style={{ '--i': index } as CSSProperties}>
            {!visited ? null : media.kind === 'image' ? (
              <button
                type="button"
                className={styles.shotButton}
                onClick={() => setViewing(images.indexOf(media))}
                aria-label={`Открыть фото на весь экран: ${media.alt}`}
              >
                <Image
                  src={media.src}
                  alt={media.alt}
                  fill
                  sizes={thumbSizes(media.width / media.height, featured && index === 0)}
                  quality={85}
                  className={styles.shotImage}
                />
                <span className={styles.expand} aria-hidden>
                  <ExpandIcon />
                </span>
              </button>
            ) : (
              <GalleryVideo media={media} playing={open} />
            )}
          </li>
        ))}
      </ul>

      <Lightbox
        images={images}
        index={viewing}
        title={`Фото: ${title}`}
        onIndexChange={setViewing}
        onClose={() => setViewing(null)}
      />
    </>
  );
}
