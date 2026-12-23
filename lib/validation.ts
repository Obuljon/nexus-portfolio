import { z } from "zod";
import { projectArtworks } from "@/lib/types";

export const localeSchema = z.enum(["en", "ru", "uz"]);

export const localizedTextSchema = z.object({
  en: z.string(),
  ru: z.string(),
  uz: z.string(),
});

const singleLine = /^[^\u0000-\u001f\u007f]*$/;

export const contactFormSchema = z
  .object({
    // Single-line fields end up in mail headers: reject control characters (CR/LF header injection).
    name: z.string().trim().min(2).max(80).regex(singleLine),
    email: z.string().trim().email().max(160),
    subject: z.string().trim().min(3).max(120).regex(singleLine),
    message: z.string().trim().min(20).max(4000),
    website: z.string().max(0).optional(),
  })
  .strict();

export const profileSchema = z.object({
  name: z.string().min(1),
  role: localizedTextSchema,
  location: localizedTextSchema,
  bio: localizedTextSchema,
  resumeFile: z.string().regex(/^\/[\w\-./]+\.pdf$/).nullable(),
});

export const projectSchema = z.object({
  slug: z.string().min(1),
  title: localizedTextSchema,
  description: localizedTextSchema,
  technologies: z.array(z.string()),
  repository: z.string().url().nullable(),
  media: z.array(z.string()),
  visible: z.boolean(),
  featured: z.boolean(),
  order: z.number(),
  artwork: z.enum(projectArtworks),
  highlights: z.array(localizedTextSchema),
});

export const skillsSchema = z.array(
  z.object({
    id: z.string(),
    title: localizedTextSchema,
    items: z.array(
      z.object({
        name: z.string(),
        status: z.literal("learning").nullable(),
      }),
    ),
  }),
);

export const experienceSchema = z.array(
  z.object({
    company: z.string(),
    period: z.string(),
    role: localizedTextSchema,
    description: localizedTextSchema,
  }),
);

export const educationSchema = z.array(
  z.object({
    institution: z.string(),
    period: z.string(),
    title: localizedTextSchema,
    status: localizedTextSchema.optional(),
  }),
);

export const certificateSchema = z.record(z.string(), z.unknown());

export const certificatesSchema = z.array(certificateSchema);

export const languageSchema = z.object({
  name: localizedTextSchema,
  level: localizedTextSchema,
});

export const languagesSchema = z.array(languageSchema);

export const socialSchema = z.array(
  z.object({
    type: z.enum(["telegram", "phone", "github", "linkedin", "max"]),
    url: z.string().url().nullable(),
    enabled: z.boolean(),
  }),
);

export const seoPageKeys = ["about", "skills", "projects", "experience", "education", "lab", "resume", "contact"] as const;

export const seoSchema = z.object({
  title: localizedTextSchema,
  description: localizedTextSchema,
  /** Public origin without a trailing slash, e.g. https://example.com; null until deployed. */
  siteUrl: z.string().url().refine((value) => !value.endsWith("/"), "siteUrl must not end with /").nullable(),
  alternateNames: z.array(z.string().trim().min(1)),
  keywords: z.array(z.string().min(1)).default([]),
  verification: z.object({ google: z.string().min(1).nullable(), yandex: z.string().min(1).nullable() }).default({ google: null, yandex: null }),
  pages: z.partialRecord(z.enum(seoPageKeys), localizedTextSchema).default({}),
});

export const settingsSchema = z.object({
  defaultLocale: localeSchema,
  locales: z.array(localeSchema),
  defaultTheme: z.enum(["dark", "light", "system"]),
  themes: z.array(z.enum(["dark", "light", "system"])),
  motion: z.enum(["minimal", "full"]),
  customCursor: z.boolean(),
  sound: z.literal(false),
  features: z.object({ creativeLab: z.boolean() }),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;

/** Technology name (as written in skills/projects JSON) → SVG file name in public/icons/tech. */
export const techIconsSchema = z.record(z.string().min(1), z.string().regex(/^[a-z0-9-]+$/));
