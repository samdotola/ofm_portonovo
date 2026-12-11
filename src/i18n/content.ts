import type { DayKey } from "@/data/site";
import type { Locale } from "./config";

/**
 * Every visible text on the site, in French (default) and English.
 * Both languages share the same shape, so TypeScript flags a missing translation.
 */

const fr = {
  meta: {
    siteTitle: "Omega Fire Ministries Porto-Novo | Église OFM au Bénin",
    siteDescription:
      "OFM Porto-Novo (Victory Arena), en face du marché d'Agata, Bénin. Culte le dimanche à 8h30, étude biblique le mardi, culte de solution le vendredi.",
    keywords: [
      "Omega Fire Ministries Porto-Novo",
      "OFM Porto-Novo",
      "OFM Agata",
      "église Porto-Novo",
      "église évangélique Porto-Novo",
      "église pentecôtiste Bénin",
      "Apôtre Johnson Suleman",
      "Pasteur Elliot Esangbedo",
      "Victory Arena Porto-Novo",
      "culte dimanche Porto-Novo",
      "Omega Fire Ministries Bénin",
    ],
  },

  nav: {
    home: "Accueil",
    about: "À propos",
    services: "Cultes",
    watch: "En direct",
    visit: "Nous visiter",
    gallery: "Galerie",
    give: "Donner",
    openMenu: "Ouvrir le menu",
    closeMenu: "Fermer le menu",
    skip: "Aller au contenu",
    language: "Langue",
    switchTo: "English",
  },

  people: {
    pastor: "Pasteur Dr Elliot Esangbedo",
    pastorWife: "Pasteure Happiness Elliot Esangbedo",
    apostle: "Apôtre Johnson Suleman",
    apostleFull: "Apôtre (Prof.) Johnson Suleman",
  },

  common: {
    planVisit: "Planifier une visite",
    watchLive: "Regarder en direct",
    give: "Donner",
    learnMore: "En savoir plus",
    getDirections: "Itinéraire",
    allServices: "Tous les cultes",
    photoPending: "Photo à venir",
    everySunday: "Chaque dimanche",
    findUs: "Nous trouver",
    to: "à",
    openFacebook: "Page Facebook",
    openYoutube: "Chaîne YouTube",
    toConfirm: "Horaires à confirmer",
    seeGallery: "Voir la galerie",
    callUs: "Appeler",
    nextService: "Prochain culte",
    liveNow: "En ce moment à Victory Arena",
    startsIn: "Commence dans",
    units: { d: "j", h: "h", m: "min", s: "s" },
    scroll: "Défiler",
    board: { day: "Jour", time: "Horaire", service: "Culte" },
    prev: "Précédent",
    next: "Suivant",
    close: "Fermer",
    openPhoto: "Agrandir la photo",
    menu: "Menu",
    drag: "Glissez",
  },

  days: {
    sunday: "Dimanche",
    monday: "Lundi",
    tuesday: "Mardi",
    wednesday: "Mercredi",
    thursday: "Jeudi",
    friday: "Vendredi",
    saturday: "Samedi",
  } satisfies Record<DayKey, string>,

  services: {
    celebration: {
      name: "Culte prophétique et de célébration",
      blurb: "Louange, adoration, la Parole, la prière et le prophétique, de 8h30 à 12h00. Le 1er dimanche du mois, culte en direct avec l'Apôtre et le Dr Lizzy Johnson Suleman (8h00 à 11h00).",
    },
    prayer: {
      name: "Réunion de la Prayer Band",
      blurb: "Chaque lundi de 19h00 à 21h00, l'équipe d'intercession prie pour l'église, nos familles et le Bénin.",
    },
    bible: {
      name: "Étude biblique",
      blurb: "Chaque mardi de 18h30 à 20h00 : la Parole expliquée simplement, pour grandir dans la foi. Aussi en direct sur Facebook.",
    },
    solution: {
      name: "Culte de solution",
      blurb: "Chaque vendredi de 18h30 à 20h00 : une soirée de prière ardente pour la délivrance, la guérison et la restauration.",
    },
  } as Record<string, { name: string; blurb: string }>,

  specials: [
    { when: "Chaque 1er dimanche, 8h00", name: "Culte en direct avec l'Apôtre", blurb: "Le premier dimanche du mois, nous suivons ensemble le culte en direct de l'Apôtre et du Dr Lizzy Johnson Suleman, de 8h00 à 11h00." },
    { when: "Du lundi au vendredi, 5h00", name: "Wonders Without Numbers", blurb: "Une heure de prière matinale de 5h00 à 6h00, en direct sur Celebration TV." },
    { when: "1er décembre – 11 janvier", name: "40 jours de jeûne et de prière", blurb: "Chaque année, avec tout OFM dans le monde. À Victory Arena, nous prions chaque jour à 18h30." },
    { when: "Tout au long de l'année", name: "Croisades et conférences", blurb: "Comme la croisade de miracles de Porto-Novo avec l'Apôtre Suleman (mars 2025) et l'Effusion 2026 au Bénin." },
  ],

  marquee: [
    "Restauration",
    "Manifestation",
    "Réalité",
    "Culte de célébration",
    "Étude biblique",
    "Culte de solution",
    "Victory Arena",
    "Porto-Novo · Bénin",
  ],
  marquee2: [
    "Essuyer les larmes",
    "Mettre fin aux afflictions",
    "Restaurer les hommes dans leur destinée",
    "Soyez les bienvenus",
    "Actes 10:38",
  ],

  home: {
    eyebrow: "Omega Fire Ministries · Porto-Novo",
    titleA: "Là où les destinées",
    titleB: "sont restaurées.",
    lead:
      "Bienvenue à OFM Porto-Novo, « Victory Arena », une famille de croyants en face du marché d'Agata et une branche d'Omega Fire Ministries International. Nous adorons avec ferveur, enseignons la Parole et prions avec foi.",
    welcomeEyebrow: "Un mot de bienvenue",
    welcomeTitle: "Une famille vous attend.",
    welcomeText: [
      "Que vous soyez de Porto-Novo, de passage au Bénin ou à la recherche d'une église, vous êtes chez vous ici. Venez tel que vous êtes : notre Dieu restaure, guérit et relève.",
      "Chaque culte est un rendez-vous avec la puissance de Dieu, l'enseignement profond de la Parole et une communion chaleureuse.",
    ],
    pastorRole: "Pasteur résident, OFM Porto-Novo",
    timesEyebrow: "Nos rendez-vous",
    timesTitle: "Une semaine rythmée par la Parole et la prière.",
    timesLead: "Où que vous en soyez dans votre marche avec Dieu, il y a une place pour vous.",
    ofmEyebrow: "Notre ministère",
    ofmTitle: "Une famille mondiale, un même feu.",
    ofmText:
      "Omega Fire Ministries a été fondé en février 2004 à Auchi, au Nigeria, par l'Apôtre Johnson Suleman. Présent aujourd'hui dans plus de 70 nations, le ministère porte un même mandat : essuyer les larmes, mettre fin aux afflictions et restaurer les hommes dans leur destinée.",
    stats: [
      { value: "2004", label: "Fondation à Auchi" },
      { value: "70+", label: "Nations" },
      { value: "24h/24", label: "Celebration TV" },
    ],
    apostleEyebrow: "Notre père spirituel",
    apostleText:
      "Surnommé « l'Apôtre de la Restauration », l'Apôtre Johnson Suleman conduit Omega Fire Ministries International depuis sa fondation. Son ministère est marqué par la prière, la révélation prophétique et les miracles.",
    programmesEyebrow: "Programmes spéciaux",
    programmesTitle: "Des temps forts toute l'année",
    watchEyebrow: "En ligne",
    watchTitle: "Où que vous soyez, priez avec nous.",
    watchText: "Suivez nos cultes en direct sur Facebook et YouTube, et retrouvez l'Apôtre Suleman sur Celebration TV.",
    lifeEyebrow: "La vie à Victory Arena",
    lifeTitle: "Une église vivante, chaque semaine.",
    lifeLead: "Louange, Parole, prière et communion fraternelle : quelques moments de nos cultes à Porto-Novo.",
  },

  about: {
    metaTitle: "À propos : notre église et notre ministère",
    metaDescription:
      "OFM Porto-Novo (Victory Arena) : notre histoire, nos croyances, l'Apôtre Johnson Suleman et notre pasteur résident, le Pasteur Dr Elliot Esangbedo.",
    heroEyebrow: "À propos",
    heroTitleA: "Allumés par le",
    heroTitleB: "feu de l'Esprit.",
    heroLead:
      "OFM Porto-Novo est une branche locale d'Omega Fire Ministries International, un ministère pentecôtiste et charismatique présent sur tous les continents.",
    storyEyebrow: "Notre histoire",
    storyTitle: "D'Auchi jusqu'à Porto-Novo",
    story: [
      "Le 20 juin 1994, Dieu a donné à Johnson Suleman une vision du globe, avec Actes 10:38 : aller jusqu'aux extrémités de la terre pour faire du bien et guérir tous ceux qui étaient sous l'emprise du diable.",
      "Dix ans plus tard, en février 2004, Omega Fire Ministries naissait à Auchi, dans l'État d'Edo, au Nigeria. Le ministère s'est rapidement étendu à travers l'Afrique, l'Europe, l'Amérique, l'Asie et l'Océanie.",
      "C'est dans cet élan qu'OFM s'est implanté à Porto-Novo, capitale du Bénin. L'église, appelée « Victory Arena », se réunit à la Maison Verte (Green House), en face du marché d'Agata, et porte la grâce de la restauration aux familles de la ville et de l'Ouémé.",
      "Du 13 au 16 mars 2025, l'Apôtre Johnson Suleman est venu lui-même à Porto-Novo pour la croisade de miracles « Le Nom de Jésus », aux côtés du Pasteur Dr Elliot Esangbedo.",
    ],
    mandateTitle: "Notre mandat",
    mandate:
      "Essuyer les larmes, mettre fin aux afflictions et restaurer les hommes dans leur destinée, par la révélation de la Parole, la manifestation de la puissance et la réalité du Saint-Esprit.",
    visionTitle: "Notre vision",
    vision: "Réconcilier des âmes avec Dieu partout dans le monde, à commencer par Porto-Novo.",
    visionRef: "2 Corinthiens 5:18",
    beliefsEyebrow: "Ce que nous croyons",
    beliefsTitle: "Les fondements de notre foi",
    beliefs: [
      { title: "La Bible", text: "La Parole de Dieu inspirée, notre autorité pour la foi et la vie." },
      { title: "Jésus-Christ", text: "Le Fils de Dieu, mort et ressuscité, seul chemin vers le Père." },
      { title: "Le Saint-Esprit", text: "Son feu purifie, raffine et donne la puissance pour vivre et servir." },
      { title: "Le salut", text: "Un don de Dieu reçu par la foi, offert à tous, sans exception." },
      { title: "La puissance de Dieu", text: "Toute puissance appartient à Dieu : l'ennemi n'a aucun droit sur la destinée de ses enfants." },
      { title: "La restauration", text: "Dieu restaure les vies, les familles et les nations dans leur destinée originelle." },
    ],
    apostleEyebrow: "Fondateur et Surveillant général",
    apostleTitle: "L'Apôtre Johnson Suleman",
    apostleBio: [
      "Né le 24 mars 1971 et ayant grandi à Auchi, l'Apôtre (Prof.) Johnson Suleman a reçu en 1994 le mandat de toucher le monde entier, et non seulement son pays ou l'Afrique.",
      "Connu comme « l'Apôtre de la Restauration », il est le fondateur et Surveillant général d'Omega Fire Ministries International, dont le siège, The Restoration City, se trouve à Auchi. Il est marié au Dr Lizzy Johnson Suleman.",
      "Il dirige Celebration TV, une chaîne chrétienne diffusée 24h/24, ainsi que la radio Voice of Fire. À travers la Touch of Love Foundation, le ministère soutient les veuves, nourrit les démunis et offre des bourses aux orphelins.",
    ],
    timeline: [
      { year: "1971", text: "Naissance le 24 mars ; il grandit et fait ses études à Auchi, dans l'État d'Edo." },
      { year: "1994", text: "Le 20 juin, il reçoit la vision du globe et le mandat d'Actes 10:38." },
      { year: "2004", text: "Fondation d'Omega Fire Ministries à Auchi, au Nigeria." },
      { year: "Aujourd'hui", text: "OFM est présent dans plus de 70 nations, avec l'Omega Bible University et Celebration TV." },
    ],
    pastorEyebrow: "Notre pasteur",
    pastorBio:
      "Le Pasteur Dr Elliot Esangbedo est le pasteur résident d'OFM Porto-Novo. Avec son épouse, la Pasteure Happiness Elliot Esangbedo, il conduit la famille de Victory Arena au quotidien : il enseigne la Parole, prie pour les fidèles et accueille chaque visiteur avec le cœur de notre père spirituel, l'Apôtre Johnson Suleman.",
    hqEyebrow: "Siège international",
    hqText: "Omega Fire Ministries International a son siège à The Restoration City :",
  },

  servicesPage: {
    metaTitle: "Horaires des cultes à Porto-Novo",
    metaDescription:
      "Horaires d'OFM Porto-Novo : culte le dimanche à 8h30, Prayer Band le lundi, étude biblique le mardi et culte de solution le vendredi à 18h30.",
    heroEyebrow: "Cultes",
    heroTitleA: "Venez adorer",
    heroTitleB: "avec nous.",
    heroLead: "Des cultes vivants, une Parole profonde et une prière ardente. Voici quand nous nous retrouvons.",
    weeklyEyebrow: "Chaque semaine",
    weeklyTitle: "Nos cultes hebdomadaires",
    specialEyebrow: "Temps forts",
    specialTitle: "Programmes spéciaux",
    specialLead: "Des rendez-vous de prière et de puissance vécus avec toute la famille OFM à travers le monde.",
    expectEyebrow: "Votre première visite",
    expectTitle: "À quoi vous attendre",
    expect: [
      { title: "Un accueil chaleureux", text: "Nos protocoles vous accueillent à l'entrée et vous aident à trouver une place." },
      { title: "Une louange vivante", text: "Des chants en français, en anglais et dans nos langues locales, avec notre groupe de musiciens." },
      { title: "La Parole et la prière", text: "Un message biblique pratique, suivi d'un temps de prière pour vos besoins." },
      { title: "Les enfants", text: "L'école du dimanche accueille les enfants pendant le culte." },
    ],
  },

  watch: {
    metaTitle: "Regarder en direct",
    metaDescription:
      "Suivez les cultes d'OFM Porto-Novo en direct sur Facebook et YouTube (Omega Fire Ministries Porto-Novo), et l'Apôtre Johnson Suleman sur Celebration TV.",
    heroEyebrow: "En direct",
    heroTitleA: "L'église,",
    heroTitleB: "où que vous soyez.",
    heroLead: "Nos cultes sont diffusés en direct. Rejoignez-nous depuis chez vous, au travail ou en voyage.",
    channelsTitle: "Nos chaînes",
    facebookText: "Les directs des cultes, les annonces et les photos de la vie de l'église.",
    youtubeText: "Les replays des cultes et des messages du Pasteur Dr Elliot Esangbedo.",
    celebrationTitle: "Celebration TV",
    celebrationText:
      "La chaîne chrétienne d'Omega Fire Ministries, diffusée 24h/24, avec les messages de l'Apôtre Johnson Suleman et du Dr Lizzy Johnson Suleman.",
    tipsTitle: "Pour ne rien manquer",
    tips: [
      "Abonnez-vous à notre page Facebook et activez les notifications des directs.",
      "Abonnez-vous à notre chaîne YouTube et appuyez sur la cloche.",
      "Partagez les directs avec vos proches au Bénin et ailleurs.",
    ],
  },

  visit: {
    metaTitle: "Nous visiter : adresse et itinéraire",
    metaDescription:
      "OFM Porto-Novo : Maison Verte (Green House), en face du marché d'Agata, Porto-Novo, Bénin. Carte, horaires des cultes et numéros de téléphone.",
    heroEyebrow: "Nous visiter",
    heroTitleA: "Nous serions ravis",
    heroTitleB: "de vous accueillir.",
    contactEyebrow: "Nous joindre",
    contactTitle: "Restons en contact",
    callUs: "Appeler",
    whatsapp: "WhatsApp",
    chat: "Écrire sur WhatsApp",
    email: "E-mail",
    landmarkLabel: "Repère",
    landmarkText: "Maison Verte (Green House), ancien bureau MTN, en face du marché Kpétoukpinmèdé, en venant du carrefour Agata, à Porto-Novo. Demandez « Omega Fire Ministries ».",
    sundaysLabel: "Le dimanche",
    faqEyebrow: "Avant de venir",
    faqTitle: "Questions fréquentes",
  },

  givePage: {
    metaTitle: "Donner : dîmes et offrandes",
    metaDescription:
      "Soutenez l'œuvre de Dieu à OFM Porto-Novo par vos dîmes, offrandes et semences : au culte, par MTN MoMo, Moov Money, UBA ou OPay.",
    heroEyebrow: "Donner",
    heroTitleA: "Donner avec",
    heroTitleB: "joie.",
    heroLead: "« Que chacun donne comme il l'a résolu en son cœur, sans tristesse ni contrainte ; car Dieu aime celui qui donne avec joie. » 2 Corinthiens 9:7",
    waysEyebrow: "Comment donner",
    waysTitle: "Plusieurs façons de semer",
    ways: [
      { title: "Au culte", text: "Déposez vos dîmes et offrandes pendant le temps d'offrande de chaque culte." },
      { title: "Mobile Money", text: "MTN MoMo ou Moov Money, sur les numéros indiqués ci-dessous." },
      { title: "Virement", text: "Sur le compte UBA ou le compte OPay indiqués ci-dessous." },
    ],
    accountsTitle: "Pour vos dîmes, semences et offrandes",
    accountName: "Nom du compte",
    giveVerse: "Donnez, et il vous sera donné. Luc 6:38",
    pending: "Les coordonnées officielles seront publiées ici très bientôt. En attendant, donnez pendant le culte ou renseignez-vous auprès de l'église.",
    safety: "Pour votre sécurité, donnez uniquement sur les comptes indiqués sur cette page ou annoncés à l'église.",
    whyTitle: "Pourquoi nous donnons",
    why: "Vos dons soutiennent les cultes, l'évangélisation à Porto-Novo, l'aide aux veuves et aux démunis, et l'œuvre mondiale d'Omega Fire Ministries.",
  },

  faqs: [
    { q: "À quelle heure est le culte du dimanche ?", a: "Le culte prophétique et de célébration a lieu chaque dimanche de 8h30 à 12h00. Le 1er dimanche du mois, il commence à 8h00 avec le culte en direct de l'Apôtre Johnson Suleman." },
    { q: "Où se trouve l'église ?", a: "À la Maison Verte (Green House), en face du marché d'Agata, à Porto-Novo, au Bénin. Utilisez le bouton « Itinéraire » ou appelez le +229 01 98 67 90 39." },
    { q: "Quels sont les cultes en semaine ?", a: "Prayer Band le lundi de 19h00 à 21h00, étude biblique le mardi et culte de solution le vendredi, de 18h30 à 20h00." },
    { q: "Dans quelle langue sont les cultes ?", a: "Les cultes se déroulent en français et en anglais, avec des chants dans nos langues locales." },
    { q: "Puis-je suivre les cultes en ligne ?", a: "Oui. Nos cultes sont diffusés en direct sur notre page Facebook et notre chaîne YouTube." },
    { q: "Y a-t-il quelque chose pour les enfants ?", a: "Oui, l'école du dimanche accueille les enfants pendant le culte." },
    { q: "Qui dirige l'église ?", a: "Le Pasteur Dr Elliot Esangbedo est notre pasteur résident, avec son épouse la Pasteure Happiness Elliot Esangbedo, sous la couverture de l'Apôtre Johnson Suleman, fondateur d'OFM." },
  ],

  cta: {
    title: "Votre restauration commence ici.",
    text: "Venez dimanche prochain. Nous vous attendons.",
  },

  footer: {
    tagline: "Restauration, Manifestation & Réalité.",
    about: "Une branche d'Omega Fire Ministries International, sous la couverture de l'Apôtre Johnson Suleman.",
    visit: "Nous visiter",
    times: "Horaires",
    explore: "Explorer",
    hq: "OFM International ↗",
    rights: "Tous droits réservés.",
    scripture: "Actes 10:38 : « Dieu a oint du Saint-Esprit et de force Jésus de Nazareth, qui allait de lieu en lieu faisant du bien et guérissant tous ceux qui étaient sous l'empire du diable. »",
  },

  gallery: {
    metaTitle: "Galerie photos : la vie de l'église",
    metaDescription:
      "Photos d'OFM Porto-Novo (Victory Arena) : cultes, louange, prédication du Pasteur Dr Elliot Esangbedo, musiciens et l'Effusion 2026 au Bénin.",
    heroEyebrow: "Galerie",
    heroTitleA: "La vie à",
    heroTitleB: "Victory Arena.",
    heroLead: "Des moments de nos cultes et de nos rencontres à Porto-Novo : la Parole, la louange, la prière et la famille.",
    groups: {
      pulpit: "La Parole",
      worship: "Louange et adoration",
      church: "Notre famille",
      team: "Ceux qui servent",
      outpouring: "Effusion 2026 · Bénin",
    },
    outpouringText: "En octobre 2026, l'Apôtre Johnson Suleman était au Bénin pour l'Effusion 2026. La famille d'OFM Porto-Novo était présente.",
  },

  notFound: {
    title: "Page introuvable",
    text: "Cette page n'existe pas ou a été déplacée.",
    back: "Retour à l'accueil",
  },
};

