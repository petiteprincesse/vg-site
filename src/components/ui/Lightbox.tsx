'use client';

import Image from 'next/image';
import { useLenis } from 'lenis/react';
import { useEffect, useRef, type KeyboardEvent, type MouseEvent, type PointerEvent } from 'react';
import { ArrowLeftIcon, ArrowRightIcon, CloseIcon } from './icons';
import styles from './Lightbox.module.css';

export type LightboxImage = {
  readonly src: string;
  readonly width: number;
  readonly height: number;
  readonly alt: string;
};

type LightboxProps = {
  images: readonly LightboxImage[];
  index: number | null;
  title: string;
  onIndexChange: (index: number) => void;
  onClose: () => void;
};

const SWIPE_X = 50;
const SWIPE_DOWN = 90;

export function Lightbox({ images, index, title, onIndexChange, onClose }: LightboxProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const swipeStart = useRef<{ x: number; y: number } | null>(null);
  const lenis = useLenis();
  const open = index !== null;
  const count = images.length;

  useEffect(() => {
    const node = dialog.current;
    if (!node) return;
    if (open && !node.open) {
      node.showModal();
      lenis?.stop();
      document.documentElement.dataset.lightbox = '';
    } else if (!open && node.open) {
      node.close();
    }
  }, [open, lenis]);

  useEffect(
    () => () => {
      if (!('lightbox' in document.documentElement.dataset)) return;
      delete document.documentElement.dataset.lightbox;
      lenis?.start();
    },
    [lenis],
  );

  const handleClose = () => {
    delete document.documentElement.dataset.lightbox;
    lenis?.start();
    onClose();
  };

  const go = (step: 1 | -1) => {
    if (index === null || count < 2) return;
    onIndexChange((index + step + count) % count);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDialogElement>) => {
    if (event.key === 'ArrowRight') go(1);
    else if (event.key === 'ArrowLeft') go(-1);
    else return;
    event.preventDefault();
  };

  const onBackdropClick = (event: MouseEvent<HTMLElement>) => {
    if (event.target === event.currentTarget) dialog.current?.close();
  };

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.isPrimary) swipeStart.current = { x: event.clientX, y: event.clientY };
  };

  const onPointerUp = (event: PointerEvent<HTMLDivElement>) => {
    const start = swipeStart.current;
    swipeStart.current = null;
    if (!start) return;
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    if (Math.abs(dx) > SWIPE_X && Math.abs(dx) > Math.abs(dy)) go(dx < 0 ? 1 : -1);
    else if (dy > SWIPE_DOWN && dy > Math.abs(dx)) dialog.current?.close();
  };

  const nearby = (slide: number) =>
    index !== null && (slide === index || count <= 3 || Math.abs(slide - index) === 1 || Math.abs(slide - index) === count - 1);

  return (
    <dialog
      ref={dialog}
      className={styles.dialog}
      aria-label={title}
      onClose={handleClose}
      onKeyDown={onKeyDown}
      onClick={onBackdropClick}
    >
      {open ? (
        <>
          <div className={styles.bar}>
            <p className={styles.counter} aria-live="polite">
              {index + 1} / {count}
            </p>
            <button type="button" className={styles.button} onClick={() => dialog.current?.close()} autoFocus>
              <CloseIcon />
              <span className="visuallyHidden">Закрыть просмотр</span>
            </button>
          </div>

          <div
            className={styles.stage}
            onPointerDown={onPointerDown}
            onPointerUp={onPointerUp}
            onPointerCancel={() => (swipeStart.current = null)}
            onClick={onBackdropClick}
          >
            {images.map((image, slide) =>
              nearby(slide) ? (
                <Image
                  key={image.src}
                  src={image.src}
                  alt={slide === index ? image.alt : ''}
                  aria-hidden={slide === index ? undefined : true}
                  fill
                  sizes="100vw"
                  quality={90}
                  loading="eager"
                  draggable={false}
                  className={styles.slide}
                  data-active={slide === index || undefined}
                />
              ) : null,
            )}
          </div>

          <div className={styles.footer}>
            {count > 1 ? (
              <button type="button" className={styles.button} onClick={() => go(-1)}>
                <ArrowLeftIcon />
                <span className="visuallyHidden">Предыдущее фото</span>
              </button>
            ) : null}
            <p className={styles.caption}>{images[index]?.alt}</p>
            {count > 1 ? (
              <button type="button" className={styles.button} onClick={() => go(1)}>
                <ArrowRightIcon />
                <span className="visuallyHidden">Следующее фото</span>
              </button>
            ) : null}
          </div>
        </>
      ) : null}
    </dialog>
  );
}
