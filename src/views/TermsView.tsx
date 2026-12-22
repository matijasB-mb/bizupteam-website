import Link from "next/link";
import PageHero from "@/components/ui/PageHero";
import PravniTekst, { type Tocka } from "@/components/ui/PravniTekst";
import { getSite } from "@/lib/content";
import { path, type Lang } from "@/lib/i18n";
import { contact } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";

const A =
  "underline underline-offset-4 transition-colors duration-300 hover:text-[var(--red-on-light)]";

const copy = {
  hr: {
    meta: {
      title: "Uvjeti korištenja",
      description:
        "Uvjeti korištenja web stranice Biz Up Team d.o.o.: što sadržaj stranice jest, a što nije, kako se koriste cijene i podaci o uređajima te na koga se obratiti.",
      ogDescription: "Uvjeti korištenja web stranice Biz Up Team d.o.o.",
    },
    updated: "26. listopada 2026.",
    updatedLabel: "Ažurirano",
    crumb: "Uvjeti korištenja",
    title: "Uvjeti korištenja",
    lead: "Ova stranica predstavlja naše usluge i omogućuje vam da nas kontaktirate. Ništa se na njoj ne kupuje i ništa se klikom ne ugovara.",
    note: "",
  },
  en: {
    meta: {
      title: "Terms of use",
      description:
        "Terms of use of the Biz Up Team d.o.o. website: what the content of the site is and is not, how prices and device data are to be used, and whom to contact.",
      ogDescription: "Terms of use of the Biz Up Team d.o.o. website.",
    },
    updated: "26 October 2026",
    updatedLabel: "Updated",
    crumb: "Terms of use",
    title: "Terms of use",
    lead: "This website presents our services and lets you contact us. Nothing on it is bought and nothing is contracted by a click.",
    note: "This is a translation of the Croatian original. If the two versions differ, the Croatian version prevails.",
  },
};

export const termsMeta = (lang: Lang) => pageMetadata({ lang, key: "terms", ...copy[lang].meta });

/* Ovo su uvjeti korištenja STRANICE. Opći uvjeti poslovanja — za najam,
   kupnju i servis — poseban su dokument i nisu ovdje; točka 02 to i kaže
   naglas, jer bi suprotno moglo navesti nekoga da misli da je ugovor već
   sklopljen klikom. */
