"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { occasions } from "@/data/occasions";
import { getIdee } from "@/data/idees";
import { whatsappLink, whatsappNumber } from "@/data/site";
import { setRecipient, useRecipient } from "@/lib/recipient";

/* ------------------------------------------------------------------ */
/* Options                                                             */
/* ------------------------------------------------------------------ */
const relations = ["Ma mère", "Mon père", "Ma sœur", "Mon frère", "Mon épouse", "Mon époux", "Ma ou mon partenaire", "Une amie", "Un ami", "Une collègue", "Un collègue", "Un enfant", "Une équipe", "Autre"];
const styles = ["Élégant", "Doux et romantique", "Sobre", "Joyeux et coloré", "Pratique", "Surprenant"];
const contenus = [
  { id: "objets", label: "Objets personnalisés", detail: "carnet, mug, gourde, stylo", gift: "carnet" },
  { id: "beaute", label: "Beauté et parfums", detail: "parfum, déodorant, soins", gift: "parfum" },
  { id: "bijoux", label: "Bijoux et accessoires", detail: "selon disponibilités", gift: "ecrin" },
  { id: "mode", label: "Mode et élégance", detail: "sac, chaussures", gift: "sac" },
  { id: "souvenir", label: "Souvenir et émotion", detail: "offre en préparation", gift: "enveloppe" },
  { id: "numerique", label: "Cadeau numérique", detail: "lettre, page, QR code · en préparation", gift: "carte" },
] as const;
const couleurs = [
  { id: "bordeaux", label: "Bordeaux", hex: "#801624" },
  { id: "ivoire", label: "Ivoire", hex: "#F8F5EF" },
  { id: "or", label: "Or champagne", hex: "#D4AF7C" },
  { id: "noir", label: "Noir", hex: "#1d1714" },
  { id: "rose", label: "Rose poudré", hex: "#e8c3c0" },
  { id: "bleu", label: "Bleu nuit", hex: "#1f2a44" },
];
const budgets = ["Moins de 15 000 FCFA", "15 000 à 30 000 FCFA", "30 000 à 60 000 FCFA", "60 000 à 100 000 FCFA", "Plus de 100 000 FCFA", "Je ne sais pas encore"];
const ecritures: Record<string, string> = { script: "calligraphiée", serif: "classique", sans: "moderne" };
const motifs: Record<string, string> = { aucun: "", coeur: "un cœur", musique: "une note de musique" };

const giftImg: Record<string, string> = {
  carnet: "/assets/scene/carnet.webp",
  parfum: "/assets/scene/parfum.webp",
  ecrin: "/assets/scene/ecrin.webp",
  gourde: "/assets/scene/gourde.webp",
  mug: "/assets/scene/mug.webp",
  carte: "/assets/scene/carte.webp",
  sac: "/assets/scene/sac.webp",
  enveloppe: "/assets/scene/enveloppe.webp",
};

type Draft = {
  relation: string;
  occasion: string;
  date: string;
  style: string[];
  gouts: string;
  contenu: string[];
  produits: string;
  gravure: string;
  ecriture: string;
  motif: string;
  message: string;
  couleurs: string[];
  budget: string;
  budgetLibre: string;
  lieu: string;
  demandeur: string;
  instructions: string;
};

const empty: Draft = {
  relation: "",
  occasion: "",
  date: "",
  style: [],
  gouts: "",
  contenu: [],
  produits: "",
  gravure: "",
  ecriture: "script",
  motif: "aucun",
  message: "",
  couleurs: [],
  budget: "",
  budgetLibre: "",
  lieu: "",
  demandeur: "",
  instructions: "",
};

const STEPS = ["Pour qui", "L’occasion", "Ses goûts", "Le contenu", "La touche personnelle", "Budget et remise", "Récapitulatif"] as const;
const STORE = "moriah:creation";

/* ------------------------------------------------------------------ */
/* Petits composants de choix                                          */
/* ------------------------------------------------------------------ */
function Chip({ checked, onChange, children, type = "checkbox", name }: { checked: boolean; onChange: () => void; children: React.ReactNode; type?: "checkbox" | "radio"; name: string }) {
  return (
    <label className="cursor-pointer">
      <input type={type} name={name} checked={checked} onChange={onChange} className="peer sr-only" />
      <span className="inline-flex min-h-11 items-center rounded-full px-4 py-2 text-[0.95rem] shadow-[inset_0_0_0_1px_rgb(93_64_55/0.25)] transition-colors peer-checked:bg-bordeaux peer-checked:text-blanc peer-checked:shadow-none peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-bordeaux hover:shadow-[inset_0_0_0_1px_rgb(128_22_36/0.6)]">
        {children}
      </span>
    </label>
  );
}

