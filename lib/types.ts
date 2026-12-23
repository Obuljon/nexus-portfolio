export const locales = ["en", "ru", "uz"] as const;

export type Locale = (typeof locales)[number];
export type ThemeMode = "dark" | "light" | "system";

export type LocalizedText = Record<Locale, string>;

export type Profile = {
  name: string;
  role: LocalizedText;
  location: LocalizedText;
  bio: LocalizedText;
  /** Public path of a downloadable resume file in /public, or null when none is supplied. */
  resumeFile: string | null;
};

export const projectArtworks = ["core", "lattice", "rings", "crystal", "helix"] as const;
export type ProjectArtwork = (typeof projectArtworks)[number];

export type Project = {
  slug: string;
  title: LocalizedText;
  description: LocalizedText;
  technologies: string[];
  repository: string | null;
  media: string[];
  visible: boolean;
  featured: boolean;
  order: number;
  /** Procedural 3D form that represents the project in the scroll scene. */
  artwork: ProjectArtwork;
  highlights: LocalizedText[];
};

export type SkillGroup = {
  id: string;
  title: LocalizedText;
  items: Array<{ name: string; status: "learning" | null }>;
};

export type Experience = {
  company: string;
  period: string;
  role: LocalizedText;
  description: LocalizedText;
};

export type Education = {
  institution: string;
  period: string;
  title: LocalizedText;
  status?: LocalizedText;
};

export type Certificate = Record<string, unknown>;

export type Language = {
  name: LocalizedText;
  level: LocalizedText;
};

export type SocialType = "telegram" | "phone" | "github" | "linkedin" | "max";

export type SocialLink = {
  type: SocialType;
  url: string | null;
  enabled: boolean;
};

export type SeoPageKey = "about" | "skills" | "projects" | "experience" | "education" | "lab" | "resume" | "contact";

export type Seo = {
  title: LocalizedText;
  description: LocalizedText;
  siteUrl: string | null;
  /** Other spellings of the owner's name, published as schema.org alternateName. */
  alternateNames: string[];
  keywords: string[];
  verification: { google: string | null; yandex: string | null };
  pages: Partial<Record<SeoPageKey, LocalizedText>>;
};

export type Settings = {
  defaultLocale: Locale;
  locales: Locale[];
  defaultTheme: ThemeMode;
  themes: ThemeMode[];
  motion: "minimal" | "full";
  customCursor: boolean;
  sound: false;
  features: {
    creativeLab: boolean;
  };
};

export type ContactItem = {
  type: SocialType;
  href: string;
  labelKey: `social.${SocialType}`;
};
