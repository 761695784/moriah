import type { ReactNode } from "react";

/** En-tête de page intérieure : titre à l'échelle, chapeau, éventuellement un visuel à droite. Fond blanc. */
export function PageHeader({ title, lead, children, aside }: { title: string; lead?: string; children?: ReactNode; aside?: ReactNode }) {
  return (
    <header className="bg-blanc pb-14 pt-[calc(var(--header-h)+3.5rem)] md:pb-20 md:pt-[calc(var(--header-h)+6rem)]">
      <div className={`shell grid gap-10 ${aside ? "lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-end" : ""}`}>
        <div className="max-w-[46rem]">
          <h1 className="t-1">{title}</h1>
          {lead && <p className="lead mt-6 max-w-[38rem]">{lead}</p>}
          {children}
        </div>
        {aside}
      </div>
    </header>
  );
}
