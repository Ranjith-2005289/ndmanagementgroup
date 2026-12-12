"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { ProjectImage } from "@/data/projects";
import { Icon } from "./Icon";

type GalleryProps = {
  images: ProjectImage[];
  /** Accessible name for the gallery, e.g. the project title. */
  label: string;
  thumbClassName?: string;
  columns?: string;
};

/** Thumbnail grid with a keyboard-accessible lightbox built on <dialog>. */
export function Gallery({ images, label, thumbClassName = "aspect-4/3", columns = "grid-cols-2 sm:grid-cols-3" }: GalleryProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState<number | null>(null);

  const open = (i: number) => {
    setIndex(i);
    dialogRef.current?.showModal();
  };
  const close = useCallback(() => dialogRef.current?.close(), []);
  const step = useCallback(
    (delta: number) => setIndex((i) => (i === null ? i : (i + delta + images.length) % images.length)),
    [images.length],
  );

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") step(1);
      if (event.key === "ArrowLeft") step(-1);
    };
    const onClose = () => setIndex(null);
    dialog.addEventListener("keydown", onKey);
    dialog.addEventListener("close", onClose);
    return () => {
      dialog.removeEventListener("keydown", onKey);
      dialog.removeEventListener("close", onClose);
    };
  }, [step]);

  if (images.length === 0) return null;
  const current = index === null ? null : images[index];

  return (
    <>
      <ul className={`grid gap-3 ${columns}`} aria-label={label}>
        {images.map((image, i) => (
          <li key={image.src}>
            <button
              type="button"
              onClick={() => open(i)}
              className={`group relative block w-full overflow-hidden rounded-md bg-blue-50 ${thumbClassName}`}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(min-width: 1024px) 25vw, 50vw"
                className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <span className="absolute inset-0 flex items-center justify-center bg-navy-900/0 text-white opacity-0 transition group-hover:bg-navy-900/35 group-hover:opacity-100">
                <Icon name="zoom" size={28} />
              </span>
              <span className="sr-only">Enlarge image {i + 1} of {images.length}</span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        aria-label={`${label}: image viewer`}
        className="m-auto h-dvh max-h-none w-screen max-w-none bg-transparent p-0 backdrop:bg-navy-950/90"
        onClick={(event) => event.target === event.currentTarget && close()}
      >
        {current && (
          <div className="flex h-full flex-col items-center justify-center gap-4 p-4 sm:p-10" onClick={(e) => e.target === e.currentTarget && close()}>
            <div className="relative h-[78vh] w-full max-w-5xl">
              <Image src={current.src} alt={current.alt} fill sizes="100vw" className="object-contain" />
            </div>
            <p className="max-w-3xl text-center text-sm text-blue-50">
              {current.alt} <span className="text-blue-100/60">({(index ?? 0) + 1} / {images.length})</span>
            </p>
            <div className="flex gap-3">
              {images.length > 1 && (
                <button type="button" onClick={() => step(-1)} className="inline-flex size-11 items-center justify-center rounded-md bg-white/10 text-white hover:bg-white/20">
                  <Icon name="chevronLeft" label="Previous image" />
                </button>
              )}
              <button type="button" onClick={close} className="inline-flex size-11 items-center justify-center rounded-md bg-white/10 text-white hover:bg-white/20">
                <Icon name="close" label="Close image viewer" />
              </button>
              {images.length > 1 && (
                <button type="button" onClick={() => step(1)} className="inline-flex size-11 items-center justify-center rounded-md bg-white/10 text-white hover:bg-white/20">
                  <Icon name="chevronRight" label="Next image" />
                </button>
              )}
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
