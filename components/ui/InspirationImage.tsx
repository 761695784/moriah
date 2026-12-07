/** Visuel généré présenté comme une inspiration (jamais comme un produit en stock). */
export function InspirationImage({ src, alt, className, sizes = "(max-width: 767px) 100vw, 40vw", ratio = "aspect-[4/5]", caption = "Visuel d’inspiration" }: { src: string; alt: string; className?: string; sizes?: string; ratio?: string; caption?: string | null }) {
  return (
    <figure className={className}>
      <div className={`${ratio} overflow-hidden rounded-[3px] bg-bordeaux/5`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`${src}-s.webp`} srcSet={`${src}-s.webp 560w, ${src}.webp 1100w`} sizes={sizes} alt={alt} loading="lazy" decoding="async" className="size-full object-cover" />
      </div>
      {caption && <figcaption className="note-inspiration mt-2">{caption}</figcaption>}
    </figure>
  );
}
