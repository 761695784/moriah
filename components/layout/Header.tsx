"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { nav, navSecondaire } from "@/data/site";
import { BrandWatermark } from "@/components/ui/BrandWatermark";
import { lockScroll } from "@/lib/animations/lenis-store";

/**
 * En-tête fin : logo officiel, cinq rubriques, action principale toujours visible.
 * Se retire au défilement vers le bas, revient dès que l'on remonte.
 * Mobile : menu plein écran (fond bordeaux nuit, logo ivoire/or).
 */
export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const [hidden, setHidden] = useState(false);
  // Toutes les pages s’ouvrent sur un bandeau sombre (data-header-dark) : l’en-tête part en clair dès le SSR
  const [dark, setDark] = useState(true);
  const lastY = useRef(0);
  const menuBtn = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const [prevPath, setPrevPath] = useState(pathname);

  // Fermeture du menu au changement de route (ajustement d'état pendant le rendu)
  if (prevPath !== pathname) {
    setPrevPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setSolid(y > 24);
      // En-tête clair au-dessus des sections sombres (attribut data-header-dark)
      const probe = 36;
      setDark(
        [...document.querySelectorAll<HTMLElement>("[data-header-dark]")].some((el) => {
          const r = el.getBoundingClientRect();
          return r.top <= probe && r.bottom >= probe;
        }),
      );
      setHidden(y > 240 && y > lastY.current + 4);
      if (y < lastY.current - 4 || y < 240) setHidden(false);
      lastY.current = y;
    };
    onScroll();
    const t = window.setTimeout(onScroll, 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      clearTimeout(t);
      window.removeEventListener("scroll", onScroll);
    };
  }, [pathname]);

  useEffect(() => {
    lockScroll(open);
    if (open) panel.current?.querySelector<HTMLElement>("a")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && open) {
        setOpen(false);
        menuBtn.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  // Pages à fond sombre : en-tête toujours plein pour garder le logo lisible
  const onDark = (dark || pathname.startsWith("/cadeaux-numeriques/demo")) && !open;
  const isSolid = solid;

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(href + "/"));
  const allNav = [{ href: "/", label: "Accueil" }, ...nav];

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[transform,background-color,box-shadow] duration-500 ease-[var(--ease-expo)] ${
          hidden && !open ? "-translate-y-full" : "translate-y-0"
        } ${isSolid && !open ? (onDark ? "bg-bordeaux-nuit/55 backdrop-blur-md" : "bg-blanc/90 shadow-[0_1px_0_rgb(93_64_55/0.08)] backdrop-blur-md") : "bg-transparent"} ${onDark ? "on-dark" : ""}`}
      >
        <div className="shell flex h-[var(--header-h)] items-center justify-between gap-3 sm:gap-6">
          <Link href="/" className="relative z-10 shrink-0" aria-label="Moriah Gift, accueil">
            <Image src={onDark || open ? "/assets/brand/moriah-gift-ivoire-or.webp" : "/assets/brand/moriah-gift-original.webp"} alt="" width={641} height={327} priority className="h-9 w-auto sm:h-11 md:h-12" />
          </Link>

          <nav aria-label="Navigation principale" className="hidden lg:block">
            <ul className="flex items-center gap-5 text-[0.92rem] xl:gap-7 xl:text-[0.95rem]">
              {allNav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className={`relative whitespace-nowrap py-2 transition-colors ${onDark ? (isActive(item.href) ? "text-white" : "text-white/80 hover:text-white") : isActive(item.href) ? "text-bordeaux" : "text-brun hover:text-bordeaux"} after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-300 hover:after:scale-x-100 aria-[current=page]:after:scale-x-100`}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <Link href="/creer-mon-cadeau" className="btn btn-primary min-h-10 whitespace-nowrap px-4 text-[0.875rem] sm:min-h-11 sm:px-5 sm:text-[0.95rem]">
              Créer mon cadeau
            </Link>
            <button
              ref={menuBtn}
              type="button"
              className={`relative z-10 grid size-11 shrink-0 place-items-center rounded-full border transition-colors lg:hidden ${
                onDark || open
                  ? "border-white/30 bg-white/10 text-white hover:border-[#f3d9b1]/70 hover:bg-white/15"
                  : "border-bordeaux/25 bg-bordeaux/5 text-bordeaux hover:border-bordeaux/50 hover:bg-bordeaux/10"
              }`}
              aria-expanded={open}
              aria-controls="menu-mobile"
              aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
              onClick={() => setOpen((v) => !v)}
            >
              <span aria-hidden className="relative flex h-[15px] w-[20px] flex-col justify-between">
                <span
                  className={`block h-[2px] w-full rounded-full bg-current transition-transform duration-300 ease-out ${
                    open ? "translate-y-[6.5px] rotate-45" : ""
                  }`}
                />
                <span
                  className={`block h-[2px] w-full rounded-full bg-current transition-opacity duration-200 ${
                    open ? "opacity-0" : "opacity-100"
                  }`}
                />
                <span
                  className={`block h-[2px] w-full rounded-full bg-current transition-transform duration-300 ease-out ${
                    open ? "-translate-y-[6.5px] -rotate-45" : ""
                  }`}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      <div
        id="menu-mobile"
        ref={panel}
        className={`on-dark fixed inset-0 z-40 flex flex-col overflow-hidden bg-bordeaux-nuit text-blanc transition-[clip-path] duration-700 ease-[var(--ease-expo)] lg:hidden ${
          open ? "[clip-path:inset(0_0_0_0)]" : "pointer-events-none [clip-path:inset(0_0_100%_0)]"
        }`}
        aria-hidden={!open}
        inert={!open}
      >
        <BrandWatermark tone="dark" position="right" className="top-[68%]" />
        <div className="shell relative flex h-full flex-col overflow-y-auto pb-10 pt-[calc(var(--header-h)+1.75rem)]">
          <nav aria-label="Menu mobile">
            <ul className="space-y-1.5">
              {allNav.map((item, i) => {
                const active = isActive(item.href);
                return (
                  <li
                    key={item.href}
                    style={{ transitionDelay: open ? `${110 + i * 45}ms` : "0ms" }}
                    className={`transition-[opacity,transform] duration-500 ${
                      open ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
                    }`}
                  >
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      onClick={() => setOpen(false)}
                      className={`flex items-center justify-between gap-3 rounded-[14px] px-3 py-2 font-serif text-[1.95rem] leading-tight transition-colors ${
                        active
                          ? "border border-[#f3d9b1]/35 bg-white/[0.07] italic text-[#f3d9b1]"
                          : "text-blanc/80 hover:text-blanc"
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        {active && (
                          <span aria-hidden className="inline-block h-[2px] w-4 shrink-0 rounded-full bg-[#f3d9b1]" />
                        )}
                        <span>{item.label}</span>
                      </span>
                      {active && (
                        <span className="shrink-0 rounded-full bg-[#f3d9b1]/15 px-2.5 py-1 font-sans text-[0.62rem] font-medium not-italic uppercase tracking-[0.14em] text-[#f3d9b1]">
                          Ici
                        </span>
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
            <ul className="mt-7 grid grid-cols-2 gap-x-4 gap-y-2.5 border-t border-white/12 pt-6 text-sm">
              {navSecondaire.map((item) => {
                const active = isActive(item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      onClick={() => setOpen(false)}
                      className={`inline-flex items-center gap-2 py-1 transition-colors ${
                        active ? "font-medium text-[#f3d9b1]" : "text-blanc/72 hover:text-blanc"
                      }`}
                    >
                      {active && <span aria-hidden className="size-1.5 rounded-full bg-[#f3d9b1]" />}
                      <span>{item.label}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
          <p className="mt-auto pt-8 font-serif text-lg italic text-champagne">
            Chaque attention raconte une histoire.
          </p>
        </div>
      </div>
    </>
  );
}
