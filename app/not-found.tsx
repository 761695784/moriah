import Link from "next/link";

export default function NotFound() {
  return (
    <main id="contenu" className="grid min-h-[80svh] place-items-center bg-blanc px-6 pt-[var(--header-h)]">
      <div className="max-w-[34rem] text-center">
        <p className="script text-5xl text-taupe">Oups…</p>
        <h1 className="t-2 mt-4">Cette page s’est perdue en chemin.</h1>
        <p className="mt-4">Le cadeau que vous cherchez est peut-être ailleurs.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/" className="btn btn-primary">
            Retour à l’accueil
          </Link>
          <Link href="/creer-mon-cadeau" className="btn btn-ghost">
            Créer mon cadeau
          </Link>
        </div>
      </div>
    </main>
  );
}
