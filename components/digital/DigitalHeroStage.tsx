"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/animations/gsap";
import { realisationNumerique } from "@/data/realisations";
import { useMariageDabaVisible } from "@/hooks/useMariageDabaVisible";
import { useRecipient } from "@/lib/recipient";

/**
 * Mise en scène interactive pour le Hero de /cadeaux-numeriques :
 * - Avant le 14 déc. 2026 à 19h (heure de Dakar) : aperçu interactif d'un site d'invitation de mariage
 *   (avec bouton RSVP cliquable) + lettre scellée à la cire + badges QR Code / WhatsApp.
 * - Dès le 14 déc. 2026 à 19h (heure de Dakar) : bascule automatiquement sur la vraie réalisation
 *   en ligne de Daba Diarra & Daniel Dione (co-créée avec Majeli Connect).
 */
export function DigitalHeroStage() {
  const root = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<"mariage" | "lettre">("mariage");
  const [rsvpOk, setRsvpOk] = useState(false);
  const showDaba = useMariageDabaVisible();
  const recipient = useRecipient().trim();

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const q = gsap.utils.selector(root.current!);
        gsap.to(q(".js-dig-float-1"), { y: -7, duration: 3.6, repeat: -1, yoyo: true, ease: "sine.inOut" });
        gsap.to(q(".js-dig-float-2"), { y: 8, duration: 4.2, repeat: -1, yoyo: true, ease: "sine.inOut" });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <div ref={root} className="relative mx-auto flex w-full max-w-[440px] flex-col items-center py-2">
      {/* Halo lumineux champagne */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 h-[85%] w-[85%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(243,217,177,0.28),rgba(212,175,124,0.08)_55%,transparent_75%)] blur-2xl"
      />

      {/* Sélecteur interactif de l'aperçu téléphone */}
      <div className="relative z-20 mb-4 inline-flex items-center gap-1 rounded-full border border-[#f3d9b1]/30 bg-bordeaux-nuit/85 p-1 backdrop-blur-md">
        <button
          type="button"
          onClick={() => setMode("mariage")}
          className={`rounded-full px-3.5 py-1.5 text-[0.72rem] font-medium transition-colors ${
            mode === "mariage" ? "bg-[#f3d9b1] text-[#3b0b13]" : "text-white/80 hover:text-white"
          }`}
        >
          {showDaba ? "Daba & Daniel · Réel" : "Site de mariage"}
        </button>
        <button
          type="button"
          onClick={() => setMode("lettre")}
          className={`rounded-full px-3.5 py-1.5 text-[0.72rem] font-medium transition-colors ${
            mode === "lettre" ? "bg-[#f3d9b1] text-[#3b0b13]" : "text-white/80 hover:text-white"
          }`}
        >
          Lettre scellée
        </button>
      </div>

      {/* Smartphone réaliste */}
      <div className="relative z-10 w-[268px] rounded-[38px] border-[3px] border-[#f3d9b1]/45 bg-[#1b0509] p-2.5 shadow-[0_36px_90px_-20px_rgba(0,0,0,0.92)] sm:w-[290px]">
        {/* Encoche haute */}
        <div aria-hidden className="mx-auto mb-2 h-4 w-24 rounded-full bg-black/80" />

        {/* Écran interne */}
        <div className="on-light relative min-h-[405px] overflow-hidden rounded-[28px] bg-[#F8F5EF] text-encre">
          {mode === "mariage" ? (
            showDaba ? (
              <div className="on-dark relative flex min-h-[405px] flex-col justify-end bg-bordeaux-nuit text-white">
                {/* Vraie capture mobile du site mariage-daba.netlify.app */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`${realisationNumerique.mobileCapture.src}-s.webp`}
                  srcSet={`${realisationNumerique.mobileCapture.src}-s.webp 420w, ${realisationNumerique.mobileCapture.src}.webp 780w`}
                  sizes="300px"
                  alt={realisationNumerique.mobileCapture.alt}
                  className="absolute inset-0 size-full object-cover object-top"
                />
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#1f0409] via-[#1f0409]/70 to-transparent"
                />
                <div className="relative z-10 p-3.5">
                  <a
                    href={realisationNumerique.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-[#f3d9b1] py-2.5 text-[0.74rem] font-medium text-[#3b0b13] shadow-lg transition-colors hover:bg-white"
                  >
                    Visiter le vrai site ↗
                  </a>
                </div>
              </div>
            ) : (
              <div className="flex min-h-[405px] flex-col">
                {/* Bannière mariage velours (aperçu générique avant le 14 déc. 19h) */}
                <div className="on-dark relative overflow-hidden bg-[radial-gradient(95%_90%_at_50%_0%,#9b1d33_0%,#5c0e1c_65%,#3b0b13_100%)] px-4 pb-5 pt-5 text-center text-white">
                  <p className="text-[0.58rem] uppercase tracking-[0.24em] text-[#f3d9b1]">
                    Invitation de mariage
                  </p>
                  <p className="script mt-2 text-[2rem] leading-none text-white">
                    Aminata &amp; Ousmane
                  </p>
                  <div className="mt-2.5 inline-flex items-center gap-2 rounded-full border border-[#f3d9b1]/35 bg-white/8 px-3 py-0.5 text-[0.64rem] text-[#f3d9b1]">
                    <span>14 Juin 2026</span>
                    <span aria-hidden>·</span>
                    <span>Dakar</span>
                  </div>
                </div>

                {/* Contenu du site de mariage */}
                <div className="flex flex-1 flex-col justify-between p-4">
                  <div>
                    <p className="text-center font-serif text-xs italic text-brun">
                      « Deux histoires qui n’en forment plus qu’une. »
                    </p>

                    <div className="mt-3.5 grid grid-cols-2 gap-2">
                      <div className="rounded-[12px] border border-bordeaux/15 bg-white p-2.5 text-center">
                        <p className="text-[0.58rem] uppercase tracking-[0.14em] text-taupe">Cérémonie</p>
                        <p className="mt-0.5 font-serif text-sm font-medium text-bordeaux">15h30</p>
                        <p className="text-[0.62rem] text-brun/80">Point E · Dakar</p>
                      </div>
                      <div className="rounded-[12px] border border-bordeaux/15 bg-white p-2.5 text-center">
                        <p className="text-[0.58rem] uppercase tracking-[0.14em] text-taupe">Réception</p>
                        <p className="mt-0.5 font-serif text-sm font-medium text-bordeaux">19h30</p>
                        <p className="text-[0.62rem] text-brun/80">Corniche Ouest</p>
                      </div>
                    </div>

                    <div className="mt-2.5 flex items-center justify-between rounded-[12px] border border-bordeaux/12 bg-bordeaux/[0.04] px-3 py-2 text-[0.66rem] text-brun">
                      <span>Itinéraire &amp; galerie photos</span>
                      <span className="font-medium text-bordeaux">Inclus ✓</span>
                    </div>
                  </div>

                  {/* Bouton RSVP interactif */}
                  <button
                    type="button"
                    onClick={() => setRsvpOk((v) => !v)}
                    className={`mt-4 w-full rounded-full py-2.5 text-[0.72rem] font-medium transition-colors ${
                      rsvpOk
                        ? "bg-[#25D366] text-white"
                        : "bg-bordeaux text-white hover:bg-bordeaux-nuit"
                    }`}
                  >
                    {rsvpOk ? "Présence confirmée ✓" : "Confirmer ma présence (RSVP)"}
                  </button>
                </div>
              </div>
            )
          ) : (
            <div className="on-dark flex min-h-[405px] flex-col items-center justify-between bg-[radial-gradient(95%_85%_at_50%_15%,#580e1c_0%,#3b0b13_65%,#22050a_100%)] p-5 text-center text-white">
              <p className="text-[0.58rem] uppercase tracking-[0.22em] text-[#f3d9b1]/90">
                Lettre numérique scellée
              </p>

              {/* Enveloppe ivoire + sceau cire */}
              <div className="on-light relative my-3 w-full rounded-[14px] border border-[#f3d9b1]/35 bg-[#F8F5EF] px-4 py-7 text-encre shadow-[0_20px_40px_-14px_rgba(0,0,0,0.65)]">
                <div
                  aria-hidden
                  className="mx-auto mb-3 grid size-11 place-items-center rounded-full bg-[radial-gradient(circle_at_35%_30%,#a82035,#6d101e_70%,#470913)] font-serif text-lg italic text-[#f3d9b1] shadow-md"
                >
                  M
                </div>
                <p className="text-[0.62rem] uppercase tracking-[0.16em] text-taupe">À ouvrir avec émotion</p>
                <p className="script mt-1 text-[1.95rem] leading-none text-bordeaux">
                  {recipient ? `Pour ${recipient}` : "Pour Aïcha"}
                </p>
                <p className="mt-2 font-serif text-[0.72rem] italic text-brun/85">
                  « Certains mots méritent un écrin, même à distance… »
                </p>
              </div>

              <Link
                href="/cadeaux-numeriques/demo"
                className="inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-[#f3d9b1] py-2.5 text-[0.72rem] font-medium text-[#3b0b13] transition-colors hover:bg-white"
              >
                Briser le sceau en 3D →
              </Link>
            </div>
          )}
        </div>
      </div>

      {/* Badge flottant bas droite */}
      {showDaba ? (
        <a
          href={realisationNumerique.partenaire.url}
          target="_blank"
          rel="noopener noreferrer"
          className="js-dig-float-1 absolute -right-4 -bottom-4 z-20 hidden rounded-[16px] border border-[#f3d9b1]/40 bg-bordeaux-nuit/95 px-3.5 py-2.5 shadow-[0_20px_45px_-14px_rgba(0,0,0,0.85)] backdrop-blur-md transition-colors hover:border-[#f3d9b1] lg:block"
        >
          <p className="text-[0.6rem] uppercase tracking-[0.16em] text-[#f3d9b1]">Co-réalisé avec</p>
          <p className="text-xs font-medium text-white">Majeli Connect ↗</p>
        </a>
      ) : (
        <div className="js-dig-float-1 pointer-events-none absolute -right-4 -bottom-4 z-20 hidden rounded-[16px] border border-[#f3d9b1]/35 bg-bordeaux-nuit/95 p-3 shadow-[0_20px_45px_-14px_rgba(0,0,0,0.85)] backdrop-blur-md lg:block">
          <div className="flex items-center gap-2.5">
            <svg aria-hidden viewBox="0 0 36 36" className="size-10 rounded-[6px] bg-[#F8F5EF] p-1 text-bordeaux-nuit">
              <rect x="2" y="2" width="10" height="10" rx="1.5" fill="none" stroke="currentColor" strokeWidth="2.5" />
              <rect x="5" y="5" width="4" height="4" fill="currentColor" />
              <rect x="24" y="2" width="10" height="10" rx="1.5" fill="none" stroke="currentColor" strokeWidth="2.5" />
              <rect x="27" y="5" width="4" height="4" fill="currentColor" />
              <rect x="2" y="24" width="10" height="10" rx="1.5" fill="none" stroke="currentColor" strokeWidth="2.5" />
              <rect x="5" y="27" width="4" height="4" fill="currentColor" />
              <rect x="16" y="15" width="4" height="4" fill="#801624" />
              <rect x="22" y="16" width="4" height="4" fill="currentColor" />
              <rect x="16" y="22" width="4" height="4" fill="currentColor" />
              <rect x="24" y="24" width="5" height="5" fill="currentColor" />
              <rect x="30" y="29" width="4" height="4" fill="#801624" />
            </svg>
            <div>
              <p className="text-[0.62rem] uppercase tracking-[0.16em] text-[#f3d9b1]">QR Code inclus</p>
              <p className="text-[0.72rem] text-white/85">Sur faire-part ou coffret</p>
            </div>
          </div>
        </div>
      )}

      {/* Pilule flottante gauche */}
      <div className="js-dig-float-2 pointer-events-none absolute -left-8 bottom-24 z-20 hidden items-center gap-2 rounded-full border border-[#f3d9b1]/35 bg-bordeaux-nuit/95 px-3.5 py-2 shadow-[0_18px_40px_-14px_rgba(0,0,0,0.85)] backdrop-blur-md lg:inline-flex">
        <span className="size-2 rounded-full bg-[#25D366]" aria-hidden />
        <span className="text-[0.7rem] text-white/90">
          {showDaba ? "Vraie réalisation en ligne" : "Partage WhatsApp instantané"}
        </span>
      </div>
    </div>
  );
}
