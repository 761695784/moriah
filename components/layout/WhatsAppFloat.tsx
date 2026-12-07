"use client";

import { whatsappDisplay, whatsappLink } from "@/data/site";
import { useRecipient } from "@/lib/recipient";

/**
 * Bouton WhatsApp flottant persistant au défilement sur l'ensemble du site.
 * Pré-remplit automatiquement le message avec le prénom saisi par le visiteur, s'il existe.
 */
export function WhatsAppFloat() {
  const recipient = useRecipient().trim();
  const message = recipient
    ? `Bonjour Moriah Gift, j’aimerais imaginer un cadeau personnalisé pour ${recipient}.`
    : "Bonjour Moriah Gift, j’aimerais vous parler d’une idée de cadeau.";
  const href = whatsappLink(message);

  if (!href) return null;

  return (
    <div className="pointer-events-none fixed bottom-[max(1.15rem,env(safe-area-inset-bottom))] right-4 z-[35] flex items-center gap-2.5 sm:bottom-6 sm:right-6 print:hidden">
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Écrire à Moriah Gift sur WhatsApp (${whatsappDisplay})`}
        className="group pointer-events-auto relative inline-flex items-center gap-2.5 rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#25D366]"
      >
        {/* Étiquette élégante au survol sur ordinateur */}
        <span className="pointer-events-none hidden translate-x-2 rounded-full border border-[#f3d9b1]/35 bg-bordeaux-nuit/92 px-3.5 py-2 text-xs font-medium tracking-wide text-white opacity-0 shadow-[0_12px_28px_-10px_rgba(0,0,0,0.65)] backdrop-blur-md transition-[opacity,transform] duration-300 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100 sm:inline-flex sm:items-center sm:gap-2">
          <span className="size-1.5 rounded-full bg-[#25D366]" aria-hidden />
          <span>WhatsApp · {whatsappDisplay}</span>
        </span>

        {/* Bouton rond WhatsApp avec halo discret */}
        <span className="relative grid size-14 place-items-center rounded-full bg-[#25D366] text-white shadow-[0_14px_34px_-8px_rgba(18,140,126,0.65)] ring-2 ring-white/90 transition-transform duration-300 ease-out group-hover:scale-105 group-hover:bg-[#1ebe5d] group-active:scale-95">
          <span
            aria-hidden
            className="pointer-events-none absolute inset-0 rounded-full bg-[#25D366]/45 animate-ping motion-reduce:hidden"
            style={{ animationDuration: "2.8s" }}
          />
          <svg
            aria-hidden
            viewBox="0 0 32 32"
            className="relative size-7 fill-current"
          >
            <path d="M16.01 3.2c-7.07 0-12.8 5.73-12.8 12.8 0 2.26.59 4.46 1.71 6.4L3.1 29l6.78-1.78a12.75 12.75 0 0 0 6.13 1.56h.01c7.06 0 12.8-5.74 12.8-12.8 0-3.42-1.33-6.64-3.75-9.05A12.72 12.72 0 0 0 16.01 3.2Zm0 23.42h-.01a10.6 10.6 0 0 1-5.41-1.48l-.39-.23-4.02 1.05 1.07-3.92-.25-.4a10.58 10.58 0 0 1-1.63-5.64c0-5.86 4.77-10.63 10.64-10.63 2.84 0 5.51 1.11 7.51 3.12a10.55 10.55 0 0 1 3.11 7.52c0 5.86-4.77 10.61-10.62 10.61Zm5.83-7.96c-.32-.16-1.89-.93-2.18-1.04-.29-.11-.51-.16-.72.16-.21.32-.82 1.04-1.01 1.25-.19.21-.37.24-.69.08-.32-.16-1.35-.5-2.57-1.59-.95-.85-1.59-1.89-1.78-2.21-.19-.32-.02-.49.14-.65.14-.14.32-.37.48-.56.16-.19.21-.32.32-.53.11-.21.05-.4-.03-.56-.08-.16-.72-1.73-.99-2.37-.26-.62-.52-.54-.72-.55h-.61c-.21 0-.56.08-.85.4-.29.32-1.12 1.09-1.12 2.66 0 1.57 1.15 3.09 1.31 3.31.16.21 2.26 3.45 5.47 4.84.76.33 1.36.53 1.82.68.76.24 1.46.21 2.01.13.61-.09 1.89-.77 2.16-1.52.27-.75.27-1.39.19-1.52-.08-.13-.29-.21-.61-.37Z" />
          </svg>
        </span>
      </a>
    </div>
  );
}
