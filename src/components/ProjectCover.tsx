type ProjectCoverProps = {
  src: string;
  alt: string;
  title: string;
  compact?: boolean;
};

export default function ProjectCover({ src, alt, title, compact = false }: ProjectCoverProps) {
  return (
    <figure className={`group relative w-full overflow-hidden border hairline bg-charcoal/35 ${compact ? "aspect-[3/2]" : "aspect-[3/2] md:aspect-[16/10]"}`}>
      <img
        src={src}
        alt={alt}
        width={1536}
        height={1024}
        loading="lazy"
        decoding="async"
        sizes="(max-width: 1023px) 100vw, 50vw"
        className="h-full w-full object-contain p-2 transition-transform duration-500 ease-out group-hover:scale-[1.012] md:p-3"
        onError={(event) => {
          event.currentTarget.style.display = "none";
        }}
      />
      <figcaption className="pointer-events-none absolute bottom-0 left-0 right-0 flex items-center justify-between border-t hairline bg-void/90 px-3 py-2 font-technical text-[9px] uppercase tracking-[0.14em] text-muted">
        <span>{title}</span>
        <span className="text-gold">Project cover</span>
      </figcaption>
    </figure>
  );
}
