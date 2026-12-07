interface Props {
  items: string[];
  /** Durée d'un tour complet, en secondes. */
  duration?: number;
  reverse?: boolean;
  className?: string;
  ariaLabel?: string;
}

/**
 * Bandeau défilant en CSS pur (composant serveur, aucun JS).
 * La liste est dupliquée une fois pour boucler ; la copie est masquée aux lecteurs d'écran.
 * Arrêt au survol ; immobile en mouvement réduit (classe `.ticker` dans globals.css).
 */
export function Marquee({ items, duration = 40, reverse = false, className = "", ariaLabel }: Props) {
  const row = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center gap-[clamp(2rem,5vw,5rem)] pr-[clamp(2rem,5vw,5rem)]">
      {items.map((t) => (
        <li key={t} className="font-display whitespace-nowrap text-[clamp(1.6rem,4vw,3.4rem)] leading-none">
          {t}
        </li>
      ))}
    </ul>
  );
  return (
    <div className={`overflow-hidden ${className}`} role="region" aria-label={ariaLabel}>
      <div className="ticker flex w-max" style={{ animationDuration: `${duration}s`, animationDirection: reverse ? "reverse" : "normal" }}>
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
