"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { path, type Lang } from "@/lib/i18n";

/**
 * Google Analytics 4 uz pristanak.
 *
 * Dok posjetitelj ne prihvati, ne učitava se nijedna Googleova skripta i ne
 * postavlja se nijedan kolačić. Izbor se pamti u localStorageu 12 mjeseci, a
 * poveznica u podnožju (CookieSettingsButton) ponovno otvara pitanje, pa se
 * pristanak može povući jednako lako kako je dan.
 */

const GA_ID = "G-K1HBHXS1Q4";
const STORAGE_KEY = "bizup-kolacici";
const OPEN_EVENT = "bizup:kolacici";
const MAX_AGE_MS = 365 * 24 * 60 * 60 * 1000;

type Choice = "granted" | "denied";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

function readChoice(): Choice | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const { choice, ts } = JSON.parse(raw) as { choice?: string; ts?: number };
    const fresh = typeof ts === "number" && Date.now() - ts < MAX_AGE_MS;
    return fresh && (choice === "granted" || choice === "denied") ? choice : null;
  } catch {
    return null;
  }
}

function saveChoice(choice: Choice) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ choice, ts: Date.now() }));
  } catch {
    /* privatni način rada: izbor vrijedi samo do zatvaranja kartice */
  }
}

let analyticsLoaded = false;

function loadAnalytics() {
  (window as unknown as Record<string, unknown>)[`ga-disable-${GA_ID}`] = false;
  if (analyticsLoaded) return;
  analyticsLoaded = true;

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    // gtag.js očekuje objekt `arguments`, a ne običan niz.
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer!.push(arguments);
  };
  window.gtag("js", new Date());
  window.gtag("config", GA_ID);

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.appendChild(script);
}

function stopAnalytics() {
  (window as unknown as Record<string, unknown>)[`ga-disable-${GA_ID}`] = true;

  const names = document.cookie
    .split(";")
    .map((c) => c.split("=")[0].trim())
    .filter((n) => n === "_ga" || n.startsWith("_ga_"));
  const host = window.location.hostname;
  const domains = [host, `.${host}`, `.${host.split(".").slice(-2).join(".")}`];
  for (const name of names) {
    for (const domain of domains) {
      document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; domain=${domain}`;
    }
    document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/`;
  }
}

const copy = {
  hr: {
    label: "Kolačići i mjerenje posjeta",
    text: "Posjete mjerimo Google Analyticsom, ali samo ako pristanete. Dok ne odlučite, ne postavljamo kolačiće i ne učitavamo ništa od Googlea.",
    more: "Izjava o privatnosti",
    accept: "Prihvaćam",
    decline: "Odbijam",
  },
  en: {
    label: "Cookies and visit measurement",
    text: "We measure visits with Google Analytics, but only if you agree. Until you decide, we set no cookies and load nothing from Google.",
    more: "Privacy policy",
    accept: "Accept",
    decline: "Decline",
  },
} satisfies Record<Lang, Record<string, string>>;

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

export default function CookieConsent({ lang }: { lang: Lang }) {
  const T = copy[lang];
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const choice = readChoice();
    if (choice === "granted") loadAnalytics();
    // Odgoda do sljedećeg okvira: prvo se iscrta stranica, pa tek onda pitanje.
    const timer = window.setTimeout(() => setOpen(choice === null), 600);
    const reopen = () => setOpen(true);
    window.addEventListener(OPEN_EVENT, reopen);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener(OPEN_EVENT, reopen);
    };
  }, []);

  if (!open) return null;

  const decide = (choice: Choice) => {
    saveChoice(choice);
    if (choice === "granted") loadAnalytics();
    else stopAnalytics();
    setOpen(false);
  };

  return (
    <section
      aria-label={T.label}
      className="fixed inset-x-3 bottom-3 z-[55] rounded-2xl border border-white/15 bg-[var(--ink)] p-6 text-white shadow-[0_20px_60px_-20px_rgba(0,0,0,0.6)] sm:inset-x-auto sm:bottom-6 sm:left-6 sm:max-w-[26rem]"
    >
      <p className="t-label text-white/55">{T.label}</p>
      <p className="mt-3 text-[0.9375rem] leading-relaxed text-white/85">
        {T.text}{" "}
        <Link
          href={path("privacy", lang)}
          className={`underline underline-offset-4 transition-colors duration-300 hover:text-[var(--red-on-dark)] ${focusRing}`}
        >
          {T.more}
        </Link>
      </p>
      <div className="mt-5 grid grid-cols-2 gap-3">
        <button
          type="button"
          onClick={() => decide("granted")}
          className={`rounded-full bg-white px-5 py-3 text-[0.9375rem] font-medium leading-none text-[var(--ink)] transition-colors duration-300 hover:bg-[var(--red)] hover:text-white ${focusRing}`}
        >
          {T.accept}
        </button>
        <button
          type="button"
          onClick={() => decide("denied")}
          className={`rounded-full border border-white/45 px-5 py-3 text-[0.9375rem] font-medium leading-none text-white transition-colors duration-300 hover:border-white hover:bg-white/10 ${focusRing}`}
        >
          {T.decline}
        </button>
      </div>
    </section>
  );
}

/** Poveznica za podnožje: ponovno otvara izbor kolačića. */
export function CookieSettingsButton({ label, className = "" }: { label: string; className?: string }) {
  return (
    <button type="button" onClick={() => window.dispatchEvent(new Event(OPEN_EVENT))} className={className}>
      {label}
    </button>
  );
}
