import { siteOrigin } from "./config";
import { person, home } from "./content";

// --------------------------------------------------
// Types
// --------------------------------------------------

export type EntityReference = {
  "@id": string;
};

export type SemanticEntity = {
  "@id": string;
  "@type": string | string[];
  name: string;
  [property: string]: unknown;
};

// --------------------------------------------------
// Persistent entity identifiers
// --------------------------------------------------

export const entityIds = {
  // Primary identity
  person: `${siteOrigin}/#person`,
  website: `${siteOrigin}/#website`,

  // Organizations
  energyPlane: `${siteOrigin}/#energy-plane`,
  kidoFamilyRanch: `${siteOrigin}/#kido-family-ranch`,
  seedToSpirit: `${siteOrigin}/#seed-to-spirit`,
  houseOfJuice: `${siteOrigin}/#house-of-juice`,
  islandToIslandBrewery: `${siteOrigin}/#island-to-island-brewery`,
  quantumInnovation: `${siteOrigin}/#quantum-innovation`,
  damnDigitalStudio: `${siteOrigin}/#damn-digital-studio`,
  marketReader: `${siteOrigin}/#market-reader`,
  beersgiving: `${siteOrigin}/#beersgiving`,
  lifeCyclesYoga: `${siteOrigin}/#life-cycles-yoga`,

  // Technologies and methodologies
  chiva: `${siteOrigin}/#chiva`,
  fiveEase: `${siteOrigin}/#five-ease`,
  lifeCyclesYogaMethodology: `${siteOrigin}/#life-cycles-yoga-methodology`,

  // Publications
  unschoolPages: `${siteOrigin}/#unschool-pages`,
  unschoolDiscoveries: `${siteOrigin}/#unschool-discoveries`,
  deschoolingLab: `${siteOrigin}/#deschooling-lab`,
  workOfAgency: `${siteOrigin}/#work-of-agency`,

  // Life Cycles Yoga services
  levelsYoga: `${siteOrigin}/#levels-yoga`,
  perinatalYoga: `${siteOrigin}/#perinatal-yoga`,
  mommyAndMeYoga: `${siteOrigin}/#mommy-and-me-yoga`,
  kidsYoga: `${siteOrigin}/#kids-yoga`,
  teenWhisperingYoga: `${siteOrigin}/#teen-whispering-yoga`,
  hormoneYoga: `${siteOrigin}/#hormone-yoga`,
  couplesYoga: `${siteOrigin}/#couples-yoga`,
  goldenYearsYoga: `${siteOrigin}/#golden-years-yoga`,
} as const;

// --------------------------------------------------
// Entity reference utility
// --------------------------------------------------

export function ref(id: string): EntityReference {
  return { "@id": id };
}

// --------------------------------------------------
// Primary identity
// --------------------------------------------------

export const personEntity: SemanticEntity = {
  "@type": "Person",
  "@id": entityIds.person,
  name: person.name,
  givenName: person.firstName,
  familyName: person.lastName,
  url: siteOrigin,
  image: `${siteOrigin}${person.avatar}`,

  jobTitle: [
    "Cognitive Scientist",
    "Engineer",
    "Author",
  ],

  description: home.description,

  knowsAbout: [
    "Cognitive Science",
    "Software Engineering",
    "Systems Theory",
    "Human Cognition",
    "Natural Learning",
    "Philosophy",
    "Anthropology",
    "Linguistics",
    "Neuroscience",
    "Unschooling",
    "Human Agency",
    "Yoga",
    "EMDR",
    "Trauma-Informed Care",
  ],

  sameAs: [
    "https://github.com/CogSciOliver",
    "https://www.linkedin.com/in/daniioliver",
    "https://daniioliver.substack.com/",
    "https://daniioliver.tumblr.com/",
  ],

  mainEntityOfPage: ref(`${siteOrigin}/about#webpage`),
};

// --------------------------------------------------
// Website
// --------------------------------------------------

export const websiteEntity: SemanticEntity = {
  "@type": "WebSite",
  "@id": entityIds.website,
  name: person.name,
  url: siteOrigin,
  publisher: ref(entityIds.person),
  inLanguage: "en",
};

// --------------------------------------------------
// Organizations and enterprises
// --------------------------------------------------