export type Dictionary = typeof fr;

const en: Dictionary = {
  meta: {
    siteTitle: "Omega Fire Ministries Porto-Novo | OFM Church in Benin",
    siteDescription:
      "Omega Fire Ministries Porto-Novo (Victory Arena), opposite Agata Market, Benin. Sunday service 8:30am, Bible study on Tuesday, Solution Service on Friday.",
    keywords: [
      "Omega Fire Ministries Porto-Novo",
      "OFM Porto-Novo",
      "OFM Agata",
      "church in Porto-Novo",
      "English church Porto-Novo",
      "Pentecostal church Benin",
      "Apostle Johnson Suleman",
      "Pastor Elliot Esangbedo",
      "Victory Arena Porto-Novo",
      "Sunday service Porto-Novo",
      "Omega Fire Ministries Benin",
    ],
  },

  nav: {
    home: "Home",
    about: "About",
    services: "Services",
    watch: "Watch Live",
    visit: "Visit",
    gallery: "Gallery",
    give: "Give",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    skip: "Skip to content",
    language: "Language",
    switchTo: "Français",
  },

  people: {
    pastor: "Pastor Dr Elliot Esangbedo",
    pastorWife: "Pastor Mrs Happiness Elliot Esangbedo",
    apostle: "Apostle Johnson Suleman",
    apostleFull: "Apostle (Prof.) Johnson Suleman",
  },

  common: {
    planVisit: "Plan a visit",
    watchLive: "Watch live",
    give: "Give",
    learnMore: "Learn more",
    getDirections: "Get directions",
    allServices: "All services",
    photoPending: "Photo coming soon",
    everySunday: "Every Sunday",
    findUs: "Find us",
    to: "to",
    openFacebook: "Facebook page",
    openYoutube: "YouTube channel",
    toConfirm: "Times to be confirmed",
    seeGallery: "See the gallery",
    callUs: "Call",
    nextService: "Next service",
    liveNow: "Happening now at Victory Arena",
    startsIn: "Starts in",
    units: { d: "d", h: "h", m: "min", s: "s" },
    scroll: "Scroll",
    board: { day: "Day", time: "Time", service: "Service" },
    prev: "Previous",
    next: "Next",
    close: "Close",
    openPhoto: "Open photo",
    menu: "Menu",
    drag: "Drag",
  },

  days: {
    sunday: "Sunday",
    monday: "Monday",
    tuesday: "Tuesday",
    wednesday: "Wednesday",
    thursday: "Thursday",
    friday: "Friday",
    saturday: "Saturday",
  },

  services: {
    celebration: {
      name: "Celebration & Prophetic Service",
      blurb: "Praise, worship, the Word, prayer and the prophetic, from 8:30am to 12 noon. On the 1st Sunday, a live service with Apostle & Dr Mrs Lizzy Johnson Suleman (8:00–11:00am).",
    },
    prayer: {
      name: "Prayer Band Meeting",
      blurb: "Every Monday from 7:00 to 9:00pm, our intercessors pray for the church, our families and Benin.",
    },
    bible: {
      name: "Bible Study",
      blurb: "Every Tuesday from 6:30 to 8:00pm: the Word explained simply, so you can grow in faith. Also live on Facebook.",
    },
    solution: {
      name: "Solution Service",
      blurb: "Every Friday from 6:30 to 8:00pm: an evening of fervent prayer for deliverance, healing and restoration.",
    },
  },

  specials: [
    { when: "1st Sunday, 8:00am", name: "Live service with the Apostle", blurb: "On the first Sunday of the month we join the live service of Apostle & Dr Mrs Lizzy Johnson Suleman together, from 8:00 to 11:00am." },
    { when: "Monday to Friday, 5:00am", name: "Wonders Without Numbers", blurb: "An hour of early-morning prayer from 5:00 to 6:00am, live on Celebration TV." },
    { when: "1 December – 11 January", name: "40 Days Fasting & Prayer", blurb: "Every year, with all of OFM worldwide. At Victory Arena we pray every day at 6:30pm." },
    { when: "Throughout the year", name: "Crusades & conferences", blurb: "Such as the Porto-Novo Miracle Crusade with Apostle Suleman (March 2025) and Outpouring 2026 in Benin." },
  ],

  marquee: [
    "Restoration",
    "Manifestation",
    "Reality",
    "Celebration Service",
    "Bible Study",
    "Solution Service",
    "Victory Arena",
    "Porto-Novo · Benin",
  ],
  marquee2: [
    "Wipe out tears",
    "End afflictions",
    "Restore men to their destinies",
    "You are welcome",
    "Acts 10:38",
  ],

  home: {
    eyebrow: "Omega Fire Ministries · Porto-Novo",
    titleA: "Where destinies",
    titleB: "are restored.",
    lead:
      "Welcome to OFM Porto-Novo, \"Victory Arena\", a family of believers opposite Agata Market and a branch of Omega Fire Ministries International. We worship with passion, teach the Word and pray with faith.",
    welcomeEyebrow: "A word of welcome",
    welcomeTitle: "A family is waiting for you.",
    welcomeText: [
      "Whether you live in Porto-Novo, are visiting Benin or are looking for a church, you are at home here. Come as you are: our God restores, heals and lifts up.",
      "Every service is an appointment with the power of God, in-depth teaching of the Word and warm fellowship.",
    ],
    pastorRole: "Resident Pastor, OFM Porto-Novo",
    timesEyebrow: "Gather with us",
    timesTitle: "A week shaped by the Word and prayer.",
    timesLead: "Wherever you are in your walk with God, there is a place for you.",
    ofmEyebrow: "Our ministry",
    ofmTitle: "One global family, one fire.",
    ofmText:
      "Omega Fire Ministries was founded in February 2004 in Auchi, Nigeria, by Apostle Johnson Suleman. Now in more than 70 nations, the ministry carries one mandate: wipe out tears, end afflictions and restore men to their destinies.",
    stats: [
      { value: "2004", label: "Founded in Auchi" },
      { value: "70+", label: "Nations" },
      { value: "24/7", label: "Celebration TV" },
    ],
    apostleEyebrow: "Our spiritual father",
    apostleText:
      "Known as \"The Restoration Apostle\", Apostle Johnson Suleman has led Omega Fire Ministries International since its founding. His ministry is marked by prayer, prophetic revelation and miracles.",
    programmesEyebrow: "Special programmes",
    programmesTitle: "Highlights all year round",
    watchEyebrow: "Online",
    watchTitle: "Wherever you are, pray with us.",
    watchText: "Follow our services live on Facebook and YouTube, and watch Apostle Suleman on Celebration TV.",
    lifeEyebrow: "Life at Victory Arena",
    lifeTitle: "A living church, every week.",
    lifeLead: "Praise, the Word, prayer and fellowship: a few moments from our services in Porto-Novo.",
  },

  about: {
    metaTitle: "About Us: Our Church & Ministry",
    metaDescription:
      "OFM Porto-Novo (Victory Arena): our story, mandate and beliefs, Apostle Johnson Suleman, and our resident pastor, Pastor Dr Elliot Esangbedo.",
    heroEyebrow: "About",
    heroTitleA: "Set ablaze by the",
    heroTitleB: "fire of the Spirit.",
    heroLead:
      "OFM Porto-Novo is a local branch of Omega Fire Ministries International, a Pentecostal and charismatic ministry on every continent.",
    storyEyebrow: "Our story",
    storyTitle: "From Auchi to Porto-Novo",
    story: [
      "On 20 June 1994, God gave Johnson Suleman a vision of the globe, with Acts 10:38: to go to the ends of the earth doing good and healing all who were oppressed of the devil.",
      "Ten years later, in February 2004, Omega Fire Ministries was born in Auchi, Edo State, Nigeria. The ministry spread quickly across Africa, Europe, the Americas, Asia and Oceania.",
      "In that same momentum OFM came to Porto-Novo, the capital of Benin. The church, known as \"Victory Arena\", meets at the Green House opposite Agata Market and carries the grace of restoration to the families of the city and the Ouémé region.",
      "From 13 to 16 March 2025, Apostle Johnson Suleman came to Porto-Novo himself for the \"Name of Jesus\" Miracle Crusade, alongside Pastor Dr Elliot Esangbedo.",
    ],
    mandateTitle: "Our mandate",
    mandate:
      "To wipe out tears, end afflictions and restore men to their destinies, through the revelation of the Word, the manifestation of power and the reality of the Holy Spirit.",
    visionTitle: "Our vision",
    vision: "To reconcile souls to God all over the world, starting in Porto-Novo.",
    visionRef: "2 Corinthians 5:18",
    beliefsEyebrow: "What we believe",
    beliefsTitle: "The foundations of our faith",
    beliefs: [
      { title: "The Bible", text: "The inspired Word of God, our authority for faith and life." },
      { title: "Jesus Christ", text: "The Son of God, crucified and risen, the only way to the Father." },
      { title: "The Holy Spirit", text: "His fire purifies, refines and empowers us to live and serve." },
      { title: "Salvation", text: "A gift of God received by faith, offered to everyone without exception." },
      { title: "The power of God", text: "All power belongs to God: the enemy has no right over the destiny of His children." },
      { title: "Restoration", text: "God restores lives, families and nations to their original destiny." },
    ],
    apostleEyebrow: "Founder & General Overseer",
    apostleTitle: "Apostle Johnson Suleman",
    apostleBio: [
      "Born on 24 March 1971 and raised in Auchi, Apostle (Prof.) Johnson Suleman received a mandate in 1994 to reach the whole world, not only his country or Africa.",
      "Known as \"The Restoration Apostle\", he is the founder and General Overseer of Omega Fire Ministries International, headquartered at The Restoration City in Auchi. He is married to Dr. Lizzy Johnson Suleman.",
      "He leads Celebration TV, a 24-hour Christian channel, and Voice of Fire radio. Through the Touch of Love Foundation, the ministry supports widows, feeds the needy and gives scholarships to orphans.",
    ],
    timeline: [
      { year: "1971", text: "Born on 24 March; grows up and attends school in Auchi, Edo State." },
      { year: "1994", text: "On 20 June he receives the vision of the globe and the mandate of Acts 10:38." },
      { year: "2004", text: "Founds Omega Fire Ministries in Auchi, Nigeria." },
      { year: "Today", text: "OFM is in more than 70 nations, with Omega Bible University and Celebration TV." },
    ],
    pastorEyebrow: "Our pastor",
    pastorBio:
      "Pastor Dr Elliot Esangbedo is the Resident Pastor of OFM Porto-Novo. With his wife, Pastor Mrs Happiness Elliot Esangbedo, he leads the Victory Arena family day to day: teaching the Word, praying for the members and welcoming every visitor with the heart of our spiritual father, Apostle Johnson Suleman.",
    hqEyebrow: "International headquarters",
    hqText: "Omega Fire Ministries International is headquartered at The Restoration City:",
  },

  servicesPage: {
    metaTitle: "Service Times in Porto-Novo",
    metaDescription:
      "OFM Porto-Novo service times: Sunday 8:30am, Prayer Band on Monday, Bible Study on Tuesday and Solution Service on Friday at 6:30pm.",
    heroEyebrow: "Services",
    heroTitleA: "Come and worship",
    heroTitleB: "with us.",
    heroLead: "Lively worship, deep teaching of the Word and fervent prayer. Here is when we meet.",
    weeklyEyebrow: "Every week",
    weeklyTitle: "Our weekly services",
    specialEyebrow: "Highlights",
    specialTitle: "Special programmes",
    specialLead: "Prayer and power meetings we share with the whole OFM family around the world.",
    expectEyebrow: "Your first visit",
    expectTitle: "What to expect",
    expect: [
      { title: "A warm welcome", text: "Our ushers greet you at the door and help you find a seat." },
      { title: "Lively worship", text: "Songs in French, English and our local languages, led by our band." },
      { title: "The Word and prayer", text: "A practical Bible message, followed by prayer for your needs." },
      { title: "Children", text: "Sunday School looks after the children during the service." },
    ],
  },

  watch: {
    metaTitle: "Watch Live Online",
    metaDescription:
      "Watch OFM Porto-Novo services live on Facebook and YouTube (Omega Fire Ministries Porto-Novo), and Apostle Johnson Suleman on Celebration TV.",
    heroEyebrow: "Watch live",
    heroTitleA: "Church,",
    heroTitleB: "wherever you are.",
    heroLead: "Our services are streamed live. Join us from home, from work or while travelling.",
    channelsTitle: "Our channels",
    facebookText: "Live services, announcements and photos from church life.",
    youtubeText: "Service replays and messages from Pastor Dr Elliot Esangbedo.",
    celebrationTitle: "Celebration TV",
    celebrationText:
      "Omega Fire Ministries' 24-hour Christian channel, with messages from Apostle Johnson Suleman and Dr. Lizzy Johnson Suleman.",
    tipsTitle: "Never miss a service",
    tips: [
      "Follow our Facebook page and turn on live notifications.",
      "Subscribe to our YouTube channel and tap the bell.",
      "Share the live streams with family in Benin and beyond.",
    ],
  },

  visit: {
    metaTitle: "Plan Your Visit & Directions",
    metaDescription:
      "Visit OFM Porto-Novo at the Green House, opposite Agata Market, Porto-Novo, Benin. Map, service times and phone numbers.",
    heroEyebrow: "Plan your visit",
    heroTitleA: "We'd love to",
    heroTitleB: "welcome you.",
    contactEyebrow: "Get in touch",
    contactTitle: "Stay in touch",
    callUs: "Call us",
    whatsapp: "WhatsApp",
    chat: "Chat on WhatsApp",
    email: "Email",
    landmarkLabel: "Landmark",
    landmarkText: "Green House (the former MTN office), opposite Kpétoukpinmèdé Market, coming from Agata Junction, Porto-Novo. Ask for \"Omega Fire Ministries\".",
    sundaysLabel: "Sundays",
    faqEyebrow: "Before you come",
    faqTitle: "Frequently asked",
  },

  givePage: {
    metaTitle: "Give: Tithes & Offerings",
    metaDescription:
      "Support God's work at OFM Porto-Novo with your tithes, seeds and offerings: in service, or by MTN MoMo, Moov Money, UBA or OPay.",
    heroEyebrow: "Give",
    heroTitleA: "Give",
    heroTitleB: "cheerfully.",
    heroLead: "\"Each of you should give what you have decided in your heart to give, not reluctantly or under compulsion, for God loves a cheerful giver.\" 2 Corinthians 9:7",
    waysEyebrow: "How to give",
    waysTitle: "Several ways to sow",
    ways: [
      { title: "In service", text: "Bring your tithes and offerings during the offering time of every service." },
      { title: "Mobile Money", text: "MTN MoMo or Moov Money, to the numbers shown below." },
      { title: "Transfer", text: "To the UBA account or the OPay account shown below." },
    ],
    accountsTitle: "For tithes, seeds and offerings",
    accountName: "Account name",
    giveVerse: "Give, and it shall be given unto you. Luke 6:38",
    pending: "Official giving details will be published here very soon. Until then, please give during service or ask at church.",
    safety: "For your safety, give only to the accounts shown on this page or announced in church.",
    whyTitle: "Why we give",
    why: "Your giving supports our services, evangelism in Porto-Novo, help for widows and the needy, and the worldwide work of Omega Fire Ministries.",
  },

  faqs: [
    { q: "What time is the Sunday service?", a: "The Celebration & Prophetic Service runs every Sunday from 8:30am to 12 noon. On the 1st Sunday of the month it starts at 8:00am with Apostle Johnson Suleman's live service." },
    { q: "Where is the church?", a: "At the Green House, opposite Agata Market, Porto-Novo, Benin. Use the \"Get directions\" button or call +229 01 98 67 90 39." },
    { q: "What happens during the week?", a: "Prayer Band on Monday from 7:00 to 9:00pm, Bible Study on Tuesday and the Solution Service on Friday, from 6:30 to 8:00pm." },
    { q: "What language are services in?", a: "Services are in French and English, with songs in our local languages." },
    { q: "Can I watch online?", a: "Yes. Our services stream live on our Facebook page and YouTube channel." },
    { q: "Is there anything for children?", a: "Yes, Sunday School looks after the children during the service." },
    { q: "Who leads the church?", a: "Pastor Dr Elliot Esangbedo is our resident pastor, with his wife Pastor Mrs Happiness Elliot Esangbedo, under the covering of Apostle Johnson Suleman, the founder of OFM." },
  ],

  cta: {
    title: "Your restoration starts here.",
    text: "Come this Sunday. We are expecting you.",
  },

  footer: {
    tagline: "Restoration, Manifestation & Reality.",
    about: "A branch of Omega Fire Ministries International, under the covering of Apostle Johnson Suleman.",
    visit: "Visit us",
    times: "Service times",
    explore: "Explore",
    hq: "OFM International ↗",
    rights: "All rights reserved.",
    scripture: "Acts 10:38: \"God anointed Jesus of Nazareth with the Holy Ghost and with power: who went about doing good, and healing all that were oppressed of the devil.\"",
  },

  gallery: {
    metaTitle: "Photo Gallery: Church Life",
    metaDescription:
      "Photos from OFM Porto-Novo (Victory Arena): services, worship, Pastor Dr Elliot Esangbedo preaching, our band and Outpouring 2026 in Benin.",
    heroEyebrow: "Gallery",
    heroTitleA: "Life at",
    heroTitleB: "Victory Arena.",
    heroLead: "Moments from our services and meetings in Porto-Novo: the Word, worship, prayer and family.",
    groups: {
      pulpit: "The Word",
      worship: "Praise & worship",
      church: "Our family",
      team: "Those who serve",
      outpouring: "Outpouring 2026 · Benin",
    },
    outpouringText: "In October 2026 Apostle Johnson Suleman was in Benin for Outpouring 2026. The OFM Porto-Novo family was there.",
  },

  notFound: {
    title: "Page not found",
    text: "This page doesn't exist or has moved.",
    back: "Back to home",
  },
};

const dictionaries: Record<Locale, Dictionary> = { fr, en };

export const getDictionary = (lang: Locale) => dictionaries[lang];
