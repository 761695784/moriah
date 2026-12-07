import { HeroMaison } from "@/components/home/HeroMaison";
import { AtelierSection } from "@/components/home/AtelierSection";
import { UniversShowcase } from "@/components/home/UniversShowcase";
import { RealisationsShowcase } from "@/components/home/RealisationsShowcase";
import { LettreApercu } from "@/components/home/LettreApercu";
import { MomentTransition } from "@/components/home/MomentTransition";
import { IdeesEditorial } from "@/components/home/IdeesEditorial";
import { Process } from "@/components/home/Process";
import { PourquoiNousChoisir } from "@/components/home/PourquoiNousChoisir";
import { FinaleMaison } from "@/components/home/FinaleMaison";

/*
 * Accueil — « L'Atelier du Geste » (alternance velours sombre / blanc galerie)
 * I   HeroMaison (bordeaux nuit) : mains qui nouent le ruban + étiquette interactive → ouverture de l'écrin
 * II  AtelierSection (blanc) : gravure 3D en direct sur gourde, carnet ou mug
 * III UniversShowcase (bordeaux) : anneau 3D à 360° présentant 6 duos de 2 coffrets/créations (3 s par duo)
 * IV  RealisationsShowcase (blanc) : les 2 vraies commandes filmées sans mise en scène
 * V   LettreApercu (bordeaux nuit) : enveloppe scellée à la cire & lettre numérique qui se déplie
 *     MomentTransition (blanc) : fenêtre cinéma de la remise et du sourire
 * VI  IdeesEditorial (bordeaux) : L'Atelier des intentions + pavillon entreprises
 *     Process (blanc) : de l'idée au ruban (4 étapes + ruban animé)
 *     PourquoiNousChoisir (blanc) : portrait de la fondatrice, genèse du besoin et 4 piliers de valeur ajoutée
 * VII FinaleMaison (bordeaux nuit) : le ruban se renoue avant le pied de page
 */
export default function Home() {
  return (
    <main id="contenu">
      <HeroMaison />
      <AtelierSection />
      <UniversShowcase />
      <RealisationsShowcase />
      <LettreApercu />
      <MomentTransition />
      <IdeesEditorial />
      <Process />
      <PourquoiNousChoisir />
      <FinaleMaison />
    </main>
  );
}
