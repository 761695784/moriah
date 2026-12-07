"use client";

import { useState } from "react";
import Link from "next/link";
import { LetterExperience } from "@/components/digital/LetterExperience";
import { setRecipient, useRecipient } from "@/lib/recipient";

const souvenirsDemo = [
  { src: "/assets/vie/reception-s.webp", legende: "Le jour où…" },
  { src: "/assets/objets/album-s.webp", legende: "Nos pages" },
  { src: "/assets/objets/ruban-s.webp", legende: "Et la suite" },
];

const field = "mt-1.5 block w-full rounded-[3px] border border-blanc/20 bg-blanc/5 px-3.5 py-3 text-blanc outline-none placeholder:text-blanc/40 focus:border-champagne";

/** Démonstration : le visiteur écrit sa lettre et la voit s'ouvrir comme la recevrait la personne. */
export function LetterDemo() {
  const prenom = useRecipient();
  const [message, setMessage] = useState(
    "Je voulais t’offrir quelque chose qui ne s’abîme pas.\nAlors voici quelques mots, et trois souvenirs que je garde précieusement.\nJoyeux anniversaire.",
  );
  const [signature, setSignature] = useState("Avec toute mon affection");
  const [souvenirs, setSouvenirs] = useState(true);
  const [replay, setReplay] = useState(0);

  return (
    <div className="grid gap-12 lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)] lg:gap-16">
      <form
        className="on-dark space-y-6 lg:sticky lg:top-[calc(var(--header-h)+2rem)] lg:self-start"
        onSubmit={(e) => {
          e.preventDefault();
          setReplay((r) => r + 1);
        }}
      >
        <p className="text-sm text-champagne">Démonstration · contenu fictif, rien n’est enregistré</p>
        <div>
          <label htmlFor="l-prenom" className="text-sm text-blanc/80">
            Pour
          </label>
          <input id="l-prenom" value={prenom} maxLength={24} onChange={(e) => setRecipient(e.target.value)} placeholder="Son prénom" className={field} />
        </div>
        <div>
          <label htmlFor="l-message" className="text-sm text-blanc/80">
            Votre lettre
          </label>
          <textarea id="l-message" rows={7} maxLength={900} value={message} onChange={(e) => setMessage(e.target.value)} className={field} />
          <p className="mt-1 text-xs text-blanc/50">Un retour à la ligne = un paragraphe qui apparaît à son tour.</p>
        </div>
        <div>
          <label htmlFor="l-signature" className="text-sm text-blanc/80">
            Signature
          </label>
          <input id="l-signature" value={signature} maxLength={60} onChange={(e) => setSignature(e.target.value)} className={field} />
        </div>
        <label className="flex items-center gap-3 text-sm text-blanc/80">
          <input type="checkbox" checked={souvenirs} onChange={(e) => setSouvenirs(e.target.checked)} className="size-4 accent-[#d4af7c]" />
          Ajouter des souvenirs (photos d’exemple)
        </label>
        <div className="flex flex-wrap gap-3">
          <button type="submit" className="btn btn-primary">
            Refermer et rejouer
          </button>
          <Link href="/creer-mon-cadeau?univers=numerique" className="btn btn-ghost">
            J’en veux une
          </Link>
        </div>
      </form>

      <div className="rounded-[4px] bg-[radial-gradient(ellipse_at_50%_30%,#5a1420,#3b0b13_70%)] px-4 py-12 text-blanc md:px-10 md:py-16">
        <LetterExperience replayKey={replay} content={{ prenom, message, signature, souvenirs: souvenirs ? souvenirsDemo : [] }} />
      </div>
    </div>
  );
}
