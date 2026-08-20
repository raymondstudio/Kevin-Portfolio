import { ArrowLeft, ArrowRight, ArrowsOut, Play, X } from "@phosphor-icons/react";
import { useEffect, useRef, useState } from "react";
import type { ProjectMedia } from "../data/projects";

type ProjectGalleryProps = {
  title: string;
  intro: string;
  media: ProjectMedia[];
};

function MediaFrame({
  item,
  index,
  onOpen,
}: {
  item: ProjectMedia;
  index: number;
  onOpen: (index: number, opener: HTMLButtonElement) => void;
}) {
  const aspectRatio = `${item.width} / ${item.height}`;
  const [mediaError, setMediaError] = useState(false);

  return (
    <article className="group w-[min(86vw,55rem)] shrink-0 snap-start md:w-[min(70vw,58rem)]">
      <div
        className="relative overflow-hidden border hairline bg-charcoal/50"
        style={{ aspectRatio }}
      >
        {item.type === "image" ? (
          <button
            type="button"
            aria-label={`Open ${item.title}`}
            onClick={(event) => onOpen(index, event.currentTarget)}
            className="absolute inset-0 block h-full w-full cursor-zoom-in text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-gold"
          >
            {mediaError ? (
              <span className="flex h-full items-end bg-charcoal p-5 font-technical text-xs text-ink/70">
                Project visual unavailable.
              </span>
            ) : (
              <>
                <img
                  src={item.src}
                  alt={item.alt}
                  width={item.width}
                  height={item.height}
                  loading="lazy"
                  decoding="async"
                  onError={() => setMediaError(true)}
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.015]"
                />
                <span className="absolute bottom-4 right-4 inline-flex items-center gap-2 border border-bone/30 bg-void/80 px-3 py-2 font-technical text-[9px] uppercase tracking-[0.16em] text-bone opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-within:opacity-100">
                  <ArrowsOut size={13} className="text-gold" />
                  Expand
                </span>
              </>
            )}
          </button>
        ) : (
          <div className="relative h-full w-full">
            <video
              poster={item.poster}
              preload="none"
              controls
              playsInline
              aria-label={item.alt}
              onError={() => setMediaError(true)}
              className="h-full w-full object-cover"
            >
              <source src={item.src} />
            </video>
            {mediaError ? (
              <span className="absolute inset-x-4 bottom-4 border border-bone/20 bg-void/85 p-3 font-technical text-xs text-ink/70">
                Demo unavailable. The poster remains available.
              </span>
            ) : (
              <span className="pointer-events-none absolute left-4 top-4 inline-flex items-center gap-2 border border-gold/50 bg-void/80 px-3 py-2 font-technical text-[9px] uppercase tracking-[0.16em] text-gold">
                <Play size={12} weight="fill" />
                Demo
              </span>
            )}
          </div>
        )}
      </div>
      <div className="mt-4 flex gap-4 border-t hairline pt-4">
        <span className="font-serifDisplay text-xl italic text-gold">
          {String(index + 1).padStart(2, "0")}
        </span>
        <div>
          <h3 className="font-technical text-[10px] uppercase tracking-[0.18em] text-bone">
            {item.title}
          </h3>
          <p className="mt-2 max-w-xl font-technical text-xs leading-relaxed text-ink/65">
            {item.caption}
          </p>
        </div>
      </div>
    </article>
  );
}

