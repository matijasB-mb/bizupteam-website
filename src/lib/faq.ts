/**
 * Često postavljana pitanja o najmu.
 *
 * Svaki odgovor sastavljen je isključivo od podataka koji već stoje na
 * stranici (paketi, uređaji, uredi) — ništa novo se ne obećava. Isti popis
 * hrani i vidljivi blok na stranici i FAQPage strukturirane podatke; Google
 * traži da se oznaka podudara s onim što posjetitelj vidi.
 */

import { getSite, getUsluge } from "@/lib/content";
import type { Lang } from "@/lib/i18n";
import { paketiMjeseci } from "@/lib/site";
import { months } from "@/lib/text";

type Qa = { q: string; a: string };

/**
 * Isti popis hrani vidljivi blok i FAQPage strukturirane podatke, na oba
 * jezika. Odgovori se slažu iz podataka, pa se ne mogu razići s tablicom.
 */
export function getFaq(lang: Lang): readonly Qa[] {
  const { paketi, uredi } = getSite(lang);
  const { uredaji } = getUsluge(lang);
  const nazivi = Object.values(uredaji).flat().map((u) => u.serija);

  const low = paketi[0];
  const large = paketi[paketi.length - 1];
  const mid = paketi.find((p) => p.featured);
  const razdoblje = months(lang, paketiMjeseci);

  if (lang === "en") {
    const strip = (t: string) => t.replace("Phone service ", "");
    return [
      {
        q: "What is included in the monthly rental package?",
        a: `Every package includes the device, toner and a set number of black-and-white prints and scans per month. Service depends on the package${
          mid ? `: the ${mid.name} package has phone service ${strip(mid.servis)}` : ""
        }${large ? `, and the ${large.name} package ${strip(large.servis)}` : ""}.`,
      },
      {
        q: "How much does printer rental cost?",
        a: `Examples of predefined packages start at ${low.cijena} per month (${low.name}) and go up to ${large.cijena} per month (${large.name}); for A1 customers from ${low.cijenaA1} to ${large.cijenaA1}. Prices exclude VAT and apply for a contract term of ${razdoblje}. The final price depends on the number of devices and the print volume, and is confirmed in a written quote.`,
      },
      {
        q: "What if I print more than the included quantity?",
        a: `Additional black-and-white prints above the included quantity are charged at ${paketi[0].dodatniIspis} in the ${paketi[0].name} and ${paketi[1].name} packages, and ${paketi[2].dodatniIspis} in the ${paketi[2].name} and ${paketi[3].name} packages. Additional scanning is ${paketi[0].dodatnoSkeniranje} in the ${paketi[0].name}, ${paketi[1].name} and ${paketi[2].name} packages; the ${large.name} package follows its own terms.`,
      },
      {
        q: "Which Canon devices do you offer?",
        a: `The range includes ${nazivi.join(", ")}. If you need something that is not on the list, get in touch: we also offer tailored solutions.`,
      },
      {
        q: "Do you work with private individuals?",
        a: "No. Biz Up Team works exclusively with business customers.",
      },
      {
        q: "Where are you located?",
        a: `We have two offices: ${uredi.map((u) => `${u.city} (${u.street}${u.hq ? ", headquarters" : ""})`).join(" and ")}.`,
      },
    ];
  }

  return [
    {
      q: "Što je uključeno u mjesečni paket najma?",
      a: `U svakom paketu uključeni su uređaj, toner te određen broj crno-bijelih ispisa i skeniranja mjesečno. Servis ovisi o paketu${
        mid ? `: u paketu ${mid.name} telefonski servis ${mid.servis.replace("Telefonski servis ", "")}` : ""
      }${large ? `, a u paketu ${large.name} ${large.servis.replace("Telefonski servis ", "")}` : ""}.`,
    },
    {
      q: "Koliko košta najam printera?",
      a: `Primjeri unaprijed definiranih paketa kreću od ${low.cijena} mjesečno (${low.name}) do ${large.cijena} mjesečno (${large.name}), a za korisnike A1-a od ${low.cijenaA1} do ${large.cijenaA1}. Cijene su bez PDV-a i vrijede za ugovorno razdoblje od ${razdoblje}. Konačna cijena ovisi o broju uređaja i opsegu ispisa te se potvrđuje u pisanoj ponudi.`,
    },
    {
      q: "Što ako ispišem više od uključene količine?",
      a: `Dodatni crno-bijeli ispis iznad uključene količine naplaćuje se ${paketi[0].dodatniIspis} u paketima ${paketi[0].name} i ${paketi[1].name}, a ${paketi[2].dodatniIspis} u paketima ${paketi[2].name} i ${paketi[3].name}. Dodatno skeniranje iznosi ${paketi[0].dodatnoSkeniranje} u paketima ${paketi[0].name}, ${paketi[1].name} i ${paketi[2].name}; za paket ${large.name} vrijede uvjeti paketa.`,
    },
    {
      q: "Koje Canon uređaje nudite?",
      a: `U ponudi su ${nazivi.join(", ")}. Ako vam treba nešto što nije na popisu, javite se: nudimo i prilagođena rješenja.`,
    },
    {
      q: "Radite li s privatnim osobama?",
      a: "Ne. Biz Up Team posluje isključivo s poslovnim korisnicima.",
    },
    {
      q: "Gdje se nalazite?",
      a: `Imamo dva ureda: ${uredi.map((u) => `${u.city} (${u.street}${u.hq ? ", sjedište" : ""})`).join(" i ")}.`,
    },
  ];
}
