/**
 * English counterpart of usluge.ts: the service catalogue and the five
 * devices.
 *
 * Only the words are translated. Images, Canon links, model names and every
 * number come from the Croatian file, so a device cannot end up with different
 * figures in two languages. The specification rows were read from Canon's
 * Croatian pages; the English here keeps Canon's own terminology (ppm, ipm,
 * dpi, A4R) and changes nothing but the language.
 */

import type { Grupa, Usluga, Uredaj, UslugaSlug } from "./usluge";
import { uredaji as uredajiHr, uslugaBySlug as bySlugHr } from "./usluge";

export const grupe: readonly { id: Grupa; label: string; opis: string }[] = [
  {
    id: "telekom",
    label: "Telecommunications",
    opis: "Advice and support as a contract partner of A1.",
  },
  {
    id: "canon",
    label: "Office technology",
    opis: "Canon printers and multifunction devices, to buy or to rent.",
  },
];

const hrSlugs: UslugaSlug[] = [
  "a1-telekomunikacije",
  "a3-kolor",
  "a3-monokromatski",
  "a4-kolor",
  "a4-monokromatski",
  "najam-printera",
];

type Prijevod = Pick<
  Usluga,
  | "nav"
  | "navOpis"
  | "breadcrumb"
  | "title"
  | "metaTitle"
  | "metaDescription"
  | "hero"
  | "heroLead"
  | "format"
  | "boja"
>;

const prijevod: Record<UslugaSlug, Prijevod> = {
  "a1-telekomunikacije": {
    nav: "A1 business services",
    navOpis: "Telecommunications for companies",
    breadcrumb: "A1 telecommunications",
    title: "A1 telecommunications",
    metaTitle: "A1 business services for companies",
    metaDescription:
      "Biz Up Team is a contract partner of A1. We advise business customers on choosing mobile and fixed telephony, internet and international communication.",
    hero: "Telecommunications, chosen for the job.",
    heroLead:
      "As a contract partner of A1 we guide companies through choosing telecommunications services, from the first needs assessment to support after the contract.",
    format: "Business customers",
    boja: "A1",
  },
  "a3-kolor": {
    nav: "A3 colour",
    navOpis: "Professional A3 colour printing",
    breadcrumb: "A3 colour",
    title: "A3 colour",
    metaTitle: "Canon A3 colour printers",
    metaDescription:
      "Canon A3 colour multifunction devices for professional office printing. Rental or purchase with service and support | Biz Up Team, Osijek and Zagreb.",
    hero: "Professional A3 colour printing.",
    heroLead:
      "Reliable solutions for high-quality, fast and efficient printing in everyday business.",
    format: "A3",
    boja: "Colour",
  },
  "a3-monokromatski": {
    nav: "A3 black-and-white",
    navOpis: "Reliable A3 black-and-white printing",
    breadcrumb: "A3 black-and-white",
    title: "A3 black-and-white",
    metaTitle: "Canon A3 black-and-white printers",
    metaDescription:
      "Canon A3 black-and-white multifunction devices for high daily print volumes. Service, toner and support | Biz Up Team, Osijek and Zagreb.",
    hero: "Fast. Reliable. Precise.",
    heroLead:
      "Professional black-and-white A3 printing for businesses where efficiency matters.",
    format: "A3",
    boja: "Black-and-white",
  },
  "a4-kolor": {
    nav: "A4 colour",
    navOpis: "Compact A4 colour printing solutions",
    breadcrumb: "A4 colour",
    title: "A4 colour",
    metaTitle: "Canon A4 colour printers",
    metaDescription:
      "Canon A4 colour multifunction devices for everyday office printing. A compact solution with service and support | Biz Up Team, Osijek and Zagreb.",
    hero: "Colour that looks professional.",
    heroLead: "Compact and efficient solutions for everyday office printing.",
    format: "A4",
    boja: "Colour",
  },
  "a4-monokromatski": {
    nav: "A4 black-and-white",
    navOpis: "Efficient A4 black-and-white printing",
    breadcrumb: "A4 black-and-white",
    title: "A4 black-and-white",
    metaTitle: "Canon A4 black-and-white printers",
    metaDescription:
      "Canon A4 black-and-white devices for everyday business needs. Simple, fast and reliable | Biz Up Team, Osijek and Zagreb.",
    hero: "Simple. Fast. Reliable.",
    heroLead: "Black-and-white printing for everyday business needs.",
    format: "A4",
    boja: "Black-and-white",
  },
  "najam-printera": {
    nav: "Printer rental",
    navOpis: "A flexible solution for business printing",
    breadcrumb: "Printer rental",
    title: "Printer rental",
    metaTitle: "Business printer rental, Osijek and Zagreb",
    metaDescription:
      "Rent Canon printers without a large upfront investment. Device, service and consumables as agreed | Biz Up Team, Osijek and Zagreb.",
    hero: "A printer without a large upfront investment.",
    heroLead:
      "Choose the device that fits your business and we will take care of the rest.",
    format: "A3 and A4",
    boja: "Colour and black-and-white",
  },
};

