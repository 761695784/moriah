"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/animations/gsap";
import { FRAME, front, gifts, lid, boxMouth } from "@/data/scene";
import { recipientFallback, setRecipient, useRecipient } from "@/lib/recipient";

const pct = (v: number, of: number) => `${(v / of) * 100}%`;
const rectStyle = (r: { x: number; y: number; w: number; h: number }) => ({
  left: pct(r.x, FRAME.w),
  top: pct(r.y, FRAME.h),
  width: pct(r.w, FRAME.w),
  height: pct(r.h, FRAME.h),
});

/**
 * Scène signature de l'accueil : « L'ouverture ».
 * 1. Le coffret noué (MG01) porte une étiquette : le visiteur y écrit pour qui est le cadeau.
 * 2. Au défilement, le ruban se dénoue, le couvercle se lève et s'écarte,
 *    les attentions montent du coffret et se rangent en arc (composition MG20).
 * 3. La carte porte le prénom écrit sur l'étiquette ; chaque objet mène à son univers.
 * Sans JavaScript ou en mouvement réduit : l'image d'ouverture et ses textes, sans épinglage.
 */
export function OpeningScene() {
  const root = useRef<HTMLElement>(null);
  const name = useRecipient();
  const [revealed, setRevealed] = useState(false);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(
        {
          motion: "(prefers-reduced-motion: no-preference)",
          mobile: "(max-width: 767px)",
        },
        (ctx) => {
          if (!ctx.conditions?.motion) return;
          const el = root.current!;
          const q = gsap.utils.selector(el);
          const stage = q(".js-stage")[0] as HTMLElement;
          const k = () => stage.getBoundingClientRect().width / FRAME.w / (Number(gsap.getProperty(q(".js-camera")[0], "scale")) || 1);

          const tl = gsap.timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: el,
              start: "top top",
              end: ctx.conditions.mobile ? "+=150%" : "+=210%",
              pin: true,
              scrub: 0.6,
              invalidateOnRefresh: true,
              onUpdate: (self) => setRevealed(self.progress > 0.9),
            },
          });

          // Caméra : légère avancée, puis recul pour la composition finale
          if (ctx.conditions.mobile) {
            // Mobile : on part serré sur le coffret, on recule pour la composition
            tl.fromTo(q(".js-camera"), { scale: 1.3 }, { scale: 1, duration: 6, ease: "power2.inOut" }, 2.2);
          } else {
            tl.fromTo(q(".js-camera"), { scale: 1 }, { scale: 1.035, duration: 4, ease: "sine.inOut" }, 0).to(q(".js-camera"), { scale: 1, duration: 4, ease: "sine.inOut" }, 4);
          }

          // Travelling : le coffret, décalé à droite pour laisser place au titre, revient au centre
          if (!ctx.conditions.mobile) tl.fromTo(el.querySelector(".js-pan"), { "--pan": "15vw" }, { "--pan": "0vw", duration: 3.2, ease: "power2.inOut" }, 2.6);

          // Textes d'ouverture et étiquette
          tl.to(q(".js-intro"), { autoAlpha: 0, y: -40, duration: 1.4, ease: "power2.in" }, 0.5);
          tl.to(q(".js-tag"), { autoAlpha: 0, y: 30, rotate: 8, duration: 1.1, ease: "power2.in" }, 1.1);

          // Le ruban se dénoue (fondu vers le coffret dénoué, même cadrage)
          tl.to(q(".js-tied"), { autoAlpha: 0, duration: 1.2, ease: "power1.inOut" }, 1.8);

          // Le couvercle se lève puis s'écarte en haut à droite
          tl.to(q(".js-lid"), { y: () => (lid.lifted.y - lid.closed.y) * k(), duration: 1.8, ease: "power2.inOut" }, 3.4);
          tl.to(
            q(".js-lid"),
            {
              x: () => (lid.final.x - lid.closed.x) * k(),
              y: () => (lid.final.y - lid.closed.y) * k(),
              scale: lid.final.w / lid.closed.w,
              duration: 1.6,
              ease: "power2.inOut",
            },
            5.2,
          );

          tl.fromTo(q(".js-line-1"), { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 1, ease: "power2.out" }, 3.6).to(q(".js-line-1"), { autoAlpha: 0, y: -20, duration: 0.8 }, 6.2);

          // Les attentions montent du coffret, l'une après l'autre
          gifts.forEach((g, i) => {
            const cx = g.x + g.w / 2;
            const cy = g.y + g.h / 2;
            const dx = boxMouth.x - cx;
            const dy = boxMouth.y - cy;
            const rimY = 400 - cy;
            tl.fromTo(
              q(`.js-gift-${g.id}`),
              { x: () => dx * k(), y: () => dy * k(), scale: 0.5, autoAlpha: 1 },
              {
                keyframes: [
                  { x: () => dx * 0.75 * k(), y: () => rimY * k(), scale: 0.72, duration: 0.7, ease: "power2.out" },
                  { x: 0, y: 0, scale: 1, duration: 1, ease: "power2.inOut" },
                ],
              },
              5.6 + i * 0.32,
            );
            tl.fromTo(q(`.js-shadow-${g.id}`), { autoAlpha: 0, scale: 0.6 }, { autoAlpha: 1, scale: 1, duration: 0.8 }, 6.8 + i * 0.32);
          });

          // Le prénom s'écrit sur la carte, les légendes apparaissent
          tl.fromTo(q(".js-card-name"), { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)", duration: 0.9, ease: "power1.inOut" }, 8.4);
          tl.fromTo(q(".js-final"), { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.9, ease: "power2.out" }, 8.6);
          tl.fromTo(q(".js-label"), { autoAlpha: 0, y: 8 }, { autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.08 }, 8.9);
          tl.to({}, { duration: 0.6 });

          return () => setRevealed(false);
        },
      );
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} aria-labelledby="titre-accueil" className="relative h-svh min-h-[600px] overflow-hidden bg-blanc">
      {/* Scène (cadre 16:9 du visuel d'origine) */}
      <div className="absolute bottom-[max(7svh,40px)] left-1/2 w-[140vw] -translate-x-1/2 md:bottom-0 md:w-[min(100vw,calc(100svh*1.65))]">
        <div className="js-pan [--pan:0px] [translate:var(--pan)_0] md:[--pan:15vw]">
        <div className="js-camera relative origin-[50%_80%] md:origin-[50%_70%]">
          <div className="js-stage relative aspect-[1672/941] w-full [mask-image:linear-gradient(to_bottom,transparent,#000_10%,#000_90%,transparent)] md:[mask-image:linear-gradient(to_right,transparent,#000_7%,#000_93%,transparent),linear-gradient(to_bottom,transparent,#000_8%,#000_94%,transparent)] md:[mask-composite:intersect]">
            {/* Coffret ouvert sans couvercle (fond fixe) */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/assets/scene/plateau.webp" alt="" className="absolute inset-0 size-full" />

            {/* Ombres portées des cadeaux */}
            {gifts.map((g) => (
              <span
                key={`s-${g.id}`}
                aria-hidden
                className={`js-shadow-${g.id} invisible absolute rounded-[50%] bg-[radial-gradient(closest-side,rgb(93_64_55/0.28),transparent)]`}
                style={{ left: pct(g.x + g.w * 0.12, FRAME.w), top: pct(g.y + g.h + 70, FRAME.h), width: pct(g.w * 0.76, FRAME.w), height: pct(26, FRAME.h) }}
              />
            ))}

            {/* Cadeaux (position finale ; GSAP les fait partir du fond du coffret) */}
            {gifts.map((g) => (
              <div key={g.id} className={`js-gift-${g.id} absolute`} style={rectStyle(g)}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={g.src} alt="" className="size-full" loading="lazy" decoding="async" />
                {g.id === "carte" && (
                  <span aria-hidden className="absolute inset-0 grid place-items-center">
                    <span className="js-card-name script block max-w-[80%] rotate-[13deg] truncate text-center text-[clamp(0.7rem,1.55vw,2rem)] leading-none text-encre">
                      {name ? `Pour ${name}` : recipientFallback}
                    </span>
                  </span>
                )}
              </div>
            ))}

            {/* Paroi avant du coffret : masque les cadeaux tant qu'ils sont dedans */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={front.src} alt="" className="pointer-events-none absolute" style={rectStyle(front)} />

            {/* Couvercle */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={lid.src} alt="" className="js-lid pointer-events-none absolute origin-top-left" style={rectStyle(lid.closed)} />

            {/* Coffret noué : image d'ouverture (rendu serveur, élément LCP) */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/assets/scene/coffret-noue.webp"
              srcSet="/assets/scene/coffret-noue-m.webp 900w, /assets/scene/coffret-noue.webp 1672w"
              sizes="(max-width: 767px) 140vw, min(100vw, 165svh)"
              alt="Un coffret ivoire noué d’un ruban de satin bordeaux"
              fetchPriority="high"
              className="js-tied absolute inset-0 size-full"
            />

            {/* Liens sur les objets, actifs une fois la composition révélée */}
            {gifts.map((g) => (
              <Link
                key={`l-${g.id}`}
                href={g.href}
                tabIndex={revealed ? 0 : -1}
                aria-hidden={!revealed}
                className={`group absolute rounded-xl ${revealed ? "" : "pointer-events-none"}`}
                style={rectStyle(g)}
              >
                <span className="sr-only">{g.label}</span>
                <span className="js-label invisible absolute left-1/2 top-full mt-2 hidden -translate-x-1/2 whitespace-nowrap text-[0.8rem] text-brun md:block">
                  <span className="border-b border-transparent pb-0.5 transition-colors group-hover:border-bordeaux group-hover:text-bordeaux">{g.label}</span>
                </span>
              </Link>
            ))}

            {/* Étiquette : pour qui est ce cadeau ? */}
            <div className="js-tag absolute left-[67.5%] top-[47%] hidden w-[clamp(150px,15vw,240px)] origin-left md:block">
              <svg aria-hidden className="absolute -left-[38%] -top-[48%] h-[70%] w-[46%] overflow-visible text-bordeaux/60" viewBox="0 0 100 100" preserveAspectRatio="none">
                <path d="M0 0 C 40 10, 70 50, 100 100" fill="none" stroke="currentColor" strokeWidth="1.2" vectorEffect="non-scaling-stroke" />
              </svg>
              <div className="tag -rotate-6 py-2.5 pl-8 pr-3 md:py-3.5 md:pl-10 md:pr-4">
                <span className="tag-hole" />
                <label htmlFor="destinataire" className="block text-[0.7rem] leading-tight text-taupe md:text-xs">
                  Ce cadeau est pour
                </label>
                <input
                  id="destinataire"
                  name="destinataire"
                  autoComplete="off"
                  maxLength={24}
                  value={name}
                  onChange={(e) => setRecipient(e.target.value)}
                  placeholder="son prénom"
                  className="script mt-0.5 w-full bg-transparent text-[1.45rem] leading-[1.2] text-encre outline-none placeholder:text-taupe/60 md:text-[1.9rem]"
                />
              </div>
            </div>
          </div>
        </div>
        </div>
      </div>

      {/* Textes */}
      <div className="shell pointer-events-none relative flex h-full flex-col pt-[calc(var(--header-h)+3svh)] md:pt-[calc(var(--header-h)+7svh)]">
        <div className="js-intro pointer-events-auto max-w-[40rem]">
          <h1 id="titre-accueil" className="t-hero">
            Chaque attention raconte une histoire.
          </h1>
          <p className="lead mt-4 max-w-[31rem] md:mt-6">
            Coffrets, objets gravés au prénom, parfums, bijoux et cadeaux numériques : Moriah Gift compose, à Dakar, des cadeaux pensés pour une seule personne.
          </p>
          <div className="mt-5 flex flex-wrap gap-3 md:mt-8">
            <Link href="/creer-mon-cadeau" className="btn btn-primary">
              Créer mon cadeau
            </Link>
            <Link href="/nos-realisations" className="btn btn-ghost">
              Voir nos réalisations
            </Link>
          </div>
          <div className="js-tag mt-7 w-[min(78vw,300px)] md:hidden">
            <div className="tag rotate-[-3deg] py-2.5 pl-9 pr-4">
              <span className="tag-hole" />
              <label htmlFor="destinataire-m" className="block text-xs leading-tight text-taupe">
                Ce cadeau est pour
              </label>
              <input
                id="destinataire-m"
                autoComplete="off"
                maxLength={24}
                value={name}
                onChange={(e) => setRecipient(e.target.value)}
                placeholder="son prénom"
                className="script mt-0.5 w-full bg-transparent text-[1.7rem] leading-[1.2] text-encre outline-none placeholder:text-taupe/60"
              />
            </div>
          </div>
        </div>

        <p className="js-line-1 invisible absolute top-[calc(var(--header-h)+3svh)] max-w-[22rem] font-serif text-[clamp(1.6rem,3vw,2.6rem)] leading-tight text-bordeaux md:top-[calc(var(--header-h)+7svh)]">
          Ce qu’on trouve dedans dépend de la personne.
        </p>

        <div className="js-final pointer-events-auto invisible absolute top-[calc(var(--header-h)+3svh)] max-w-[26rem] md:bottom-[12svh] md:right-[var(--gutter)] md:top-auto md:max-w-[19rem]">
          <p className="font-serif text-[clamp(1.4rem,2.2vw,2rem)] leading-tight text-bordeaux">Un objet gravé, un parfum, un bijou, un mot.</p>
          <p className="mt-2 text-sm">Touchez un objet pour découvrir son univers, ou composez le vôtre.</p>
        </div>
      </div>
    </section>
  );
}