const fieldCls =
  "mt-1.5 block w-full rounded-[3px] border border-brun/20 bg-white/60 px-3.5 py-3 text-encre outline-none transition-colors placeholder:text-taupe/70 focus:border-bordeaux focus:bg-white";

/* ------------------------------------------------------------------ */
/* Créateur                                                            */
/* ------------------------------------------------------------------ */
export function GiftCreator() {
  const params = useSearchParams();
  const prenom = useRecipient();
  const [step, setStep] = useState(0);
  const [d, setD] = useState<Draft>(empty);
  const [restored, setRestored] = useState(false);
  const [copied, setCopied] = useState(false);
  const [editedMessage, setEditedMessage] = useState<string | null>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const firstRender = useRef(true);

  // Brouillon de l'onglet + paramètres reçus (occasion, univers, écriture, motif, prénom)
  useEffect(() => {
    let base = empty;
    try {
      const saved = sessionStorage.getItem(STORE);
      if (saved) base = { ...empty, ...JSON.parse(saved) };
    } catch {
      /* rien */
    }
    const occ = params.get("occasion");
    const occasion = occasions.find((o) => o.slug === occ)?.nom;
    const univ = params.get("univers");
    const map: Record<string, string> = {
      "objets-personnalises": "objets",
      "beaute-et-parfums": "beaute",
      "bijoux-et-accessoires": "bijoux",
      "mode-et-elegance": "mode",
      "souvenirs-et-emotions": "souvenir",
      "coffrets-sur-mesure": "",
      numerique: "numerique",
    };
    const contenu = univ && map[univ] && !base.contenu.includes(map[univ]) ? [...base.contenu, map[univ]] : base.contenu;
    const p = params.get("prenom");
    if (p) setRecipient(p);
    // Idée de départ choisie dans le catalogue
    const idee = getIdee(params.get("idee") ?? "");
    const produits = idee && !base.produits.includes(idee.nom) ? [`Idée de départ : ${idee.nom}`, base.produits].filter(Boolean).join(" · ") : base.produits;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- restauration unique du brouillon au montage
    setD({
      ...base,
      occasion: occasion ?? base.occasion,
      contenu,
      produits,
      ecriture: params.get("ecriture") ?? base.ecriture,
      motif: params.get("motif") ?? base.motif,
    });
    setRestored(true);
  }, [params]);

  useEffect(() => {
    if (!restored) return;
    try {
      sessionStorage.setItem(STORE, JSON.stringify(d));
    } catch {
      /* rien */
    }
  }, [d, restored]);

  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    heading.current?.focus({ preventScroll: true });
    heading.current?.scrollIntoView({ block: "start", behavior: "smooth" });
  }, [step]);

  const set = <K extends keyof Draft>(k: K, v: Draft[K]) => setD((s) => ({ ...s, [k]: v }));
  const toggle = (k: "style" | "contenu" | "couleurs", v: string) => setD((s) => ({ ...s, [k]: s[k].includes(v) ? s[k].filter((x) => x !== v) : [...s[k], v] }));

  const nom = prenom.trim();
  const gravure = d.gravure || nom;

  const recap = useMemo(() => {
    const L: string[] = [];
    L.push("Bonjour Moriah Gift,");
    L.push("");
    L.push(`Je souhaite créer un cadeau${nom ? ` pour ${nom}` : ""}.`);
    L.push("");
    if (d.relation) L.push(`• Pour : ${d.relation}${nom ? ` (${nom})` : ""}`);
    if (d.occasion) L.push(`• Occasion : ${d.occasion}`);
    if (d.date) L.push(`• Date souhaitée : ${new Date(d.date + "T12:00").toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" })}`);
    if (d.style.length) L.push(`• Style : ${d.style.join(", ")}`);
    if (d.gouts) L.push(`• Ses goûts : ${d.gouts}`);
    if (d.contenu.length) L.push(`• Envies : ${d.contenu.map((c) => contenus.find((x) => x.id === c)?.label).join(", ")}`);
    if (d.produits) L.push(`• Produits envisagés : ${d.produits}`);
    if (gravure) L.push(`• Personnalisation : « ${gravure} »${d.ecriture ? `, écriture ${ecritures[d.ecriture] ?? d.ecriture}` : ""}${motifs[d.motif] ? `, avec ${motifs[d.motif]}` : ""}`);
    if (d.message) L.push(`• Message pour la carte : « ${d.message} »`);
    if (d.couleurs.length) L.push(`• Couleurs : ${d.couleurs.map((c) => couleurs.find((x) => x.id === c)?.label).join(", ")}`);
    if (d.budget || d.budgetLibre) L.push(`• Mon budget : ${[d.budget, d.budgetLibre].filter(Boolean).join(" · ")}`);
    if (d.lieu) L.push(`• Lieu de remise : ${d.lieu}`);
    if (d.instructions) L.push(`• Précisions : ${d.instructions}`);
    L.push("");
    L.push(d.demandeur ? `Merci ! ${d.demandeur}` : "Merci !");
    return L.join("\n");
  }, [d, nom, gravure]);

  const message = editedMessage ?? recap;
  const wa = whatsappLink(message);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const last = STEPS.length - 1;
  const go = (n: number) => {
    if (n === last) setEditedMessage(null);
    setStep(Math.max(0, Math.min(last, n)));
  };

  const chosenGifts = d.contenu.map((c) => contenus.find((x) => x.id === c)?.gift).filter((g): g is (typeof contenus)[number]["gift"] => !!g);

  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
      {/* Aperçu : le coffret se remplit au fil des choix */}
      <aside aria-label="Aperçu de votre composition" className="lg:sticky lg:top-[calc(var(--header-h)+1.5rem)] lg:self-start">
        <div className="relative overflow-hidden rounded-[4px] border border-bordeaux/15">
          <div className="relative aspect-[1672/941] w-full">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/assets/scene/plateau.webp" alt="" className="absolute inset-0 size-full" />
            {chosenGifts.map((g, i) => {
              const n = chosenGifts.length;
              const x = 49 + (i - (n - 1) / 2) * 11;
              const y = 30 - Math.cos(((i - (n - 1) / 2) / Math.max(n, 2)) * 2.4) * 6;
              return (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  key={g}
                  src={giftImg[g]}
                  alt=""
                  className="absolute w-[11%] -translate-x-1/2 -translate-y-1/2 animate-[monte_700ms_var(--ease-expo)_both] drop-shadow-[0_18px_14px_rgb(93_64_55/0.22)]"
                  style={{ left: `${x}%`, top: `${y}%` }}
                />
              );
            })}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/assets/scene/front.webp" alt="" className="absolute" style={{ left: "30.8%", top: "49.73%", width: "36.84%" }} />
            <div className="absolute left-[70%] top-[52%] w-[26%] min-w-[120px]">
              <div className="tag -rotate-6 py-2 pl-7 pr-3">
                <span className="tag-hole" />
                <span className="block text-[0.65rem] text-taupe">Pour</span>
                <span className="script block truncate text-[clamp(1.1rem,2.2vw,1.8rem)] leading-tight text-encre">{nom || "…"}</span>
              </div>
            </div>
          </div>
          <dl className="grid grid-cols-2 gap-x-6 gap-y-2 border-t border-brun/10 px-5 py-4 text-sm">
            <dt className="text-taupe">Occasion</dt>
            <dd className="text-encre">{d.occasion || "—"}</dd>
            <dt className="text-taupe">Envies</dt>
            <dd className="text-encre">{d.contenu.length ? d.contenu.map((c) => contenus.find((x) => x.id === c)?.label).join(", ") : "—"}</dd>
            <dt className="text-taupe">Budget</dt>
            <dd className="text-encre">{d.budget || d.budgetLibre || "—"}</dd>
          </dl>
        </div>
        <p className="note-inspiration mt-2">Aperçu symbolique : la composition réelle vous est proposée par Moriah Gift.</p>
      </aside>

      {/* Étapes */}
      <div>
        <nav aria-label="Étapes" className="mb-8">
          <ol className="flex flex-wrap gap-x-1 gap-y-2">
            {STEPS.map((s, i) => (
              <li key={s}>
                <button
                  type="button"
                  onClick={() => go(i)}
                  aria-current={i === step ? "step" : undefined}
                  className={`flex min-h-9 items-center gap-1.5 rounded-full px-3 text-xs transition-colors ${i === step ? "bg-bordeaux text-blanc" : i < step ? "text-bordeaux hover:bg-bordeaux/5" : "text-taupe hover:text-brun"}`}
                >
                  <span aria-hidden>{i + 1}</span>
                  <span className={i === step ? "" : "sr-only md:not-sr-only"}>{s}</span>
                </button>
              </li>
            ))}
          </ol>
        </nav>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            go(step + 1);
          }}
          key={step}
          className="animate-[etape_500ms_var(--ease-expo)_both]"
        >
          <p className="text-sm text-taupe">
            Étape {step + 1} sur {STEPS.length}
          </p>
          <h2 ref={heading} tabIndex={-1} className="t-2 mt-1 scroll-mt-28 outline-none">
            {
              [
                "Pour qui est ce cadeau ?",
                "Quelle est l’occasion ?",
                nom ? `Qu’est-ce qui ressemble à ${nom} ?` : "Qu’est-ce qui lui ressemble ?",
                "Qu’aimeriez-vous y mettre ?",
                "La touche personnelle",
                "Votre budget et la remise",
                "Votre demande, prête à envoyer",
              ][step]
            }
          </h2>

          <div className="mt-8 space-y-8">
            {step === 0 && (
              <>
                <div>
                  <label htmlFor="c-prenom" className="text-sm text-brun">
                    Son prénom
                  </label>
                  <input id="c-prenom" value={prenom} onChange={(e) => setRecipient(e.target.value)} maxLength={24} autoComplete="off" placeholder="Ex. le prénom de la personne" className={fieldCls} />
                </div>
                <fieldset>
                  <legend className="text-sm text-brun">C’est…</legend>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {relations.map((r) => (
                      <Chip key={r} type="radio" name="relation" checked={d.relation === r} onChange={() => set("relation", r)}>
                        {r}
                      </Chip>
                    ))}
                  </div>
                </fieldset>
              </>
            )}

            {step === 1 && (
              <>
                <fieldset>
                  <legend className="sr-only">Occasion</legend>
                  <div className="flex flex-wrap gap-2">
                    {occasions.map((o) => (
                      <Chip key={o.slug} type="radio" name="occasion" checked={d.occasion === o.nom} onChange={() => set("occasion", o.nom)}>
                        {o.nom}
                      </Chip>
                    ))}
                  </div>
                </fieldset>
                <div>
                  <label htmlFor="c-date" className="text-sm text-brun">
                    Date souhaitée <span className="text-taupe">(facultatif)</span>
                  </label>
                  <input id="c-date" type="date" value={d.date} onChange={(e) => set("date", e.target.value)} className={`${fieldCls} max-w-[16rem]`} />
                  <p className="mt-2 text-sm text-taupe">Les délais de préparation sont confirmés par Moriah Gift selon la composition.</p>
                </div>
              </>
            )}

            {step === 2 && (
              <>
                <fieldset>
                  <legend className="text-sm text-brun">Le style qui lui va</legend>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {styles.map((s) => (
                      <Chip key={s} name="style" checked={d.style.includes(s)} onChange={() => toggle("style", s)}>
                        {s}
                      </Chip>
                    ))}
                  </div>
                </fieldset>
                <div>
                  <label htmlFor="c-gouts" className="text-sm text-brun">
                    Ses passions, ses habitudes, ce qui la ou le fait sourire
                  </label>
                  <textarea id="c-gouts" rows={4} value={d.gouts} onChange={(e) => set("gouts", e.target.value)} placeholder="Ex. adore la musique, toujours un carnet à la main, porte de l’or plutôt que de l’argent…" className={fieldCls} />
                </div>
              </>
            )}

            {step === 3 && (
              <>
                <fieldset>
                  <legend className="text-sm text-brun">Plusieurs choix possibles</legend>
                  <div className="mt-3 grid gap-2 sm:grid-cols-2">
                    {contenus.map((c) => (
                      <label key={c.id} className="cursor-pointer">
                        <input type="checkbox" checked={d.contenu.includes(c.id)} onChange={() => toggle("contenu", c.id)} className="peer sr-only" />
                        <span className="flex min-h-16 items-center gap-3 rounded-[4px] px-4 py-3 shadow-[inset_0_0_0_1px_rgb(93_64_55/0.2)] transition-colors peer-checked:bg-bordeaux peer-checked:text-blanc peer-checked:shadow-none peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-bordeaux">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={giftImg[c.gift]} alt="" className="h-10 w-10 object-contain" />
                          <span>
                            <span className="block leading-tight">{c.label}</span>
                            <span className="block text-xs opacity-75">{c.detail}</span>
                          </span>
                        </span>
                      </label>
                    ))}
                  </div>
                </fieldset>
                <div>
                  <label htmlFor="c-produits" className="text-sm text-brun">
                    Des produits précis en tête ? <span className="text-taupe">(facultatif)</span>
                  </label>
                  <input id="c-produits" value={d.produits} onChange={(e) => set("produits", e.target.value)} placeholder="Ex. un parfum fleuri, une gourde noire, un sac à main" className={fieldCls} />
                </div>
              </>
            )}

            {step === 4 && (
              <>
                <div>
                  <label htmlFor="c-gravure" className="text-sm text-brun">
                    Texte à graver ou imprimer
                  </label>
                  <input id="c-gravure" value={d.gravure} onChange={(e) => set("gravure", e.target.value)} maxLength={40} placeholder={nom || "Un prénom, un surnom, une date"} className={fieldCls} />
                  <div className="mt-3 flex flex-wrap gap-2">
                    {Object.entries(ecritures).map(([k, v]) => (
                      <Chip key={k} type="radio" name="ecriture" checked={d.ecriture === k} onChange={() => set("ecriture", k)}>
                        Écriture {v}
                      </Chip>
                    ))}
                  </div>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {Object.entries({ aucun: "Sans motif", coeur: "Un cœur", musique: "Une note de musique" }).map(([k, v]) => (
                      <Chip key={k} type="radio" name="motif" checked={d.motif === k} onChange={() => set("motif", k)}>
                        {v}
                      </Chip>
                    ))}
                  </div>
                  {gravure && (
                    <p className="mt-4 rounded-[3px] bg-encre px-5 py-4 text-center text-[#d8d2c8]" aria-label="Aperçu indicatif de la gravure">
                      <span className={d.ecriture === "script" ? "script text-3xl" : d.ecriture === "serif" ? "font-serif text-xl uppercase tracking-[0.1em]" : "text-lg font-medium uppercase tracking-[0.2em]"}>
                        {gravure}
                        {d.motif === "coeur" ? " ♥" : d.motif === "musique" ? " ♪" : ""}
                      </span>
                    </p>
                  )}
                </div>
                <div>
                  <label htmlFor="c-message" className="text-sm text-brun">
                    Message pour la carte <span className="text-taupe">(facultatif)</span>
                  </label>
                  <textarea id="c-message" rows={3} value={d.message} onChange={(e) => set("message", e.target.value)} maxLength={400} placeholder="Ce que vous aimeriez qu’elle ou il lise en ouvrant le coffret" className={fieldCls} />
                </div>
                <fieldset>
                  <legend className="text-sm text-brun">Couleurs souhaitées</legend>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {couleurs.map((c) => (
                      <Chip key={c.id} name="couleurs" checked={d.couleurs.includes(c.id)} onChange={() => toggle("couleurs", c.id)}>
                        <span aria-hidden className="mr-2 inline-block size-3.5 rounded-full ring-1 ring-black/10" style={{ background: c.hex }} />
                        {c.label}
                      </Chip>
                    ))}
                  </div>
                </fieldset>
              </>
            )}

            {step === 5 && (
              <>
                <fieldset>
                  <legend className="text-sm text-brun">Le budget que vous souhaitez consacrer</legend>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {budgets.map((b) => (
                      <Chip key={b} type="radio" name="budget" checked={d.budget === b} onChange={() => set("budget", b)}>
                        {b}
                      </Chip>
                    ))}
                  </div>
                  <p className="mt-3 text-sm text-taupe">C’est votre budget, pas un prix : Moriah Gift vous répond avec une proposition adaptée.</p>
                </fieldset>
                <div>
                  <label htmlFor="c-budget" className="text-sm text-brun">
                    Ou un montant précis <span className="text-taupe">(facultatif)</span>
                  </label>
                  <input id="c-budget" inputMode="numeric" value={d.budgetLibre} onChange={(e) => set("budgetLibre", e.target.value)} placeholder="Ex. 25 000 FCFA" className={`${fieldCls} max-w-[16rem]`} />
                </div>
                <div>
                  <label htmlFor="c-lieu" className="text-sm text-brun">
                    Où le cadeau doit-il être remis ? <span className="text-taupe">(ville ou quartier)</span>
                  </label>
                  <input id="c-lieu" value={d.lieu} onChange={(e) => set("lieu", e.target.value)} placeholder="Ex. Dakar, Mermoz" className={fieldCls} />
                  <p className="mt-2 text-sm text-taupe">Zones, frais et modalités de remise sont confirmés par Moriah Gift.</p>
                </div>
              </>
            )}

            {step === 6 && (
              <>
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="c-demandeur" className="text-sm text-brun">
                      Votre prénom
                    </label>
                    <input id="c-demandeur" value={d.demandeur} onChange={(e) => { set("demandeur", e.target.value); setEditedMessage(null); }} autoComplete="given-name" className={fieldCls} />
                  </div>
                  <div>
                    <label htmlFor="c-instructions" className="text-sm text-brun">
                      Autre précision
                    </label>
                    <input id="c-instructions" value={d.instructions} onChange={(e) => { set("instructions", e.target.value); setEditedMessage(null); }} placeholder="Ex. surprise, ne pas appeler la personne" className={fieldCls} />
                  </div>
                </div>
                <div>
                  <div className="flex items-baseline justify-between gap-4">
                    <label htmlFor="c-recap" className="text-sm text-brun">
                      Message qui sera envoyé (modifiable)
                    </label>
                    {editedMessage !== null && (
                      <button type="button" className="link text-sm" onClick={() => setEditedMessage(null)}>
                        Rétablir
                      </button>
                    )}
                  </div>
                  <textarea id="c-recap" rows={14} value={message} onChange={(e) => setEditedMessage(e.target.value)} className={`${fieldCls} font-sans text-[0.95rem] leading-relaxed`} />
                  <p className="mt-2 text-sm text-taupe">Vos photos ou inspirations peuvent être envoyées directement dans la conversation WhatsApp.</p>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  {wa ? (
                    <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                      Envoyer sur WhatsApp
                    </a>
                  ) : null}
                  <button type="button" onClick={copy} className={`btn ${wa ? "btn-ghost" : "btn-primary"}`}>
                    {copied ? "Récapitulatif copié" : "Copier le récapitulatif"}
                  </button>
                  <span role="status" aria-live="polite" className="sr-only">
                    {copied ? "Récapitulatif copié dans le presse-papiers" : ""}
                  </span>
                </div>
                {!whatsappNumber && (
                  <p className="rounded-[3px] bg-bordeaux/5 px-4 py-3 text-sm">
                    Le numéro WhatsApp officiel de Moriah Gift sera ajouté avant la mise en ligne. En attendant, copiez votre récapitulatif : il est prêt à être collé dans un message.
                  </p>
                )}
              </>
            )}
          </div>

          {step < last && (
            <div className="mt-10 flex items-center justify-between gap-4 border-t border-brun/10 pt-6">
              {step > 0 ? (
                <button type="button" onClick={() => go(step - 1)} className="link">
                  Étape précédente
                </button>
              ) : (
                <Link href="/occasions" className="link text-sm">
                  Besoin d’idées ?
                </Link>
              )}
              <button type="submit" className="btn btn-primary">
                {step === last - 1 ? "Voir mon récapitulatif" : "Continuer"}
              </button>
            </div>
          )}
          {step === last && (
            <div className="mt-10 border-t border-brun/10 pt-6">
              <button type="button" onClick={() => go(0)} className="link">
                Modifier ma demande
              </button>
            </div>
          )}
        </form>
      </div>

      <style>{`
        @keyframes monte { from { opacity: 0; transform: translate(-50%, 40%) scale(.6); } to { opacity: 1; transform: translate(-50%, -50%) scale(1); } }
        @keyframes etape { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: none; } }
      `}</style>
    </div>
  );
}