export const usluge: readonly Usluga[] = hrSlugs.map((slug) => ({
  ...(bySlugHr(slug) as Usluga),
  ...prijevod[slug],
}));

export function uslugaBySlug(slug: string): Usluga | undefined {
  return usluge.find((u) => u.slug === slug);
}

export function uslugeUGrupi(grupa: Grupa): readonly Usluga[] {
  return usluge.filter((u) => u.grupa === grupa);
}

/* ── Uređaji ──────────────────────────────────────────────────────────── */

type UredajTekst = Pick<Uredaj, "opis" | "istaknuto" | "spec">;

const uredajText: Record<string, UredajTekst> = {
  "irdx-c3926i": {
    opis: "A3 colour multifunction device from the C3900 series. Built around working with the cloud and sharing documents within a team: it prints, copies, scans and sends from one housing.",
    istaknuto: [
      "26 ppm colour and black-and-white print (A4)",
      "270 ipm double-sided scanning",
      "10.1-inch colour touchscreen",
      "Up to 2,300 sheets of paper capacity",
    ],
    spec: [
      { k: "Device type", v: "A3 colour laser multifunction device" },
      { k: "Main functions", v: "Print, copy, scan, send, store and optional fax" },
      { k: "Print speed", v: "Up to 26 ppm (A4), up to 15 ppm (A3), up to 20 ppm (A4R)" },
      { k: "Print resolution", v: "1200 × 600 dpi, 1200 × 1200 dpi (half speed)" },
      { k: "Scan speed", v: "Up to 270 ipm double-sided (300 × 300 dpi, send)" },
      { k: "Paper input capacity", v: "1,200 sheets standard, 2,300 sheets maximum" },
      { k: "Paper output capacity", v: "250 sheets standard, 3,450 sheets maximum" },
      { k: "Control panel", v: "10.1-inch TFT LCD WSVGA colour touchscreen" },
      { k: "Connectivity", v: "1000Base-T / 100Base-TX / 10Base-T, optional wireless LAN" },
      { k: "First copy time", v: "Approx. 6.1 s or less" },
    ],
  },
  "ir-2930i": {
    opis: "A3 black-and-white multifunction device from the 2900 series. Made for offices where printing happens every day and downtime costs more than the device.",
    istaknuto: [
      "30 ppm black-and-white print (A4)",
      "15 ppm at full A3 size",
      "7-inch colour touchscreen",
      "Up to 2,300 sheets of paper capacity",
    ],
    spec: [
      { k: "Device type", v: "A3 monochrome laser multifunction device" },
      { k: "Main functions", v: "Print, copy, scan, send and optional fax" },
      { k: "Print speed", v: "Up to 30 ppm (A4), up to 15 ppm (A3), up to 20 ppm (A4R)" },
      { k: "Print resolution", v: "Up to 1200 × 1200 dpi" },
      { k: "Scan speed", v: "35/25 ipm single-sided (300 × 300 dpi, send)" },
      { k: "Paper input capacity", v: "1,200 sheets standard, 2,300 sheets maximum" },
      { k: "Paper output capacity", v: "250 sheets standard, 645 sheets maximum" },
      { k: "Control panel", v: "7-inch TFT LCD WVGA colour touchscreen" },
      { k: "Connectivity", v: "1000Base-T / 100Base-TX / 10Base-T, wireless LAN, direct Wi-Fi connection" },
    ],
  },
  "ir-c1533if": {
    opis: "A compact A4 colour multifunction device. It fits on a cabinet, connects to your existing network and carries the colour printing of a whole smaller office.",
    istaknuto: [
      "33 ppm colour and black-and-white",
      "Print, copy, scan and fax",
      "7-inch colour touchscreen",
      "Up to 2,300 sheets of paper capacity",
    ],
    spec: [
      { k: "Device type", v: "A4 colour laser multifunction device" },
      { k: "Main functions", v: "Print, copy, scan, send and fax" },
      { k: "Print speed", v: "Up to 33/33 ppm (A4R), colour and black-and-white" },
      { k: "Print resolution", v: "Up to 1200 × 1200 dpi" },
      { k: "Scan speed", v: "95 ipm single-sided (300 dpi, send)" },
      { k: "Paper input capacity", v: "650 sheets standard, 2,300 sheets maximum" },
      { k: "Paper output capacity", v: "200 sheets" },
      { k: "Control panel", v: "17.8 cm (7-inch) TFT WVGA LCD colour touch panel" },
      { k: "Connectivity", v: "1000Base-T / 100Base-TX / 10Base-T, wireless LAN" },
    ],
  },
  "ir-1643i": {
    opis: "The device we offer in all rental packages. Fast, proven in use and easy to maintain: the workhorse of everyday office printing.",
    istaknuto: [
      "43 ppm single-sided (A4)",
      "36 ppm double-sided (A4)",
      "5-inch colour touchscreen",
      "Up to 2,300 sheets of paper capacity",
    ],
    spec: [
      { k: "Device type", v: "Monochrome laser multifunction device" },
      { k: "Main functions", v: "Print, copy, scan and send" },
      { k: "Print speed", v: "Single-sided up to 43 ppm, double-sided up to 36 ppm (A4)" },
      { k: "Print resolution", v: "Up to 1200 × 1200 dpi" },
      { k: "Scan speed", v: "38 ipm single-sided, 70 ipm double-sided (black-and-white)" },
      { k: "Paper input capacity", v: "650 sheets standard, 2,300 sheets maximum" },
      { k: "Paper output capacity", v: "150 sheets" },
      { k: "Control panel", v: "12.7 cm (5-inch) TFT LCD WVGA colour touch panel" },
      { k: "Connectivity", v: "1000Base-T / 100Base-TX / 10Base-T, wireless LAN, direct Wi-Fi connection" },
    ],
  },
  "isensys-1440i": {
    opis: "A more compact A4 black-and-white multifunction device for workstations and smaller offices that do not need the full volume of a larger model.",
    istaknuto: [
      "40 ppm single-sided (A4)",
      "50 ipm scanning",
      "12.7 cm colour touchscreen",
      "Print, copy and scan",
    ],
    spec: [
      { k: "Device type", v: "Monochrome laser all-in-one device" },
      { k: "Print speed", v: "Single-sided up to 40 ppm (A4), double-sided up to 33.6 ipm" },
      { k: "Print resolution", v: "Up to 1200 × 1200 dpi" },
      { k: "Scan speed", v: "50 ipm single-sided, 100 ipm double-sided (300 × 300 dpi)" },
      { k: "Control panel", v: "12.7 cm diagonal LCD colour touchscreen" },
    ],
  },
};

export const uredaji = Object.fromEntries(
  Object.entries(uredajiHr).map(([slug, lista]) => [
    slug,
    lista.map((d) => ({ ...d, ...uredajText[d.id] })),
  ]),
) as unknown as typeof uredajiHr;

export const custom = {
  label: "Custom solutions",
  naslov: "Don't see what you're looking for?",
  tekst:
    "The devices above are what we offer as standard. If your business needs something different (another format, higher volume, more devices across several locations or a special way of working with documents), we put together a solution to fit.",
  kratko:
    "This is our standard range. For different needs we build a tailored solution.",
  cta: "Tell us what you need",
};
