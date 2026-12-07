import { HeroEcrin } from "@/components/home/HeroEcrin";
import { VuDeLInterieur } from "@/components/home/VuDeLInterieur";
import { Atelier } from "@/components/home/atelier/Atelier";
import { LettreApercu } from "@/components/home/LettreApercu";
import { RealisationsFilmees } from "@/components/home/RealisationsFilmees";
import { IdeesCadeaux } from "@/components/home/IdeesCadeaux";
import { Process } from "@/components/home/Process";
import { Finale } from "@/components/home/Finale";

/*
 * Accueil — storyboard v5 (alternance nuit / blanc, chaque section a son propre rythme)
 * 1 L'écrin (bordeaux nuit du pied de page) : on plonge dans la boîte
 * 2 Vu de l'intérieur (nuit) : depuis le fond du coffret, le couvercle se lève et un visage sourit
 *   (plan Flow généré, personne fictive) ; la lumière devient le blanc de l'atelier
 * 3 L'atelier (blanc) : gravure en direct du prénom sur un objet 3D
 * 4 Une lettre à ouvrir (nuit) : cachet, rabat, pli, prénom écrit à la plume
 * 5 Filmées en vrai (blanc) : les vraies commandes, vidéos réelles
 * 6 À chacun son cadeau (bordeaux) : idées par destinataire et occasion
 * 7 De l'idée au ruban (blanc)  8 Final : le ruban se renoue (bordeaux)
 */
export default function Home() {
  return (
    <main id="contenu">
      <HeroEcrin />
      <VuDeLInterieur />
      <Atelier />
      <LettreApercu />
      <RealisationsFilmees />
      <IdeesCadeaux />
      <Process />
      <Finale />
    </main>
  );
}
