import type { BaseLocale, Locale } from './messages';

// Turkish and English are written by hand in the content files as { tr, en }
// pairs. The other site languages are translated from the English text: each
// lib/translations/<code>.json maps an English string to its translation. When a
// visitor picks one of those languages, loadLocale() downloads that file once
// and fills a <code> entry next to every { tr, en } pair in the registered
// content, so components keep reading copy[locale] as before. A string that is
// missing from the file falls back to English (run `npm run i18n:check`).

export type Dictionary = Record<string, string>;
export type ExtraLocale = Exclude<Locale, BaseLocale>;

const roots: object[] = [];
const loaded = new Set<Locale>(['tr', 'en']);
const applied = new Map<Locale, Dictionary>();
const pending = new Map<Locale, Promise<void>>();

const isPlainObject = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

/** The shape written in the source files: T with every per-language record reduced to { tr, en }. */
export type Source<T> = T extends string | number | boolean | null | undefined ? T
  : T extends readonly unknown[] ? { [K in keyof T]: Source<T[K]> }
  : string extends keyof T ? { [key: string]: Source<T[string & keyof T]> }
  : T extends Record<Locale, unknown> ? { [K in BaseLocale]: Source<T[K]> }
  : { [K in keyof T]: Source<T[K]> };

/** Marks content with { tr, en } pairs (at any depth) to be filled for the other languages. */
export function localized<T extends object>(content: Source<T>): T {
  roots.push(content);
  // Content from a page chunk can arrive after a language was loaded.
  applied.forEach((dict, locale) => fill(content, locale, dict, new Set()));
  return content as T;
}

function translate(value: unknown, dict: Dictionary): unknown {
  if (typeof value === 'string') return dict[value] ?? value;
  if (Array.isArray(value)) return value.map(item => translate(item, dict));
  // `id` values are anchors and keys, never visible text.
  if (isPlainObject(value)) return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, key === 'id' ? item : translate(item, dict)]));
  return value;
}

function fill(node: unknown, locale: Locale, dict: Dictionary, seen: Set<object>) {
  if (typeof node !== 'object' || node === null || seen.has(node)) return;
  seen.add(node);
  if (Array.isArray(node)) {
    node.forEach(item => fill(item, locale, dict, seen));
    return;
  }
  const record = node as Record<string, unknown>;
  if ('tr' in record && 'en' in record) {
    record[locale] = translate(record.en, dict);
    fill(record.tr, locale, dict, seen);
    fill(record.en, locale, dict, seen);
    return;
  }
  Object.values(record).forEach(item => fill(item, locale, dict, seen));
}

/** Applies a dictionary to all registered content. Exported for scripts/i18n-check.mjs. */
export function applyDictionary(locale: Locale, dict: Dictionary) {
  const seen = new Set<object>();
  roots.forEach(root => fill(root, locale, dict, seen));
  applied.set(locale, dict);
  loaded.add(locale);
}

const dictionaries: Record<ExtraLocale, () => Promise<{ default: Dictionary }>> = {
  de: () => import('./translations/de.json'),
  ru: () => import('./translations/ru.json'),
  ar: () => import('./translations/ar.json'),
  fr: () => import('./translations/fr.json'),
  es: () => import('./translations/es.json'),
};

export const isLoaded = (locale: Locale) => loaded.has(locale);

/** Downloads and applies a language once; resolves when copy[locale] is ready everywhere. */
export function loadLocale(locale: Locale): Promise<void> {
  if (loaded.has(locale)) return Promise.resolve();
  let job = pending.get(locale);
  if (!job) {
    job = dictionaries[locale as ExtraLocale]()
      .then(module => applyDictionary(locale, module.default))
      .finally(() => pending.delete(locale));
    pending.set(locale, job);
  }
  return job;
}

/** Collects every string under an `en` branch of the registered content (for the check script). */
export function englishStrings(): string[] {
  const found = new Set<string>();
  const seen = new Set<object>();
  const collect = (value: unknown) => {
    if (typeof value === 'string') found.add(value);
    else if (Array.isArray(value)) value.forEach(collect);
    else if (isPlainObject(value)) Object.entries(value).forEach(([key, item]) => key !== 'id' && collect(item));
  };
  const walk = (node: unknown) => {
    if (typeof node !== 'object' || node === null || seen.has(node)) return;
    seen.add(node);
    if (Array.isArray(node)) return node.forEach(walk);
    const record = node as Record<string, unknown>;
    if ('tr' in record && 'en' in record) {
      collect(record.en);
      walk(record.tr);
      return;
    }
    Object.values(record).forEach(walk);
  };
  roots.forEach(walk);
  return [...found];
}
