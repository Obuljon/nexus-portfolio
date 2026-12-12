import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const locales = ["en", "ru", "uz"];
const dataFiles = ["certificates", "education", "experience", "languages", "profile", "projects", "seo", "settings", "skills", "socials"];

async function readJson(relativePath) {
  const absolutePath = path.join(root, relativePath);
  let source;
  try {
    source = await readFile(absolutePath, "utf8");
  } catch (error) {
    throw new Error(`Missing ${relativePath}: ${error.message}`);
  }
  try {
    return JSON.parse(source);
  } catch (error) {
    throw new Error(`Invalid JSON in ${relativePath}: ${error.message}`);
  }
}

function localized(value, label) {
  if (!value || typeof value !== "object" || locales.some((locale) => typeof value[locale] !== "string")) {
    throw new Error(`${label} must contain string values for en, ru, and uz`);
  }
}

const data = Object.fromEntries(await Promise.all(dataFiles.map(async (name) => [name, await readJson(`src/data/${name}.json`)])));
localized(data.profile.role, "profile.role");
localized(data.profile.location, "profile.location");
localized(data.profile.bio, "profile.bio");
for (const [index, project] of data.projects.entries()) { localized(project.title, `projects[${index}].title`); localized(project.description, `projects[${index}].description`); if (!Array.isArray(project.highlights)) throw new Error(`projects[${index}].highlights must be an array`); project.highlights.forEach((item, i) => localized(item, `projects[${index}].highlights[${i}]`)); if (!["core", "lattice", "rings", "crystal", "helix"].includes(project.artwork)) throw new Error(`projects[${index}].artwork is invalid`); }
for (const [index, group] of data.skills.entries()) localized(group.title, `skills[${index}].title`);
for (const [index, item] of data.experience.entries()) { localized(item.role, `experience[${index}].role`); localized(item.description, `experience[${index}].description`); }
for (const [index, item] of data.education.entries()) { localized(item.title, `education[${index}].title`); if (item.status) localized(item.status, `education[${index}].status`); }
for (const [index, item] of data.languages.entries()) { localized(item.name, `languages[${index}].name`); localized(item.level, `languages[${index}].level`); }
localized(data.seo.title, "seo.title");
localized(data.seo.description, "seo.description");
if (typeof data.settings.features?.creativeLab !== "boolean") throw new Error("settings.features.creativeLab must be boolean");

const techIcons = await readJson("src/data/tech-icons.json");
const { access } = await import("node:fs/promises");
for (const [name, file] of Object.entries(techIcons)) {
  if (!/^[a-z0-9-]+$/.test(file)) throw new Error(`tech-icons["${name}"] has an invalid file name`);
  await access(path.join(root, "public/icons/tech", `${file}.svg`)).catch(() => { throw new Error(`tech-icons["${name}"]: public/icons/tech/${file}.svg is missing`); });
}

const dictionaries = await Promise.all(locales.map(async (locale) => [locale, await readJson(`src/locales/${locale}.json`)]));
const dictionaryKeys = JSON.stringify(Object.keys(dictionaries[0][1]).sort());
for (const [locale, dictionary] of dictionaries) {
  if (JSON.stringify(Object.keys(dictionary).sort()) !== dictionaryKeys) throw new Error(`Locale dictionary ${locale} does not match the English key set`);
}

console.log(`Validated ${dataFiles.length} data JSON files, ${Object.keys(techIcons).length} technology logos, and ${locales.length} locale dictionaries.`);