function MediaLightbox({
  media,
  activeIndex,
  onClose,
  onChange,
}: {
  media: ProjectMedia[];
  activeIndex: number;
  onClose: () => void;
  onChange: (index: number) => void;
}) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const item = media[activeIndex];

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowLeft") onChange((activeIndex - 1 + media.length) % media.length);
      if (event.key === "ArrowRight") onChange((activeIndex + 1) % media.length);
      if (event.key === "Tab") {
        const focusable = dialogRef.current?.querySelectorAll<HTMLElement>(
          'button:not([disabled]), video[controls]'
        );
        if (!focusable?.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeIndex, media.length, onChange, onClose]);

  if (!item) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-lightbox-title"
      ref={dialogRef}
      className="fixed inset-0 z-[70] flex items-center justify-center bg-void/95 p-5 md:p-10"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="flex max-h-full w-full max-w-6xl flex-col">
        <div className="mb-4 flex items-center justify-between gap-4">
          <div>
            <p className="font-technical text-[9px] uppercase tracking-[0.2em] text-gold">
              Project gallery / {String(activeIndex + 1).padStart(2, "0")} / {String(media.length).padStart(2, "0")}
            </p>
            <h2 id="project-lightbox-title" className="mt-2 font-serifDisplay text-2xl text-bone">
              {item.title}
            </h2>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close project gallery"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center border hairline text-bone transition-colors hover:border-gold hover:text-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
          >
            <X size={18} />
          </button>
        </div>

        <div className="relative flex min-h-0 items-center justify-center border hairline bg-charcoal/30 p-2 md:p-4">
          {item.type === "image" ? (
            <img
              src={item.src}
              alt={item.alt}
              width={item.width}
              height={item.height}
              decoding="async"
              className="max-h-[68vh] w-full object-contain"
            />
          ) : (
            <video
              poster={item.poster}
              preload="none"
              controls
              playsInline
              aria-label={item.alt}
              className="max-h-[68vh] w-full object-contain"
            >
              <source src={item.src} />
            </video>
          )}
        </div>

        <div className="mt-4 flex items-start justify-between gap-6">
          <p className="max-w-2xl font-technical text-xs leading-relaxed text-ink/70">{item.caption}</p>
          <div className="flex shrink-0 gap-2">
            <button
              type="button"
              onClick={() => onChange((activeIndex - 1 + media.length) % media.length)}
              aria-label="Previous gallery item"
              disabled={media.length < 2}
              className="inline-flex h-10 w-10 items-center justify-center border hairline text-bone transition-colors hover:border-gold hover:text-gold disabled:cursor-not-allowed disabled:opacity-30 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            >
              <ArrowLeft size={17} />
            </button>
            <button
              type="button"
              onClick={() => onChange((activeIndex + 1) % media.length)}
              aria-label="Next gallery item"
              disabled={media.length < 2}
              className="inline-flex h-10 w-10 items-center justify-center border hairline text-bone transition-colors hover:border-gold hover:text-gold disabled:cursor-not-allowed disabled:opacity-30 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            >
              <ArrowRight size={17} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ProjectGallery({ title, intro, media }: ProjectGalleryProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const lightboxOpenerRef = useRef<HTMLButtonElement | null>(null);
  const [activeSlide, setActiveSlide] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  function moveTrack(direction: 1 | -1) {
    const track = trackRef.current;
    const slide = track?.firstElementChild as HTMLElement | null;
    if (!track || !slide) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.scrollBy({
      left: direction * (slide.offsetWidth + 24),
      behavior: reducedMotion ? "auto" : "smooth"
    });
  }

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const currentTrack = track;

    function updateActiveSlide() {
      const slides = Array.from(currentTrack.children) as HTMLElement[];
      const closestIndex = slides.reduce((bestIndex, slide, index) => {
        const best = slides[bestIndex];
        return Math.abs(slide.offsetLeft - currentTrack.scrollLeft) < Math.abs(best.offsetLeft - currentTrack.scrollLeft)
          ? index
          : bestIndex;
      }, 0);
      setActiveSlide(closestIndex);
    }

    currentTrack.addEventListener("scroll", updateActiveSlide, { passive: true });
    return () => currentTrack.removeEventListener("scroll", updateActiveSlide);
  }, [media.length]);

  useEffect(() => {
    if (lightboxIndex === null) lightboxOpenerRef.current?.focus();
  }, [lightboxIndex]);

  if (!media.length) {
    return (
      <section className="border-y hairline py-16" aria-label={`${title} project documentation`}>
        <p className="font-technical text-[10px] uppercase tracking-[0.2em] text-gold">Project documentation</p>
        <p className="mt-3 font-serifDisplay text-2xl text-bone">More system visuals coming soon.</p>
      </section>
    );
  }

  return (
    <section className="border-y hairline py-16 md:py-24" aria-labelledby="project-gallery-heading">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="flex flex-col gap-6 border-b hairline pb-7 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-technical text-[10px] uppercase tracking-[0.24em] text-gold">Selected output</p>
            <h2 id="project-gallery-heading" className="mt-3 font-serifDisplay text-4xl text-bone md:text-5xl">
              Project <span className="italic text-gold">Gallery</span>
            </h2>
            <p className="mt-4 max-w-xl font-technical text-sm leading-relaxed text-ink/70">{intro}</p>
          </div>
          <div className="flex items-center justify-between gap-5 md:justify-end">
            <p className="font-technical text-[10px] uppercase tracking-[0.18em] text-muted" aria-live="polite">
              {String(activeSlide + 1).padStart(2, "0")} / {String(media.length).padStart(2, "0")}
            </p>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => moveTrack(-1)}
                aria-label="Previous gallery item"
                disabled={media.length < 2}
                className="inline-flex h-9 w-9 items-center justify-center border hairline text-bone transition-colors hover:border-gold hover:text-gold disabled:cursor-not-allowed disabled:opacity-30 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
              >
                <ArrowLeft size={15} />
              </button>
              <button
                type="button"
                onClick={() => moveTrack(1)}
                aria-label="Next gallery item"
                disabled={media.length < 2}
                className="inline-flex h-9 w-9 items-center justify-center border hairline text-bone transition-colors hover:border-gold hover:text-gold disabled:cursor-not-allowed disabled:opacity-30 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
              >
                <ArrowRight size={15} />
              </button>
            </div>
          </div>
        </div>

        <div
          ref={trackRef}
          className="mt-8 flex snap-x snap-mandatory gap-6 overflow-x-auto overscroll-x-contain pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          aria-label={`${title} media gallery`}
        >
          {media.map((item, index) => (
            <div key={`${item.src}-${index}`} ref={() => undefined}>
              <MediaFrame
                item={item}
                index={index}
                onOpen={(nextIndex, opener) => {
                  setLightboxIndex(nextIndex);
                  lightboxOpenerRef.current = opener;
                }}
              />
            </div>
          ))}
        </div>

        <div className="mt-5 flex items-center gap-2" aria-hidden="true">
          {media.map((item, index) => (
            <span
              key={`${item.src}-progress`}
              className={`h-px transition-all duration-300 ${index === activeSlide ? "w-10 bg-gold" : "w-4 bg-bone/20"}`}
            />
          ))}
        </div>
      </div>

      {lightboxIndex !== null ? (
        <MediaLightbox
          media={media}
          activeIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onChange={setLightboxIndex}
        />
      ) : null}
    </section>
  );
}