export default function TermsView({ lang }: { lang: Lang }) {
  const T = copy[lang];
  const { site, uredi } = getSite(lang);
  const hq = uredi.find((u) => u.hq)!;

  const tocke: Tocka[] =
    lang === "hr"
      ? [
          {
            id: "opcenito",
            n: "01",
            naslov: "Tko upravlja ovom stranicom",
            sadrzaj: (
              <>
                <p className="t-body mt-5">
                  Ovom stranicom upravlja <strong>{site.legalName}</strong>, {hq.street}, {hq.cityLine}, OIB{" "}
                  {site.oib}.
                </p>
                <p className="t-body mt-4">
                  Korištenjem stranice prihvaćate ove uvjete. Ako se s njima ne slažete, molimo vas da stranicu ne
                  koristite.
                </p>
                <p className="t-body mt-4">
                  Za sva pitanja javite se na <a href={contact.emailHref} className={A}>{contact.email}</a> ili na{" "}
                  {contact.phone}.
                </p>
              </>
            ),
          },
          {
            id: "svrha",
            n: "02",
            naslov: "Što ova stranica jest, a što nije",
            sadrzaj: (
              <>
                <p className="t-body mt-5">
                  Stranica je <strong>informativna</strong>. Predstavlja usluge koje nudimo poslovnim korisnicima i
                  omogućuje vam da nas kontaktirate. Na njoj se ne može ništa kupiti, naručiti ni ugovoriti: nema
                  košarice, nema plaćanja i nema sklapanja ugovora na daljinu.
                </p>
                <p className="t-body mt-4">
                  Sadržaj stranice <strong>nije obvezujuća ponuda</strong> u smislu Zakona o obveznim odnosima, nego
                  poziv da nam se javite. Ugovorni odnos nastaje tek pisanom ponudom i njezinim prihvatom, a prava i
                  obveze iz najma, kupnje i servisa uređuju se posebnim ugovorom i općim uvjetima poslovanja, koji
                  nisu dio ove stranice.
                </p>
                <p className="t-body mt-4">Slanjem obrasca ne preuzimate nikakvu obvezu, a ni mi: upit je upit.</p>
              </>
            ),
          },
          {
            id: "cijene",
            n: "03",
            naslov: "Cijene i podaci o uređajima",
            sadrzaj: (
              <>
                <p className="t-body mt-5">
                  Cijene paketa najma navedene na stranici su <strong>primjer unaprijed definiranih paketa</strong> i
                  služe za usporedbu. Konačna cijena ovisi o broju uređaja, stvarnom opsegu ispisa i trajanju suradnje
                  te se potvrđuje u pisanoj ponudi.
                </p>
                <p className="t-body mt-4">
                  Sve navedene cijene su <strong>bez PDV-a</strong>; PDV se obračunava dodatno. Cijene paketa vrijede
                  za ugovorno razdoblje od 24 mjeseca.
                </p>
                <p className="t-body mt-4">
                  Tehničke specifikacije uređaja preuzete su iz službene dokumentacije proizvođača. Proizvođač ih može
                  promijeniti bez prethodne najave, pa prije narudžbe uvijek vrijedi podatak iz naše pisane ponude.
                  Dostupnost pojedinog modela ovisi o stanju na tržištu.
                </p>
                <p className="t-body mt-4">
                  Fotografije uređaja su ilustrativne. Isporučena oprema može se razlikovati po dodacima i
                  konfiguraciji.
                </p>
              </>
            ),
          },
          {
            id: "vlasnistvo",
            n: "04",
            naslov: "Autorska prava i znakovi",
            sadrzaj: (
              <>
                <p className="t-body mt-5">
                  Tekstovi, raspored, grafika i programski kod ove stranice vlasništvo su {site.legalName} i zaštićeni
                  su propisima o autorskom pravu. Možete ih slobodno čitati, ispisati i podijeliti poveznicu. Za
                  preuzimanje, umnožavanje ili objavu sadržaja u komercijalne svrhe potrebno je naše pisano dopuštenje.
                </p>
                <p className="t-body mt-4">
                  <strong>A1</strong> i <strong>Canon</strong> zaštitni su znakovi svojih vlasnika. Biz Up Team
                  njihov je partner i koristi te znakove isključivo radi označavanja usluga i opreme koje posreduje.
                  Ova stranica nije službena stranica A1-a ni Canona i oni ne odgovaraju za njezin sadržaj.
                </p>
              </>
            ),
          },
          {
            id: "poveznice",
            n: "05",
            naslov: "Poveznice na druge stranice",
            sadrzaj: (
              <p className="t-body mt-5">
                Na pojedinim mjestima upućujemo na stranice proizvođača, prije svega na službene tehničke
                specifikacije. Te stranice nisu pod našom kontrolom i ne odgovaramo za njihov sadržaj, dostupnost ni
                za način na koji one postupaju s vašim podacima. Otvaranjem takve poveznice napuštate ovu stranicu.
              </p>
            ),
          },
          {
            id: "odgovornost",
            n: "06",
            naslov: "Dostupnost i odgovornost",
            sadrzaj: (
              <>
                <p className="t-body mt-5">
                  Trudimo se da podaci na stranici budu točni i ažurni, ali ne jamčimo da su u svakom trenutku
                  potpuni ni da stranica radi bez prekida. Održavanje, kvar na poslužitelju ili smetnja kod davatelja
                  usluge mogu je privremeno učiniti nedostupnom.
                </p>
                <p className="t-body mt-4">
                  Ne odgovaramo za štetu nastalu oslanjanjem na informativni sadržaj stranice bez prethodne pisane
                  ponude s naše strane. Ovo ograničenje ne isključuje odgovornost koja se prema propisima ne može
                  isključiti.
                </p>
              </>
            ),
          },
          {
            id: "podaci",
            n: "07",
            naslov: "Osobni podaci",
            sadrzaj: (
              <p className="t-body mt-5">
                Podatke koje pošaljete kroz kontakt obrazac koristimo isključivo za odgovor na vaš upit. Što se točno
                prikuplja, koliko se čuva, tko mu još ima pristup i koja su vaša prava: sve stoji u{" "}
                <Link href={path("privacy", lang)} className={A}>Izjavi o privatnosti</Link>. Mjerenje posjeta Google
                Analyticsom uključujemo samo uz vaš pristanak.
              </p>
            ),
          },
          {
            id: "pravo",
            n: "08",
            naslov: "Mjerodavno pravo",
            sadrzaj: (
              <p className="t-body mt-5">
                Na ove uvjete i na korištenje stranice primjenjuje se pravo Republike Hrvatske. Sporove ćemo nastojati
                riješiti dogovorom, a ako to ne uspije, nadležan je stvarno nadležan sud u Republici Hrvatskoj.
              </p>
            ),
          },
          {
            id: "izmjene",
            n: "09",
            naslov: "Izmjene uvjeta",
            sadrzaj: (
              <p className="t-body mt-5">
                Uvjete možemo izmijeniti kada se promijeni sadržaj ili način rada stranice. Izmijenjena verzija vrijedi
                od objave na ovoj adresi, a datum zadnje izmjene stoji na vrhu stranice. Zadnja izmjena: {T.updated}
              </p>
            ),
          },
        ]
      : [
          {
            id: "opcenito",
            n: "01",
            naslov: "Who runs this website",
            sadrzaj: (
              <>
                <p className="t-body mt-5">
                  This website is operated by <strong>{site.legalName}</strong>, {hq.street}, {hq.cityLine}, Croatia,
                  OIB (tax number) {site.oib}.
                </p>
                <p className="t-body mt-4">
                  By using the website you accept these terms. If you do not agree with them, please do not use the
                  website.
                </p>
                <p className="t-body mt-4">
                  For any question, contact us at <a href={contact.emailHref} className={A}>{contact.email}</a> or on{" "}
                  {contact.phone}.
                </p>
              </>
            ),
          },
          {
            id: "svrha",
            n: "02",
            naslov: "What this website is, and what it is not",
            sadrzaj: (
              <>
                <p className="t-body mt-5">
                  The website is <strong>informational</strong>. It presents the services we offer to business
                  customers and lets you contact us. Nothing can be bought, ordered or contracted on it: there is no
                  basket, no payment and no conclusion of distance contracts.
                </p>
                <p className="t-body mt-4">
                  The content of the website is <strong>not a binding offer</strong> within the meaning of the Croatian
                  Obligations Act, but an invitation to get in touch. A contractual relationship arises only through a
                  written quote and its acceptance, and the rights and obligations arising from rental, purchase and
                  service are governed by a separate contract and general terms of business, which are not part of this
                  website.
                </p>
                <p className="t-body mt-4">
                  By sending the form you take on no obligation, and neither do we: an enquiry is an enquiry.
                </p>
              </>
            ),
          },
          {
            id: "cijene",
            n: "03",
            naslov: "Prices and device data",
            sadrzaj: (
              <>
                <p className="t-body mt-5">
                  The rental package prices shown on the website are <strong>examples of predefined packages</strong>{" "}
                  and serve for comparison. The final price depends on the number of devices, the actual print volume
                  and the duration of the cooperation, and is confirmed in a written quote.
                </p>
                <p className="t-body mt-4">
                  All prices shown are <strong>exclusive of VAT</strong>; VAT is charged in addition. The package prices
                  apply for a contract term of 24 months.
                </p>
                <p className="t-body mt-4">
                  Technical specifications of the devices are taken from the manufacturer&apos;s official
                  documentation. The manufacturer may change them without notice, so before an order the figure in our
                  written quote always applies. Availability of a particular model depends on market conditions.
                </p>
                <p className="t-body mt-4">
                  Photographs of the devices are illustrative. The equipment delivered may differ in accessories and
                  configuration.
                </p>
              </>
            ),
          },
          {
            id: "vlasnistvo",
            n: "04",
            naslov: "Copyright and trademarks",
            sadrzaj: (
              <>
                <p className="t-body mt-5">
                  The texts, layout, graphics and program code of this website are the property of {site.legalName} and
                  are protected by copyright law. You are free to read them, print them and share a link. Downloading,
                  copying or publishing the content for commercial purposes requires our written permission.
                </p>
                <p className="t-body mt-4">
                  <strong>A1</strong> and <strong>Canon</strong> are trademarks of their owners. Biz Up Team is their
                  partner and uses those marks only to identify the services and equipment it mediates. This website is
                  not the official website of A1 or Canon and they are not responsible for its content.
                </p>
              </>
            ),
          },
          {
            id: "poveznice",
            n: "05",
            naslov: "Links to other websites",
            sadrzaj: (
              <p className="t-body mt-5">
                In places we refer to manufacturers&apos; websites, above all to the official technical specifications.
                Those websites are not under our control and we are not responsible for their content, their
                availability or the way they handle your data. By opening such a link you leave this website.
              </p>
            ),
          },
          {
            id: "odgovornost",
            n: "06",
            naslov: "Availability and liability",
            sadrzaj: (
              <>
                <p className="t-body mt-5">
                  We try to keep the information on the website accurate and up to date, but we do not guarantee that
                  it is complete at every moment or that the website runs without interruption. Maintenance, a server
                  fault or a disturbance at the service provider may make it temporarily unavailable.
                </p>
                <p className="t-body mt-4">
                  We are not liable for damage arising from reliance on the informational content of the website
                  without a prior written quote from us. This limitation does not exclude liability that cannot be
                  excluded under the regulations.
                </p>
              </>
            ),
          },
          {
            id: "podaci",
            n: "07",
            naslov: "Personal data",
            sadrzaj: (
              <p className="t-body mt-5">
                We use the data you send through the contact form only to reply to your enquiry. What exactly is
                collected, how long it is kept, who else has access to it and what your rights are: it is all in the{" "}
                <Link href={path("privacy", lang)} className={A}>Privacy policy</Link>. We turn on visit measurement with
                Google Analytics only with your consent.
              </p>
            ),
          },
          {
            id: "pravo",
            n: "08",
            naslov: "Governing law",
            sadrzaj: (
              <p className="t-body mt-5">
                These terms and the use of the website are governed by the law of the Republic of Croatia. We will try
                to resolve disputes by agreement, and if that fails, the court with subject-matter jurisdiction in the
                Republic of Croatia has jurisdiction.
              </p>
            ),
          },
          {
            id: "izmjene",
            n: "09",
            naslov: "Changes to the terms",
            sadrzaj: (
              <p className="t-body mt-5">
                We may change the terms when the content or the way the website works changes. The changed version
                applies from its publication at this address, and the date of the last change is stated at the top of
                the page. Last change: {T.updated}
              </p>
            ),
          },
        ];

  return (
    <>
      <PageHero
        lang={lang}
        crumbs={[{ label: T.crumb }]}
        eyebrow={`${T.updatedLabel} ${T.updated}`}
        title={T.title}
        lead={T.lead}
      />

      <PravniTekst lang={lang} tocke={tocke} note={T.note} />
    </>
  );
}
