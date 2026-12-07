"use client";

import Image from "next/image";
import { useRef, useState } from "react";

type Source = { kind: "youtube"; id: string } | { kind: "mp4"; src: string };

interface Props {
  source: Source;
  title: string;
  /** Affiche locale (rien n'est chargé depuis l'hébergeur avant le clic). */
  poster?: string;
  className?: string;
}

/**
 * Vidéo « façade » : seule une affiche locale est rendue. Au clic :
 *  - YouTube → iframe youtube-nocookie en lecture automatique ;
 *  - MP4 → <video controls> chargée à ce moment-là, avec message si le fichier ne répond pas.
 * Évite le poids et les cookies tiers au chargement de la page.
 */
export function VideoFacade({ source, title, poster, className = "" }: Props) {
  const [on, setOn] = useState(false);
  const [failed, setFailed] = useState(false);
  const video = useRef<HTMLVideoElement>(null);

  return (
    <div className={`relative aspect-video overflow-hidden rounded-[18px] bg-black text-white ${className}`}>
      {on && source.kind === "youtube" && (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${source.id}?autoplay=1&rel=0`}
          title={title}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
          className="absolute inset-0 h-full w-full"
        />
      )}
      {on && source.kind === "mp4" && !failed && (
        <video ref={video} src={source.src} poster={poster} controls autoPlay playsInline preload="metadata" onError={() => setFailed(true)} className="absolute inset-0 h-full w-full bg-black object-contain" />
      )}
      {on && failed && (
        <p role="alert" className="absolute inset-0 grid place-items-center p-6 text-center">
          La vidéo ne se charge pas. Vérifiez votre connexion puis réessayez.
        </p>
      )}
      {!on && (
        <button type="button" onClick={() => setOn(true)} className="group absolute inset-0 block text-left" aria-label={`Lire la vidéo : ${title}`}>
          {poster && <Image src={poster} alt="" fill sizes="(min-width: 1024px) 900px, 100vw" className="object-cover opacity-80 transition-transform duration-700 motion-safe:group-hover:scale-[1.03]" />}
          <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
          <span aria-hidden className="absolute inset-0 grid place-items-center">
            <span className="grid size-20 place-items-center rounded-full bg-accent text-accent-ink shadow-[0_12px_40px_rgba(0,0,0,0.35)] transition-transform duration-300 motion-safe:group-hover:scale-110">
              <svg width="30" height="30" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>
            </span>
          </span>
          <span className="absolute inset-x-0 bottom-0 p-5 sm:p-7">
            <span className="font-display block text-[clamp(1.2rem,2.2vw,1.8rem)]">{title}</span>
          </span>
        </button>
      )}
    </div>
  );
}
