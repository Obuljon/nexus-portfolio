import certificatesJson from "@/src/data/certificates.json";
import educationJson from "@/src/data/education.json";
import experienceJson from "@/src/data/experience.json";
import languagesJson from "@/src/data/languages.json";
import profileJson from "@/src/data/profile.json";
import projectsJson from "@/src/data/projects.json";
import seoJson from "@/src/data/seo.json";
import settingsJson from "@/src/data/settings.json";
import skillsJson from "@/src/data/skills.json";
import socialsJson from "@/src/data/socials.json";
import techIconsJson from "@/src/data/tech-icons.json";
import { locales, type Certificate, type ContactItem, type Language, type Locale, type LocalizedText, type Project } from "@/lib/types";
import {
  certificatesSchema,
  educationSchema,
  experienceSchema,
  languagesSchema,
  localeSchema,
  profileSchema,
  projectSchema,
  seoSchema,
  settingsSchema,
  skillsSchema,
  socialSchema,
  techIconsSchema,
} from "@/lib/validation";

export const profile = profileSchema.parse(profileJson);
export const projects = projectSchema.array().parse(projectsJson);
export const skills = skillsSchema.parse(skillsJson);
export const experience = experienceSchema.parse(experienceJson);
export const education = educationSchema.parse(educationJson);
export const certificates: Certificate[] = certificatesSchema.parse(certificatesJson);
export const socials = socialSchema.parse(socialsJson);
export const seo = seoSchema.parse(seoJson);
export const settings = settingsSchema.parse(settingsJson);
export const languages: Language[] = languagesSchema.parse(languagesJson);
const techIcons = techIconsSchema.parse(techIconsJson);

/** Public path of a technology's logo, or null when no logo is registered for that name. */
export function getTechIcon(name: string): string | null {
  const file = techIcons[name];
  return file ? `/icons/tech/${file}.svg` : null;
}

export function isLocale(value: string): value is Locale {
  return localeSchema.safeParse(value).success;
}

export function getText(value: LocalizedText, locale: Locale): string {
  return value[locale] || value.en;
}

export function getVisibleProjects(): Project[] {
  return projects.filter((project) => project.visible).sort((a, b) => a.order - b.order);
}

export function getSelectedProjects(): Project[] {
  const visible = getVisibleProjects();
  const featured = visible.filter((project) => project.featured);
  return (featured.length > 0 ? featured : visible).slice(0, 4);
}

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug && project.visible);
}

export function getContactItems(): ContactItem[] {
  return socials
    .filter((social) => social.enabled && Boolean(social.url?.trim()))
    .sort((a, b) => a.type.localeCompare(b.type))
    .map((social) => ({
      type: social.type,
      href: social.url as string,
      labelKey: `social.${social.type}` as `social.${typeof social.type}`,
    }));
}

export function getLocalePaths() {
  return locales.map((locale) => ({ locale }));
}