export const organizationEntities: SemanticEntity[] = [
  {
    "@type": "Organization",
    "@id": entityIds.beersgiving,
    name: "Beersgiving",
    founder: ref(entityIds.person),
    description:
      "A community initiative bringing military and civilian families together through craft beverage experiences, STEM education and inclusive community engagement.",
  },
  {
    "@type": "Organization",
    "@id": entityIds.energyPlane,
    name: "Energy Plane",
    founder: ref(entityIds.person),
    description:
      "A community rooted in cultivating the energy of this plane of existence through enterprise, learning, creative work and fellowship.",
  },
  {
    "@type": "Organization",
    "@id": entityIds.kidoFamilyRanch,
    name: "KIDO Family Ranch",
    description:
      "An agricultural, educational and creative community endeavor.",
  },
  {
    "@type": "Organization",
    "@id": entityIds.seedToSpirit,
    name: "Seed to Spirit",
  },
  {
    "@type": "Organization",
    "@id": entityIds.houseOfJuice,
    name: "House of Juice",
    founder: ref(entityIds.person),
    foundingDate: "2014",
    description:
      "A historical beverage manufacturing, retail and wellness enterprise.",
    sameAs: [
      "https://houseofjuice.tumblr.com/",
      "https://www.instagram.com/houseofjuicebar/",
    ],
  },
  {
    "@type": "Organization",
    "@id": entityIds.islandToIslandBrewery,
    name: "Island to Island Brewery",
    founder: ref(entityIds.person),
    description:
      "A craft beverage enterprise exploring fermentation, beverage manufacturing and Caribbean culinary traditions.",
  },
  {
    "@type": "Organization",
    "@id": entityIds.quantumInnovation,
    name: "Quantum Innovation Advisors",
    founder: ref(entityIds.person),
    foundingDate: "2010",
    description:
      "A historical technology and product innovation advisory enterprise.",
    sameAs: [
      "https://quantuminnovationadvisors.substack.com/",
    ],
  },
  {
    "@type": "Organization",
    "@id": entityIds.damnDigitalStudio,
    name: "Damn Digital Studio",
  },
  {
    "@type": "Organization",
    "@id": entityIds.marketReader,
    name: "Market Reader",
  },
  {
    "@type": "Organization",
    "@id": entityIds.lifeCyclesYoga,
    name: "Life Cycles Yoga",
    founder: ref(entityIds.person),
    parentOrganization: ref(entityIds.energyPlane),
    slogan:
      "Yoga does not change your body. It makes you feel good in your body.",
    description:
      "A yoga and energy practice enterprise supporting physical, emotional and personal well-being throughout the human life cycle.",
  },
];

// --------------------------------------------------
// Technologies and methodologies
// --------------------------------------------------

export const methodologyEntities: SemanticEntity[] = [
  {
    "@type": "WebApplication",
    "@id": entityIds.chiva,
    name: "ChiVa",
    alternateName: ["ChiVa", "Chi’Va"],
    url: "https://choosechiva.com",
    creator: ref(entityIds.person),
    applicationCategory: "LifestyleApplication",
    operatingSystem: "Web",
    description:
      "A web-based application supporting structured bilateral stimulation sessions, emotional processing and mental performance.",
  },
  {
    "@type": "CreativeWork",
    "@id": entityIds.fiveEase,
    name: "5 Ease Methodology",
    creator: ref(entityIds.person),
    about: [
      "Natural Learning",
      "Unschooling",
      "Human Agency",
      "Autonomy",
    ],
  },
  {
    "@type": "CreativeWork",
    "@id": entityIds.lifeCyclesYogaMethodology,
    name: "Life Cycles Yoga Methodology",
    creator: ref(entityIds.person),
    about: [
      "Yoga",
      "Human Development",
      "Human Life Cycles",
      "Emotional Regulation",
      "Trauma-Informed Practices",
      "Breathwork",
      "Apothecary",
    ],
    description:
      "A developing methodology exploring energetic flow, movement, emotions and physical practices throughout the human life cycle.",
  },
];

// --------------------------------------------------
// Life Cycles Yoga services
// --------------------------------------------------

// Public offerings available for inquiry through daniioliver.com.
// Schedules, pricing and booking details are not yet specified.

