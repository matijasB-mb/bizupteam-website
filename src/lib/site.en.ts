/**
 * English counterpart of site.ts.
 *
 * Same exports, same shape — content.ts checks that at compile time, so a
 * field added to the Croatian file cannot be forgotten here. Anything that is
 * not language (phone numbers, addresses, ids, images, the OIB) is re-exported
 * from site.ts rather than copied, so there is only ever one of it.
 *
 * Rule from site.ts holds here too: nothing is invented. Every sentence below
 * is the Croatian one, translated.
 */

import type { RouteKey } from "./i18n";
import type { Paket, ClanTima, Ured } from "./site";
import { site as siteHr, tim as timHr, uredi as brojUredi } from "./site";

export {
  adresaLinije,
  adresaRedak,
  contact,
  heroMedia,
  images,
  iznos,
  paketiMjeseci,
} from "./site";

export const site = {
  ...siteHr,
  cities: "Osijek and Zagreb",
  tagline: "Telecommunications and office technology in one place.",
  description:
    "Biz Up Team: A1 partner for telecommunications services and Canon partner for renting and selling printers, scanners and cloud solutions for offices. Osijek and Zagreb.",
};

export const uredi: readonly Ured[] = brojUredi.map((u) =>
  u.id === "osijek" ? { ...u, label: "Osijek | headquarters" } : u,
);

export const nav: readonly { label: string; key: RouteKey; hash?: string }[] = [
  { label: "About us", key: "about" },
  { label: "Services", key: "services" },
  { label: "Pricing", key: "najam-printera", hash: "cjenik" },
  { label: "Why Biz Up", key: "why" },
  { label: "Team", key: "team" },
  { label: "Contact", key: "contact" },
];

export const a1 = {
  index: "01",
  kicker: "Contract partner",
  brand: "A1",
  title: "Telecommunications for business customers",
  lead: "As a contract partner of A1 we advise business customers and guide them through choosing telecommunications services, from the first needs assessment to the contract and support after it.",
  body: "We do not act as an operator. A1 is the service provider; our role is to help you choose what your company really needs, and to make sure you have someone to call afterwards.",
  items: [
    {
      title: "Business mobile telephony",
      text: "Choosing a tariff based on your team's actual usage, without packages nobody uses.",
    },
    {
      title: "Fixed telephony",
      text: "Business numbers and fixed lines matched to how your office really works.",
    },
    {
      title: "Internet and connectivity",
      text: "Business internet for an office, a branch or several locations.",
    },
    {
      title: "International communication",
      text: "Solutions for teams that regularly do business outside Croatia.",
    },
  ],
};

export const canon = {
  index: "02",
  kicker: "Authorised partner",
  brand: "Canon",
  title: "Rental and sale of office devices",
  lead: "We specialise in Canon printers, scanners and multifunction devices, to rent or to buy, with service, maintenance and automatic toner delivery.",
  body: "Renting means a predictable monthly cost instead of a large upfront investment, with a device that stays up to date and support included in the price.",
  pillars: [
    {
      title: "Automatic toner delivery",
      text: "Devices are connected to a system that monitors the print counter. Toner arrives before it runs out, with no ordering and no stock on the shelf.",
    },
    {
      title: "Service and maintenance",
      text: "Preventive maintenance and regular servicing that extend the life of the device and prevent bigger failures.",
    },
    {
      title: "Cloud and digitisation",
      text: "Scanning to the cloud and document archiving: paper that arrives in the office ends up as a file you can find.",
    },
  ],
  flow: [
    { step: "01", label: "Print", text: "The device works in your office." },
    { step: "02", label: "Scan", text: "Paper becomes a file." },
    { step: "03", label: "Digitise", text: "Recognised and sorted." },
    { step: "04", label: "Cloud", text: "Available from anywhere." },
    { step: "05", label: "Business", text: "You find it when you need it." },
  ],
};

export const paketiPdv = "All prices exclude VAT.";

export const paketiUvod =
  "Examples of predefined packages for black-and-white A4 printing, with monthly quantities. Prices exclude VAT on a 24-month contract, and for colour and A3 we prepare a tailored quote.";

export const paketi: readonly Paket[] = [
  {
    id: "studio",
    name: "Studio",
    blurb: "For smaller offices and occasional printing.",
    cijena: "€25",
    cijenaA1: "€19",
    uredaj: "Canon i-SENSYS X 1440i",
    ispisi: "500",
    skeniranja: "100",
    servis: "According to package",
    toner: "Included",
    dodatniIspis: "€0.015",
    dodatnoSkeniranje: "€0.001",
  },
  {
    id: "office",
    name: "Office",
    blurb: "For offices where printing happens every day.",
    cijena: "€35",
    cijenaA1: "€29",
    uredaj: "Canon i-SENSYS X 1440i",
    ispisi: "1,500",
    skeniranja: "500",
    servis: "According to package",
    toner: "Included",
    dodatniIspis: "€0.015",
    dodatnoSkeniranje: "€0.001",
  },
  {
    id: "business",
    name: "Business",
    badge: "Recommended choice",
    blurb: "Higher volume, more scanning.",
    cijena: "€55",
    cijenaA1: "€45",
    uredaj: "Canon imageRUNNER 1643i II",
    ispisi: "2,500",
    skeniranja: "1,250",
    servis: "Phone service within 8 h",
    toner: "Included",
    dodatniIspis: "€0.007",
    dodatnoSkeniranje: "€0.001",
    featured: true,
  },
  {
    id: "enterprise",
    name: "Enterprise",
    blurb: "For businesses where printing cannot stop.",
    cijena: "€75",
    cijenaA1: "€65",
    uredaj: "Canon imageRUNNER 1643i II",
    ispisi: "5,000",
    skeniranja: "Unlimited",
    servis: "Phone service within 4 h",
    toner: "Included",
    dodatniIspis: "€0.007",
    dodatnoSkeniranje: "According to package terms",
  },
];

export const paketRedci = [
  { k: "Device", get: (p: Paket) => p.uredaj },
  { k: "Included B/W prints", get: (p: Paket) => p.ispisi },
  { k: "Included scans", get: (p: Paket) => p.skeniranja },
  { k: "Service", get: (p: Paket) => p.servis },
  { k: "Toner", get: (p: Paket) => p.toner },
  { k: "Additional B/W print", get: (p: Paket) => p.dodatniIspis },
  { k: "Additional scan", get: (p: Paket) => p.dodatnoSkeniranje },
];

export const prednosti = [
  {
    index: "01",
    title: "One partner",
    text: "Telecommunications and office solutions in one place, with one cooperation agreement and one number to call.",
  },
  {
    index: "02",
    title: "Two locations",
    text: "Offices in Osijek and Zagreb cover both the east and the north-west of the country. We know the market you operate in and we come when you need us.",
  },
  {
    index: "03",
    title: "Fast support",
    text: "Expert advice when you need it, and service with an agreed response time rather than an open-ended one.",
  },
  {
    index: "04",
    title: "No complications",
    text: "Predictable monthly costs, automatic toner delivery and flexible cooperation models instead of long commitments.",
  },
];

/* Imena, brojevi i fotografije su isti; prevodi se samo funkcija. */
const uloge: Record<string, string> = { "Menadžer": "Manager", "Voditelj prodaje": "Head of Sales" };
export const tim: readonly ClanTima[] = timHr.map((c) => ({ ...c, role: uloge[c.role] ?? c.role }));
