/**
 * Photos chosen from the church's own pictures (sharp, well lit and about church life only).
 * Each has a caption in both languages, used as the alt text for Google Images too.
 */
export type GalleryGroup = "pulpit" | "worship" | "church" | "team" | "outpouring";

export type Photo = {
  src: string;
  w: number;
  h: number;
  group: GalleryGroup;
  alt: { fr: string; en: string };
};

export const photos = {
  pastor: { src: "/images/pastor.jpg", w: 1279, h: 1600, group: "pulpit", alt: { fr: "Le Pasteur Dr Elliot Esangbedo, pasteur résident d'OFM Porto-Novo", en: "Pastor Dr Elliot Esangbedo, Resident Pastor of OFM Porto-Novo" } },
  preaching: { src: "/images/pastor-preaching.jpg", w: 1200, h: 1600, group: "pulpit", alt: { fr: "Le Pasteur Dr Elliot Esangbedo prêche à Victory Arena, Porto-Novo", en: "Pastor Dr Elliot Esangbedo preaching at Victory Arena, Porto-Novo" } },
  pulpit: { src: "/images/pastor-pulpit.jpg", w: 1200, h: 1600, group: "pulpit", alt: { fr: "Prédication de la Parole à la chaire d'OFM Porto-Novo", en: "Preaching the Word from the pulpit at OFM Porto-Novo" } },
  stage: { src: "/images/pastor-stage.jpg", w: 1266, h: 1600, group: "pulpit", alt: { fr: "Le Pasteur Dr Elliot Esangbedo devant les drapeaux du Bénin et du Nigeria", en: "Pastor Dr Elliot Esangbedo in front of the flags of Benin and Nigeria" } },
  white: { src: "/images/pastor-white.jpg", w: 1205, h: 1600, group: "pulpit", alt: { fr: "Le Pasteur Dr Elliot Esangbedo en plein message pendant le culte", en: "Pastor Dr Elliot Esangbedo ministering during a service" } },
  prayer: { src: "/images/prayer.jpg", w: 1600, h: 1200, group: "pulpit", alt: { fr: "Le pasteur prie pour les fidèles à OFM Porto-Novo", en: "The pastor praying for members at OFM Porto-Novo" } },

  worshipHands: { src: "/images/worship-hands.jpg", w: 1600, h: 900, group: "worship", alt: { fr: "Les fidèles lèvent les mains pendant la louange", en: "Members lifting their hands in worship" } },
  worship1: { src: "/images/worship-1.jpg", w: 1200, h: 1600, group: "worship", alt: { fr: "Une fidèle en adoration pendant le culte", en: "A member in worship during the service" } },
  worship2: { src: "/images/worship-2.jpg", w: 1200, h: 1600, group: "worship", alt: { fr: "Louange et adoration à Victory Arena", en: "Praise and worship at Victory Arena" } },
  worship3: { src: "/images/worship-3.jpg", w: 1600, h: 1200, group: "worship", alt: { fr: "La jeunesse chante à la gloire de Dieu", en: "Young people singing to the glory of God" } },

  congregation: { src: "/images/congregation.jpg", w: 1600, h: 900, group: "church", alt: { fr: "L'assemblée d'OFM Porto-Novo écoute la Parole", en: "The OFM Porto-Novo congregation listening to the Word" } },
  congregation2: { src: "/images/congregation-2.jpg", w: 1600, h: 1200, group: "church", alt: { fr: "Des familles réunies au culte du dimanche", en: "Families gathered at the Sunday service" } },
  congregation3: { src: "/images/congregation-3.jpg", w: 1600, h: 899, group: "church", alt: { fr: "Les mamans de l'église pendant le culte", en: "Mothers of the church during the service" } },
  congregation4: { src: "/images/congregation-4.jpg", w: 1600, h: 1200, group: "church", alt: { fr: "L'assemblée attentive pendant le message", en: "The congregation attentive during the message" } },
  family: { src: "/images/family.jpg", w: 1600, h: 1200, group: "church", alt: { fr: "La famille d'OFM Porto-Novo réunie autour de son pasteur", en: "The OFM Porto-Novo family gathered around their pastor" } },

  keys: { src: "/images/keys.jpg", w: 1200, h: 1600, group: "team", alt: { fr: "Le claviériste accompagne la louange", en: "Our keyboardist leading the music" } },
  keys2: { src: "/images/keys-2.jpg", w: 1200, h: 1600, group: "team", alt: { fr: "Un musicien au clavier pendant le culte", en: "A musician on keyboard during the service" } },
  band: { src: "/images/band.jpg", w: 901, h: 1600, group: "team", alt: { fr: "Le groupe de musique : clavier, batterie et guitare", en: "The band: keyboard, drums and guitar" } },
  guitar: { src: "/images/guitar.jpg", w: 901, h: 1600, group: "team", alt: { fr: "Le guitariste du groupe de louange", en: "The worship team's guitarist" } },
  media: { src: "/images/media.jpg", w: 1200, h: 1600, group: "team", alt: { fr: "L'équipe média filme le culte pour le direct", en: "The media team filming the service for the live stream" } },

  outpouring1: { src: "/images/outpouring-1.jpg", w: 1600, h: 1067, group: "outpouring", alt: { fr: "L'Effusion 2026 au Bénin avec l'Apôtre Johnson Suleman", en: "Outpouring 2026 in Benin with Apostle Johnson Suleman" } },
  outpouring2: { src: "/images/outpouring-2.jpg", w: 1600, h: 1067, group: "outpouring", alt: { fr: "Prière et louange à l'Effusion 2026, Bénin", en: "Prayer and worship at Outpouring 2026, Benin" } },
  outpouring3: { src: "/images/outpouring-3.jpg", w: 1600, h: 1067, group: "outpouring", alt: { fr: "Moment de prière intense à l'Effusion 2026", en: "A moment of fervent prayer at Outpouring 2026" } },
} satisfies Record<string, Photo>;

export const galleryOrder: GalleryGroup[] = ["pulpit", "worship", "church", "team", "outpouring"];

export const allPhotos: Photo[] = Object.values(photos);

/** Six photos for the home page strip */
export const homeStrip: Photo[] = [
  photos.worshipHands,
  photos.preaching,
  photos.band,
  photos.congregation2,
  photos.worship1,
  photos.media,
];