export const serviceEntities: SemanticEntity[] = [
  {
    "@type": "Service",
    "@id": entityIds.levelsYoga,
    name: "Levels Yin & Yang Yoga Advancement",
    serviceType: "Yoga",
    provider: ref(entityIds.lifeCyclesYoga),
  },
  {
    "@type": "Service",
    "@id": entityIds.perinatalYoga,
    name: "Perinatal Yoga",
    serviceType: "Yoga",
    provider: ref(entityIds.lifeCyclesYoga),
  },
  {
    "@type": "Service",
    "@id": entityIds.mommyAndMeYoga,
    name: "Mommy & Me Yoga",
    serviceType: "Yoga",
    provider: ref(entityIds.lifeCyclesYoga),
  },
  {
    "@type": "Service",
    "@id": entityIds.kidsYoga,
    name: "Just Me Yoga Kids & Stories",
    serviceType: "Yoga",
    provider: ref(entityIds.lifeCyclesYoga),
  },
  {
    "@type": "Service",
    "@id": entityIds.teenWhisperingYoga,
    name: "Preteen & Teen Whispering Yoga",
    serviceType: "Youth Yoga",
    provider: ref(entityIds.lifeCyclesYoga),
  },
  {
    "@type": "Service",
    "@id": entityIds.hormoneYoga,
    name: "Men's Hormone & Women's Perimenopause Yoga",
    serviceType: "Yoga",
    provider: ref(entityIds.lifeCyclesYoga),
  },
  {
    "@type": "Service",
    "@id": entityIds.couplesYoga,
    name: "Couples Yoga",
    serviceType: "Yoga",
    provider: ref(entityIds.lifeCyclesYoga),
  },
  {
    "@type": "Service",
    "@id": entityIds.goldenYearsYoga,
    name: "Golden Years Yin Yoga & Yoga Nidra",
    serviceType: "Yoga",
    provider: ref(entityIds.lifeCyclesYoga),
  },
];

// --------------------------------------------------
// Publications and authorship
// --------------------------------------------------

export const publicationEntities: SemanticEntity[] = [
  {
    "@type": "Periodical",
    "@id": entityIds.unschoolPages,
    name: "Unschool Pages",
    url: "https://unschoolpages.substack.com/",
    creator: ref(entityIds.person),
    about: [
      "Unschooling",
      "Natural Learning",
      "Autonomy",
      "Human Development",
    ],
  },
  {
    "@type": "BookSeries",
    "@id": entityIds.unschoolDiscoveries,
    name: "Unschool Discoveries",
    author: ref(entityIds.person),
  },
  {
    "@type": "CreativeWorkSeries",
    "@id": entityIds.deschoolingLab,
    name: "Deschooling Lab",
    creator: ref(entityIds.person),
    isPartOf: ref(entityIds.unschoolPages),
  },
  {
    "@type": "CreativeWork",
    "@id": entityIds.workOfAgency,
    name: "The Work of Agency",
    author: ref(entityIds.person),
    about: [
      "Human Agency",
      "Autonomy",
      "Power",
      "Value",
      "Ownership",
      "Strategy",
    ],
  },
];

// --------------------------------------------------
// Historical archives and independent press
// --------------------------------------------------

const historicalArchiveEntities: SemanticEntity[] = [
  {
    "@type": "CreativeWork",
    "@id": `${siteOrigin}/#archive-house-of-juice`,
    name: "House of Juice Website Archive",
    url: "https://web.archive.org/web/20230602093026/https://houseofjuicebar.com/",
    about: ref(entityIds.houseOfJuice),
  },
  {
    "@type": "CreativeWork",
    "@id": `${siteOrigin}/#archive-island-to-island`,
    name: "Island to Island Brewery Website Archive",
    url: "https://web.archive.org/web/20240814231747/https://islandtoislandbrewery.com/",
    about: ref(entityIds.islandToIslandBrewery),
  },
  {
    "@type": "CreativeWork",
    "@id": `${siteOrigin}/#archive-danii-oliver`,
    name: "Danii Oliver Personal Archive",
    url: "https://daniioliver.tumblr.com/",
    about: ref(entityIds.person),
  },
];

