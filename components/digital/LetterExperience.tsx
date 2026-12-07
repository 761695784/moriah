"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export type LetterContent = {
  prenom: string;
  message: string;
  signature: string;
  souvenirs: { src: string; legende: string }[];
};

/** Phases : 0 fermée · 1 cachet rompu · 2 rabat ouvert · 3 lettre sortie · 4 lettre dépliée · 5 souvenirs */
type Phase = 0 | 1 | 2 | 3 | 4 | 5;

interface Props {
  content: LetterContent;
  compact?: boolean;
  /** Change pour rejouer l'ouverture depuis l'extérieur (ex. après modification du texte). */
  replayKey?: number;
}

/**
 * Cadeau numérique de démonstration : une enveloppe scellée qui s'ouvre, une lettre qui se déplie,
 * des souvenirs qui apparaissent. Entièrement en code (aucune vidéo), utilisable au clavier.
 */
export function LetterExperience({ content, compact = false, replayKey = 0 }: Props) {
  const reduced = useReducedMotion();
  const [phase, setPhase] = useState<Phase>(0);
  const timers = useRef<number[]>([]);
  const letterRef = useRef<HTMLDivElement>(null);
  const [lastKey, setLastKey] = useState(replayKey);

  if (lastKey !== replayKey) {
    setLastKey(replayKey);
    setPhase(0);
  }

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const open = () => {
    timers.current.forEach(clearTimeout);
    if (reduced) {
      setPhase(5);
      return;
    }
    const steps: [Phase, number][] = [
      [1, 0],
      [2, 450],
      [3, 1150],
      [4, 1950],
      [5, compact ? 99999 : 3400],
    ];
    timers.current = steps.map(([p, t]) => window.setTimeout(() => setPhase(p), t));
  };

  useEffect(() => {
    if (phase === 4) letterRef.current?.focus({ preventScroll: true });
  }, [phase]);

  const lines = content.message.split(/\n+/).filter(Boolean);
  const greeting = content.prenom ? `${content.prenom},` : "Pour toi,";

  return (
    <div className={`relative mx-auto w-full ${compact ? "max-w-[30rem]" : "max-w-[44rem]"}`}>
      {/* Scène de l'enveloppe */}
      <div className={`relative mx-auto [perspective:1400px] ${phase >= 4 ? "h-0 opacity-0" : "aspect-[1.55] opacity-100"} transition-[opacity] duration-500`} aria-hidden={phase >= 4}>
        {/* Lettre à l'intérieur (sort par le haut) */}
        <div
          className={`on-light absolute inset-x-[7%] top-[8%] h-[84%] rounded-[2px] bg-[#fffdf8] shadow-md transition-transform duration-[900ms] ease-[var(--ease-expo)] ${phase >= 3 ? "-translate-y-[58%]" : "translate-y-0"}`}
          style={{ zIndex: 1 }}
        >
          <p className="script px-[8%] pt-[7%] text-[clamp(1.3rem,3.6vw,2.2rem)] text-encre">{greeting}</p>
        </div>
        {/* Dos de l'enveloppe */}
        <div className="absolute inset-0 rounded-[3px] bg-[#efe6d8] shadow-[0_30px_60px_-25px_rgb(59_11_19/0.45)]" style={{ zIndex: 0 }} />
        {/* Poche avant */}
        <div
          className="absolute inset-0 rounded-[3px] bg-[#f6efe3]"
          style={{ zIndex: 2, clipPath: "polygon(0 34%, 50% 70%, 100% 34%, 100% 100%, 0 100%)", boxShadow: "inset 0 -1px 0 rgb(0 0 0 / 0.04)" }}
        />
        <div className="absolute inset-0" style={{ zIndex: 2, clipPath: "polygon(0 34%, 50% 70%, 100% 34%, 100% 36%, 50% 72%, 0 36%)", background: "rgb(169 135 104 / 0.25)" }} />
        {/* Rabat */}
        <div
          className="absolute inset-x-0 top-0 h-[70%] origin-top transition-transform duration-700 ease-[var(--ease-ruban)] [backface-visibility:visible]"
          style={{
            zIndex: phase >= 2 ? 0 : 3,
            transform: phase >= 2 ? "rotateX(178deg)" : "rotateX(0deg)",
            clipPath: "polygon(0 0, 100% 0, 50% 100%)",
            background: "linear-gradient(180deg, #f3eadc, #eadfcd)",
          }}
        />
        {/* Cachet de cire */}
        <button
          type="button"
          onClick={open}
          disabled={phase > 0}
          className={`absolute left-1/2 top-[70%] z-10 grid aspect-square w-[16%] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-[radial-gradient(circle_at_35%_30%,#a3283a,#801624_55%,#5a0e19)] font-serif text-[clamp(1.2rem,3.4vw,2rem)] italic text-[#f1d7b0] shadow-[0_6px_14px_rgb(59_11_19/0.45),inset_0_2px_4px_rgb(255_255_255/0.18)] transition-[transform,opacity] duration-500 ${
            phase >= 1 ? "scale-125 opacity-0" : "scale-100 opacity-100 hover:scale-105"
          }`}
          aria-label="Ouvrir l’enveloppe"
        >
          M
        </button>
      </div>

      {phase === 0 && (
        <p className="mt-5 text-center text-sm text-current/70">
          <button type="button" onClick={open} className="link">
            Briser le cachet
          </button>
        </p>
      )}

      {/* Lettre dépliée */}
      {phase >= 4 && (
        <div
          ref={letterRef}
          tabIndex={-1}
          className={`on-light relative mx-auto origin-top rounded-[3px] bg-[#fffdf8] px-[8%] py-[9%] text-encre shadow-[0_40px_80px_-30px_rgb(59_11_19/0.45)] outline-none ${reduced ? "" : "animate-[deplie_900ms_var(--ease-expo)_both]"}`}
        >
          <p className="script text-[clamp(2rem,5vw,3.2rem)] leading-none">{greeting}</p>
          <div className="mt-6 space-y-4 font-serif text-[clamp(1.05rem,1.7vw,1.3rem)] leading-relaxed">
            {lines.map((l, i) => (
              <p key={i} className={reduced ? "" : "animate-[ligne_800ms_ease_both]"} style={{ animationDelay: `${300 + i * 380}ms` }}>
                {l}
              </p>
            ))}
          </div>
          <p className={`script mt-8 text-right text-[clamp(1.6rem,3.6vw,2.4rem)] ${reduced ? "" : "animate-[ligne_800ms_ease_both]"}`} style={{ animationDelay: `${400 + lines.length * 380}ms` }}>
            {content.signature}
          </p>

          {phase >= 5 && content.souvenirs.length > 0 && (
            <ul className="mt-10 grid grid-cols-3 gap-3 md:gap-5" aria-label="Souvenirs">
              {content.souvenirs.map((s, i) => (
                <li
                  key={s.src}
                  className={`bg-white p-1.5 pb-6 shadow-md md:p-2 md:pb-8 ${reduced ? "" : "animate-[souvenir_900ms_var(--ease-expo)_both]"}`}
                  style={{ rotate: `${[-4, 2, -1.5][i % 3]}deg`, animationDelay: `${i * 220}ms` }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={s.src} alt="" className="aspect-square w-full object-cover" loading="lazy" />
                  <p className="script mt-1.5 text-center text-[clamp(0.8rem,1.6vw,1.1rem)] leading-tight">{s.legende}</p>
                </li>
              ))}
            </ul>
          )}

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-brun/10 pt-5 font-sans text-sm text-taupe">
            <span>Démonstration · contenu fictif</span>
            <button
              type="button"
              className="link"
              onClick={() => {
                setPhase(0);
              }}
            >
              Refermer la lettre
            </button>
          </div>
        </div>
      )}

      <style>{`
        @keyframes deplie { from { opacity: 0; transform: perspective(1200px) rotateX(-55deg) translateY(-40px); } to { opacity: 1; transform: none; } }
        @keyframes ligne { from { opacity: 0; transform: translateY(10px); filter: blur(4px); } to { opacity: 1; transform: none; filter: blur(0); } }
        @keyframes souvenir { from { opacity: 0; transform: translateY(30px) scale(.9); } to { opacity: 1; transform: none; } }
      `}</style>
    </div>
  );
}
