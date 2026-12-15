import type { Lang } from "@/lib/i18n";

/**
 * Kratki tekstovi sučelja koje dijeli više komponenti (oznake, aria-labele,
 * gumbi). Duži sadržaj stranica nalazi se uz same stranice.
 */
export const ui = {
  hr: {
    home: "Početna",
    breadcrumbs: "Putanja",
    contents: "Sadržaj",
    readMore: "Pročitaj više",
    readLess: "Prikaži manje",
    allSpecs: "Sve specifikacije",
    specLink: "Potpuni tehnički podaci na canon.hr",
    newTab: "(otvara se u novoj kartici)",
    showPhoto: (i: number, n: number) => `Prikaži fotografiju ${i} od ${n}`,
    requestQuote: "Zatražite ponudu",
    forPackage: "za paket",
    skip: "Preskoči na sadržaj",
    language: "Jezik",
    switchTo: "Prebaci na engleski",
    langName: "Hrvatski",
    other: "EN",
    current: "HR",
  },
  en: {
    home: "Home",
    breadcrumbs: "Breadcrumb",
    contents: "Contents",
    readMore: "Read more",
    readLess: "Show less",
    allSpecs: "All specifications",
    specLink: "Full technical data on canon.hr (in Croatian)",
    newTab: "(opens in a new tab)",
    showPhoto: (i: number, n: number) => `Show photo ${i} of ${n}`,
    requestQuote: "Request a quote",
    forPackage: "for the package",
    skip: "Skip to content",
    language: "Language",
    switchTo: "Switch to Croatian",
    langName: "English",
    other: "HR",
    current: "EN",
  },
} satisfies Record<Lang, Record<string, unknown>>;

/** 24 mjeseca / 24 months — padež ovisi o broju, pa ga drži jedno mjesto. */
export function months(lang: Lang, n: number): string {
  return lang === "en" ? `${n} months` : `${n} mjeseca`;
}

/** 240 € / €240 — iznos u eurima onako kako ga čitatelj jezika očekuje. */
export function euro(lang: Lang, n: number): string {
  return lang === "en" ? `€${n}` : `${n} €`;
}
