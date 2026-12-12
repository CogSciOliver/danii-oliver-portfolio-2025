import {
  person as basePerson,
  social,
  newsletter as baseNewsletter,
  home as baseHome,
  about as baseAbout,
  casestudies as baseCaseStudies,
  work as baseWork,
  ventures as baseVentures,
  gallery as baseGallery,
} from "./content";

// Localize presentation, not identity. Missing translations use the
// authoritative English content. Translation keys are stable per record.
export function createI18nContent(t) {
  const text = (key, fallback, values) =>
    t.has(key) ? t(key, values) : fallback;

  const person = {
    ...basePerson,
    role: text("person.role", basePerson.role),
  };
  const values = { name: person.name, role: person.role };

  const localizedImages = (images = []) => images.map((image) => ({
    ...image,
    alt: text(`images.${image.src.replace(/[^a-zA-Z0-9]/g, "_")}`, image.alt),
  }));

  const page = (key, base) => ({
    ...base,
    label: text(`${key}.label`, base.label),
    title: text(`${key}.pageTitle`, base.title, values),
    description: text(`${key}.description`, base.description, values),
  });

  const home = {
    ...page("home", baseHome),
    headline: text("home.headline", baseHome.headline, values),
    subline: text("home.subline", baseHome.subline, values),
  };

  const about = {
    ...page("about", baseAbout),
    intro: {
      ...baseAbout.intro,
      title: text("about.intro.title", baseAbout.intro.title),
      description: text("about.intro.description", baseAbout.intro.description, values),
    },
    work: {
      ...baseAbout.work,
      title: text("about.work.title", baseAbout.work.title),
      experiences: baseAbout.work.experiences.map((experience) => {
        const key = `about.work.experiences.${experience.translationKey}`;
        return {
          ...experience,
          role: text(`${key}.role`, experience.role),
          timeframe: text(`${key}.timeframe`, experience.timeframe),
          // Keep achievement keys aligned with the source order.
          achievements: experience.achievements.map((item, index) =>
            text(`${key}.achievement${index + 1}`, item)
          ),
          images: localizedImages(experience.images),
        };
      }),
    },
    studies: {
      ...baseAbout.studies,
      title: text("about.studies.title", baseAbout.studies.title),
      institutions: baseAbout.studies.institutions.map((institution) => ({
        ...institution,
        description: text(
          `about.studies.institutions.${institution.translationKey}.description`,
          institution.description
        ),
      })),
    },
    technical: {
      ...baseAbout.technical,
      title: text("about.technical.title", baseAbout.technical.title),
      skills: baseAbout.technical.skills.map((skill) => {
        const key = `about.technical.skills.${skill.translationKey}`;
        return {
          ...skill,
          title: text(`${key}.title`, skill.title),
          description: text(`${key}.description`, skill.description),
          images: localizedImages(skill.images),
        };
      }),
    },
  };

  return {
    person,
    social,
    newsletter: {
      ...baseNewsletter,
      title: text("newsletter.title", baseNewsletter.title, {
        firstName: person.firstName,
      }),
      description: text("newsletter.description", baseNewsletter.description),
    },
    home,
    about,
    casestudies: page("casestudies", baseCaseStudies),
    work: page("work", baseWork),
    ventures: page("ventures", baseVentures),
    gallery: {
      ...page("gallery", baseGallery),
      images: localizedImages(baseGallery.images),
    },
  };
}
