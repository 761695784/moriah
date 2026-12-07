"use client";

import { useRef, useState } from "react";

interface Props {
  src: string;
  poster: string;
  title: string;
  duree?: string;
  className?: string;
  /** Petit format : titre masqué sur téléphone, bouton plus petit. */
  compact?: boolean;
  /** Variante accueil : le poster s'efface en fondu au lancement (sinon il disparaît immédiatement). */
  fondu?: boolean;
}

/**
 * Vidéo verticale d'une vraie réalisation. Rien n'est téléchargé avant le clic (preload="none") ;
 * au clic : lecture avec le son et commandes natives. Une seule vidéo joue à la fois.
 */
export function VideoClip({ src, poster, title, duree, className, compact = false, fondu = false }: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);

  const play = () => {
    document.querySelectorAll<HTMLVideoElement>("video[data-clip]").forEach((v) => v !== ref.current && v.pause());
    setStarted(true);
    requestAnimationFrame(() => ref.current?.play().catch(() => undefined));
  };

  return (
    <div className={`relative aspect-[9/16] overflow-hidden rounded-[3px] bg-encre ${className ?? ""}`}>
      <video
        ref={ref}
        data-clip
        src={src}
        poster={poster}
        preload="none"
        playsInline
        controls={started}
        className={`size-full object-cover ${fondu ? `transition-transform duration-700 ease-[var(--ease-expo)] ${started ? "scale-100" : "scale-[1.03]"}` : ""}`}
        aria-label={title}
      />
      {/* Le poster s'efface quand la lecture commence (en fondu dans la variante accueil) */}
      {(fondu || !started) && (
      <button
        type="button"
        onClick={play}
        tabIndex={started ? -1 : 0}
        aria-hidden={started}
        className={`group absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-encre/75 via-transparent to-transparent p-4 text-left text-blanc ${fondu ? "transition-opacity duration-500" : ""} ${started ? "pointer-events-none opacity-0" : "opacity-100"}`}
      >
          <span className={`mb-auto ml-auto grid place-items-center rounded-full bg-blanc/90 text-bordeaux transition-transform duration-300 group-hover:scale-110 ${compact ? "size-10 md:size-14" : "size-14"}`}>
            <svg aria-hidden width="18" height="20" viewBox="0 0 18 20">
              <path d="M2 1.5v17L17 10z" fill="currentColor" />
            </svg>
          </span>
          <span className={`font-serif text-xl leading-tight ${compact ? "max-md:sr-only" : ""}`}>{title}</span>
          {duree && <span className={`text-xs text-blanc/75 ${compact ? "max-md:hidden" : ""}`}>Vidéo · {duree} · avec le son</span>}
          <span className="sr-only">Lire la vidéo</span>
      </button>
      )}
    </div>
  );
}