export const mediaEntities: SemanticEntity[] = [
  {
    "@type": "Review",
    "@id": `${siteOrigin}/#press-quotable-books-unschool-discoveries`,
    name: "Review of Unschool Discoveries: Venturing into the Unknown",
    url: "https://quotablebooks.reviews/2024/08/01/review-of-unschool-discoveries-venturing-into-the-unknown-written-by-danii-oliver-and-ivy-braithwaite-illustrated-by-danii-oliver/",
    datePublished: "2024-08-01",
    genre: "Book reviews",
    description: "Independent review of the illustrated book by Danii Oliver and Ivy Braithwaite, illustrated by Danii Oliver.",
    author: { "@type": "Organization", name: "Quotable Books Reviews" },
    publisher: { "@type": "Organization", name: "Quotable Books Reviews", url: "https://quotablebooks.reviews/" },
    reviewRating: { "@type": "Rating", ratingValue: 4, bestRating: 5 },
    itemReviewed: { "@type": "Book", name: "Unschool Discoveries: Venturing into the Unknown", isPartOf: ref(entityIds.unschoolDiscoveries) },
    about: [ref(entityIds.person), ref(entityIds.unschoolDiscoveries)],
  },
  {
    "@type": "Article",
    "@id": `${siteOrigin}/#press-time-out`,
    genre: "Press and news coverage",
    name: "Time Out New York Coverage",
    url: "https://www.timeout.com/newyork/things-to-do/get-to-know-immigrants-who-are-putting-their-stamps-on-nyc",
    about: [
      ref(entityIds.person),
      ref(entityIds.islandToIslandBrewery),
    ],
  },
  {
    "@type": "Article",
    "@id": `${siteOrigin}/#press-vinepair`,
    genre: "Interviews",
    name: "VinePair Interview with Danii Oliver",
    url: "https://vinepair.com/articles/lucky-sevens-danii-oliver-brooklyn-island/",
    about: [
      ref(entityIds.person),
      ref(entityIds.islandToIslandBrewery),
    ],
  },
  {
    "@type": "Article",
    "@id": `${siteOrigin}/#press-baos`,
    genre: "Interviews and podcasts",
    name: "BAOS Craft Beer Industry Interview",
    url: "https://www.baospodcast.com/blog/thenewnow-continues-conversations-with-the-leaders-of-diversity-in-craft-beer-part-ii",
    about: [ref(entityIds.person), ref(entityIds.beersgiving)],
  },
  {
    "@type": "Article",
    "@id": `${siteOrigin}/#press-beersgiving-craftbeer`,
    genre: "Press and news coverage",
    name: "Beersgiving and Military Family Appreciation",
    url: "https://www.craftbeer.com/news/brewery-news/annual-beersgiving-event-plans-to-create-joy-while-honoring-military-families-this-holiday-season",
    datePublished: "2019-11-21",
    about: [ref(entityIds.beersgiving), ref(entityIds.person)],
  },
  {
    "@type": "Article",
    "@id": `${siteOrigin}/#press-beersgiving-grant`,
    genre: "Press and news coverage",
    name: "Brewers Association 2020 Diversity and Inclusion Event Grant Recipients",
    url: "https://www.brewbound.com/news/brewers-association-announces-2020-diversity-and-inclusion-event-grant-recipients",
    about: ref(entityIds.beersgiving),
  },
  {
    "@type": "Article",
    "@id": `${siteOrigin}/#press-lager-and-listen`,
    genre: "Press and news coverage",
    name: "Lager and Listen Series Amplify Call for Diversity and Inclusion in Craft Beer",
    url: "https://www.cuisinenoir.com/lager-and-listen-diversity-craft-beer/",
    datePublished: "2021-05-17",
    about: [ref(entityIds.beersgiving), ref(entityIds.person)],
  },
  {
    "@type": "Article",
    "@id": `${siteOrigin}/#press-craftbeer-grant-2020`,
    genre: "Press and news coverage",
    name: "Brewers Association Announces 2020 Diversity and Inclusion Event Grant Recipients",
    url: "https://www.craftbeer.com/editors-picks/brewers-association-announces-2020-diversity-and-inclusion-event-grant-recipients",
    datePublished: "2020-03-03",
    publisher: {
      "@type": "Organization",
      name: "Brewers Association",
      url: "https://www.brewersassociation.org/",
    },
    about: ref(entityIds.beersgiving),
  },
];

// Keep the Ventures directory and the Media page backed by the same records.
export const historicalEntities = [...historicalArchiveEntities, ...mediaEntities];

// --------------------------------------------------
// Central entity registry
// --------------------------------------------------

export const entityRegistry: SemanticEntity[] = [
  personEntity,
  websiteEntity,
  ...organizationEntities,
  ...methodologyEntities,
  ...publicationEntities,
  ...serviceEntities,
  ...historicalEntities,
];

// --------------------------------------------------
// Graph construction
// --------------------------------------------------

export function createGraph(
  ...entities: SemanticEntity[]
) {
  return {
    "@context": "https://schema.org",
    "@graph": entities,
  };
}
