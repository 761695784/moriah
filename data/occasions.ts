/** Occasions : inspirations, pas un catalogue. Chaque occasion mène au créateur pré-rempli. */
export type Occasion = { slug: string; nom: string; phrase: string; idees: string[]; univers: string[] };

export const occasions: Occasion[] = [
  {
    slug: "anniversaire",
    nom: "Anniversaire",
    phrase: "Une année de plus, et une attention qui montre que vous la connaissez bien.",
    idees: ["Un coffret autour de sa passion", "Un objet gravé à son prénom", "Une page d’anniversaire à ouvrir le jour J"],
    univers: ["coffrets-sur-mesure", "objets-personnalises"],
  },
  {
    slug: "amour-et-couple",
    nom: "Saint-Valentin et amour",
    phrase: "Pour dire ce qui ne se dit pas toujours à voix haute.",
    idees: ["Une lettre numérique à ouvrir", "Un parfum et un bijou réunis", "Un souvenir de votre histoire"],
    univers: ["bijoux-et-accessoires", "beaute-et-parfums"],
  },
  {
    slug: "mariage",
    nom: "Mariage",
    phrase: "Célébrer deux personnes, et le jour où leurs histoires se rejoignent.",
    idees: ["Un site web personnalisé d’invitation de mariage", "Un coffret pour les mariés", "Des attentions personnalisées pour les invités (à étudier)", "Une page souvenir partagée"],
    univers: ["coffrets-sur-mesure", "souvenirs-et-emotions"],
  },
  {
    slug: "naissance-et-bapteme",
    nom: "Naissance et baptême",
    phrase: "Accueillir un bébé, et entourer les jeunes parents.",
    idees: ["Une box naissance", "Un cadre ou un album pour les premières photos", "Une attention pour la maman"],
    univers: ["coffrets-sur-mesure", "souvenirs-et-emotions"],
  },
  {
    slug: "fete-des-meres",
    nom: "Fête des mères",
    phrase: "Pour celle qui a tant donné, une attention qui la met à l’honneur.",
    idees: ["Un coffret beauté ou bien-être", "Un châle et un parfum", "Des fleurs et un mot écrit pour elle"],
    univers: ["beaute-et-parfums", "coffrets-sur-mesure"],
  },
  {
    slug: "fete-des-peres",
    nom: "Fête des pères",
    phrase: "Pour lui dire merci, avec quelque chose qu’il utilisera vraiment.",
    idees: ["Une montre ou un portefeuille", "Un coffret thé et café", "Des objets gravés à son nom"],
    univers: ["objets-personnalises", "coffrets-sur-mesure"],
  },
  {
    slug: "remerciement",
    nom: "Remerciement",
    phrase: "Une façon élégante de dire merci, sans formule toute faite.",
    idees: ["Un carnet et un stylo gravés", "Un mug à son nom", "Une carte écrite avec soin"],
    univers: ["objets-personnalises"],
  },
  {
    slug: "felicitations",
    nom: "Réussite et félicitations",
    phrase: "Un diplôme, un nouveau poste, une naissance : marquer le moment.",
    idees: ["Un objet gravé avec la date", "Un coffret pour la nouvelle étape", "Un message numérique à garder"],
    univers: ["objets-personnalises", "coffrets-sur-mesure"],
  },
  {
    slug: "fetes",
    nom: "Korité, Tabaski, Noël",
    phrase: "Tabaski, Korité, Noël, fin d’année : des attentions pour les vôtres.",
    idees: ["Des coffrets assortis pour la famille", "Des parfums et soins", "Des objets personnalisés pour chacun"],
    univers: ["coffrets-sur-mesure", "beaute-et-parfums"],
  },
  {
    slug: "evenements-professionnels",
    nom: "Événements professionnels",
    phrase: "Remercier une équipe, accueillir un collaborateur, marquer un événement.",
    idees: ["Objets personnalisés au nom de chacun", "Coffrets collaborateurs", "Attentions pour vos invités"],
    univers: ["objets-personnalises"],
  },
  {
    slug: "juste-pour-faire-plaisir",
    nom: "Surprise, juste pour faire plaisir",
    phrase: "Sans date ni raison particulière. Souvent les plus beaux cadeaux.",
    idees: ["Une petite attention gravée", "Une surprise numérique", "Un parfum qu’elle n’oserait pas s’offrir"],
    univers: ["objets-personnalises", "beaute-et-parfums"],
  },
];
