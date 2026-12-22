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
      title: "Izjava o privatnosti",
      description:
        "Kako Biz Up Team d.o.o. postupa s osobnim podacima poslanima putem ove stranice: što se prikuplja, zašto, koliko se čuva i koja su vaša prava.",
      ogDescription: "Kako postupamo s podacima poslanima putem ove stranice.",
    },
    updated: "22. prosinca 2026.",
    updatedLabel: "Ažurirano",
    crumb: "Izjava o privatnosti",
    title: "Izjava o privatnosti",
    lead: "Ova stranica prikuplja ono što joj pošaljete kroz obrazac. Mjerenje posjeta Google Analyticsom uključujemo samo ako to dopustite. Nema oglasnih mreža.",
    note: "",
  },
  en: {
    meta: {
      title: "Privacy policy",
      description:
        "How Biz Up Team d.o.o. handles personal data sent through this website: what is collected, why, how long it is kept and what your rights are.",
      ogDescription: "How we handle data sent through this website.",
    },
    updated: "22 December 2026",
    updatedLabel: "Updated",
    crumb: "Privacy policy",
    title: "Privacy policy",
    lead: "This website collects what you send it through the form. We turn on visit measurement with Google Analytics only if you allow it. There are no advertising networks.",
    note: "This is a translation of the Croatian original. If the two versions differ, the Croatian version prevails.",
  },
};

export const privacyMeta = (lang: Lang) => ({
  ...pageMetadata({ lang, key: "privacy", ...copy[lang].meta }),
  robots: { index: true, follow: true },
});

export default function PrivacyView({ lang }: { lang: Lang }) {
  const T = copy[lang];
  const { site, uredi } = getSite(lang);
  const hq = uredi.find((u) => u.hq)!;
  const hr = lang === "hr";

  const fields: readonly [string, string][] = hr
    ? [
        ["Ime i prezime", "obavezno"],
        ["E-mail adresa", "obavezno"],
        ["Poruka", "obavezno"],
        ["Naziv tvrtke", "neobavezno"],
        ["Broj telefona", "neobavezno"],
        ["Vrsta usluge koja vas zanima", "neobavezno"],
      ]
    : [
        ["Full name", "required"],
        ["E-mail address", "required"],
        ["Message", "required"],
        ["Company name", "optional"],
        ["Phone number", "optional"],
        ["Type of service you are interested in", "optional"],
      ];

  const rights = hr
    ? [
        "zatražiti pristup podacima koje o vama imamo",
        "tražiti ispravak netočnih ili dopunu nepotpunih podataka",
        "tražiti brisanje podataka",
        "tražiti ograničenje obrade",
        "uložiti prigovor na obradu koja se temelji na legitimnom interesu",
        "zatražiti prijenos podataka u strojno čitljivom obliku",
      ]
    : [
        "request access to the data we hold about you",
        "ask for inaccurate data to be corrected or incomplete data to be completed",
        "ask for your data to be erased",
        "ask for processing to be restricted",
        "object to processing that is based on a legitimate interest",
        "request your data in a machine-readable format",
      ];

  const tocke: Tocka[] = hr
    ? [
        {
          id: "voditelj",
          n: "01",
          naslov: "Tko obrađuje vaše podatke",
          sadrzaj: (
            <>
              <p className="t-body mt-5">
                Voditelj obrade je <strong>{site.legalName}</strong>, {hq.street}, {hq.cityLine}, OIB {site.oib}. Uz
                sjedište u Osijeku poslujemo i iz ureda u Zagrebu; podaci se u oba slučaja obrađuju na isti način i na
                istim poslužiteljima.
              </p>
              <p className="t-body mt-4">
                Za sva pitanja o obradi osobnih podataka javite se na{" "}
                <a href={contact.emailHref} className={A}>{contact.email}</a> ili na {contact.phone}.
              </p>
              <p className="t-body mt-4">
                Pravila korištenja same stranice opisana su u{" "}
                <Link href={path("terms", lang)} className={A}>Uvjetima korištenja</Link>.
              </p>
            </>
          ),
        },
        {
          id: "podaci",
          n: "02",
          naslov: "Koje podatke prikupljamo",
          sadrzaj: (
            <>
              <p className="t-body mt-5">
                Kroz obrazac na stranici <Link href={path("contact", lang)} className={A}>Kontakt</Link> prikupljamo
                samo ono što sami upišete:
              </p>
              <FieldList fields={fields} />
              <p className="t-body mt-6">
                Uz to, poslužitelj privremeno bilježi <strong>IP adresu</strong> s koje je obrazac poslan. Koristi se
                isključivo za ograničavanje broja slanja: sprječava da automatizirane skripte zatrpaju obrazac, i briše
                se najkasnije nakon deset minuta.
              </p>
              <p className="t-body mt-4">
                IP adresa navodi se i u e-mailu s upitom, kako bismo zlouporabu obrasca mogli prepoznati. Ne pohranjuje
                se ni u kakvu bazu i ne povezuje se s vama ni na koji drugi način.
              </p>
            </>
          ),
        },
        {
          id: "svrha",
          n: "03",
          naslov: "Zašto i na kojoj osnovi",
          sadrzaj: (
            <>
              <p className="t-body mt-5">
                Podatke iz obrasca koristimo <strong>isključivo da vam odgovorimo na upit</strong> i, ako do toga dođe,
                da pripremimo ponudu. Ne koristimo ih za slanje newslettera, ne dodajemo vas ni na kakvu listu i ne
                prodajemo ih nikome.
              </p>
              <p className="t-body mt-4">
                Na adresu koju ste upisali šaljemo i automatsku potvrdu da je upit zaprimljen. To je jedina poruka koju
                dobivate bez da ste je zatražili i ne ponavlja se.
              </p>
              <p className="t-body mt-4">
                Pravna osnova je članak 6. stavak 1. točka (b) Opće uredbe o zaštiti podataka: poduzimanje radnji na vaš
                zahtjev prije mogućeg sklapanja ugovora. Za bilježenje IP adrese osnova je članak 6. stavak 1. točka
                (f), naš legitimni interes da obrazac zaštitimo od zlouporabe.
              </p>
              <p className="t-body mt-4">
                Mjerenje posjeta (Google Analytics) uključujemo samo uz vaš pristanak, članak 6. stavak 1. točka (a).
                Služi nam da vidimo koje se stranice čitaju i kako nas posjetitelji pronalaze, kako bismo stranicu
                poboljšali. Pristanak možete povući u svakom trenutku, vidi točku 06.
              </p>
            </>
          ),
        },
        {
          id: "rokovi",
          n: "04",
          naslov: "Koliko dugo ih čuvamo",
          sadrzaj: (
            <>
              <p className="t-body mt-5">
                Upite čuvamo <strong>2 godine</strong> od zadnje komunikacije, nakon čega ih brišemo. Ako iz upita
                nastane poslovni odnos, podaci prelaze u dokumentaciju o toj suradnji i čuvaju se prema rokovima koje
                propisuju računovodstveni i porezni propisi.
              </p>
              <p className="t-body mt-4">
                Podaci o posjetima u Google Analyticsu čuvaju se najviše 14 mjeseci, a zatim se automatski brišu.
              </p>
              <p className="t-body mt-4">Možete i ranije zatražiti brisanje, vidi točku 07.</p>
            </>
          ),
        },
        {
          id: "primatelji",
          n: "05",
          naslov: "Tko im još ima pristup",
          sadrzaj: (
            <>
              <p className="t-body mt-5">
                Vaše podatke ne prodajemo i ne ustupamo trećim stranama u marketinške svrhe. Poruka iz obrasca stiže na
                našu e-mail adresu i vide je samo zaposlenici Biz Up Teama kojima je upit namijenjen.
              </p>
              <p className="t-body mt-4">
                Poruke iz obrasca i automatske potvrde šaljemo putem usluge <strong>Resend</strong> (Plus Five Five,
                Inc., SAD), koja ih obrađuje u naše ime kao izvršitelj obrade. Resend zapise o poslanim porukama,
                uključujući njihov sadržaj i adrese, pohranjuje u SAD-u, na našem planu do 30 dana. Prijenos se temelji
                na standardnim ugovornim klauzulama Europske komisije.
              </p>
              <p className="t-body mt-4">
                Ako pristanete na mjerenje posjeta, podatke o posjetu (pregledane stranice, vrstu uređaja i
                preglednika, okvirnu lokaciju) u naše ime obrađuje <strong>Google Analytics</strong> (Google Ireland
                Limited) kao izvršitelj obrade. Podaci se mogu prenositi u SAD, gdje Google LLC sudjeluje u Okviru
                EU-SAD za zaštitu podataka (Data Privacy Framework). Google navodi da Analytics ne bilježi i ne
                pohranjuje IP adrese posjetitelja.
              </p>
              <p className="t-body mt-4">
                Podatke možemo otkriti i nadležnim tijelima ako to od nas zatraže na temelju zakona.
              </p>
            </>
          ),
        },
        {
          id: "kolacici",
          n: "06",
          naslov: "Kolačići i praćenje",
          sadrzaj: (
            <>
              <p className="t-body mt-5">
                <strong>Bez vašeg pristanka ova stranica ne postavlja kolačiće</strong> i ne učitava skripte trećih
                strana. Pri prvom posjetu pitamo vas želite li prihvatiti mjerenje posjeta. Odbijanje je jednako
                lako kao prihvaćanje, a stranica radi jednako.
              </p>
              <p className="t-body mt-4">
                Ako prihvatite, učitava se <strong>Google Analytics 4</strong> (Google Ireland Limited). Postavlja
                kolačiće _ga i _ga_K1HBHXS1Q4, koji vrijede do 2 godine i služe za razlikovanje posjetitelja i
                posjeta. Ne koristimo ih za oglašavanje i ne povezujemo ih s podacima iz obrasca. Nema Facebook piksela
                ni oglasnih mreža.
              </p>
              <p className="t-body mt-4">
                Odluku možete promijeniti u svakom trenutku: poveznica <strong>Postavke kolačića</strong> u podnožju
                svake stranice ponovno otvara izbor. Ako odbijete ili povučete pristanak, brišemo kolačiće
                Analyticsa. Vaš izbor pamtimo samo u pohrani vašeg preglednika, do 12 mjeseci.
              </p>
            </>
          ),
        },
        {
          id: "prava",
          n: "07",
          naslov: "Vaša prava",
          sadrzaj: (
            <>
              <p className="t-body mt-5">U svakom trenutku imate pravo:</p>
              <RightsList rights={rights} />
              <p className="t-body mt-6">
                Zahtjev pošaljite na <a href={contact.emailHref} className={A}>{contact.email}</a>. Odgovorit ćemo u
                roku od mjesec dana.
              </p>
              <p className="t-body mt-4">
                Ako smatrate da s vašim podacima ne postupamo u skladu s propisima, možete se obratiti Agenciji za
                zaštitu osobnih podataka (AZOP), Selska cesta 136, 10000 Zagreb, ili na{" "}
                <a href="https://azop.hr" target="_blank" rel="noopener noreferrer" className={A}>azop.hr</a>.
              </p>
            </>
          ),
        },
        {
          id: "sigurnost",
          n: "08",
          naslov: "Sigurnost",
          sadrzaj: (
            <p className="t-body mt-5">
              Stranica se poslužuje isključivo preko šifrirane veze (HTTPS). Obrazac provjerava unos i na uređaju i na
              poslužitelju, ograničava broj slanja i sadrži skrivenu zamku za automatizirane skripte. Poruka se s
              poslužitelja prosljeđuje na našu e-mail adresu (vidi točku 05). Stranica nema vlastitu bazu podataka u
              koju bi netko mogao provaliti.
            </p>
          ),
        },
        {
          id: "izmjene",
          n: "09",
          naslov: "Izmjene ove izjave",
          sadrzaj: (
            <p className="t-body mt-5">
              Ako se način na koji obrađujemo podatke promijeni, izmijenit ćemo i ovu izjavu i ažurirati datum na vrhu
              stranice. Zadnja izmjena: {T.updated}
            </p>
          ),
        },
      ]
    : [
        {
          id: "voditelj",
          n: "01",
          naslov: "Who processes your data",
          sadrzaj: (
            <>
              <p className="t-body mt-5">
                The data controller is <strong>{site.legalName}</strong>, {hq.street}, {hq.cityLine}, Croatia, OIB (tax
                number) {site.oib}. Besides our headquarters in Osijek we also operate from an office in Zagreb; in
                both cases data is processed in the same way and on the same servers.
              </p>
              <p className="t-body mt-4">
                For any question about the processing of personal data, contact us at{" "}
                <a href={contact.emailHref} className={A}>{contact.email}</a> or on {contact.phone}.
              </p>
              <p className="t-body mt-4">
                The rules for using the website itself are described in the{" "}
                <Link href={path("terms", lang)} className={A}>Terms of use</Link>.
              </p>
            </>
          ),
        },
        {
          id: "podaci",
          n: "02",
          naslov: "What data we collect",
          sadrzaj: (
            <>
              <p className="t-body mt-5">
                Through the form on the <Link href={path("contact", lang)} className={A}>Contact</Link> page we collect
                only what you type in yourself:
              </p>
              <FieldList fields={fields} />
              <p className="t-body mt-6">
                In addition, the server temporarily records the <strong>IP address</strong> from which the form was
                sent. It is used only to limit the number of submissions: it stops automated scripts from flooding the
                form, and it is deleted after ten minutes at the latest.
              </p>
              <p className="t-body mt-4">
                The IP address is also stated in the e-mail containing your enquiry, so that we can recognise misuse of
                the form. It is not stored in any database and is not linked to you in any other way.
              </p>
            </>
          ),
        },
        {
          id: "svrha",
          n: "03",
          naslov: "Why, and on what legal basis",
          sadrzaj: (
            <>
              <p className="t-body mt-5">
                We use the data from the form <strong>only to reply to your enquiry</strong> and, if it comes to that,
                to prepare a quote. We do not use it to send newsletters, we do not add you to any list and we do not
                sell it to anyone.
              </p>
              <p className="t-body mt-4">
                To the address you enter we also send an automatic confirmation that your enquiry has been received.
                It is the only message you receive without having asked for it, and it is not repeated.
              </p>
              <p className="t-body mt-4">
                The legal basis is Article 6(1)(b) of the General Data Protection Regulation: taking steps at your
                request before a possible contract is concluded. For recording the IP address the basis is Article
                6(1)(f), our legitimate interest in protecting the form from misuse.
              </p>
              <p className="t-body mt-4">
                We turn on visit measurement (Google Analytics) only with your consent, Article 6(1)(a). It helps us
                see which pages are read and how visitors find us, so that we can improve the website. You can
                withdraw your consent at any time, see section 06.
              </p>
            </>
          ),
        },
        {
          id: "rokovi",
          n: "04",
          naslov: "How long we keep it",
          sadrzaj: (
            <>
              <p className="t-body mt-5">
                We keep enquiries for <strong>2 years</strong> after the last communication, after which we delete
                them. If a business relationship arises from an enquiry, the data becomes part of the documentation
                about that cooperation and is kept for the periods set by accounting and tax regulations.
              </p>
              <p className="t-body mt-4">
                Visit data in Google Analytics is kept for at most 14 months and is then deleted automatically.
              </p>
              <p className="t-body mt-4">You can also ask for deletion earlier, see section 07.</p>
            </>
          ),
        },
        {
          id: "primatelji",
          n: "05",
          naslov: "Who else has access",
          sadrzaj: (
            <>
              <p className="t-body mt-5">
                We do not sell your data or pass it to third parties for marketing purposes. The message from the form
                arrives at our e-mail address and is seen only by the Biz Up Team staff the enquiry is intended for.
              </p>
              <p className="t-body mt-4">
                We send the form messages and the automatic confirmations through <strong>Resend</strong> (Plus Five
                Five, Inc., USA), which processes them on our behalf as a data processor. Resend stores records of sent
                messages, including their content and addresses, in the USA, on our plan for up to 30 days. The transfer
                is based on the European Commission&apos;s standard contractual clauses.
              </p>
              <p className="t-body mt-4">
                If you agree to visit measurement, data about your visit (pages viewed, type of device and browser,
                approximate location) is processed on our behalf by <strong>Google Analytics</strong> (Google Ireland
                Limited) as a data processor. The data may be transferred to the USA, where Google LLC takes part in
                the EU-US Data Privacy Framework. Google states that Analytics does not log or store visitors&apos; IP
                addresses.
              </p>
              <p className="t-body mt-4">
                We may also disclose data to the competent authorities if they request it from us on the basis of the
                law.
              </p>
            </>
          ),
        },
        {
          id: "kolacici",
          n: "06",
          naslov: "Cookies and tracking",
          sadrzaj: (
            <>
              <p className="t-body mt-5">
                <strong>Without your consent this website sets no cookies</strong> and loads no third-party scripts.
                On your first visit we ask whether you accept visit measurement. Declining is as easy as accepting,
                and the website works the same either way.
              </p>
              <p className="t-body mt-4">
                If you accept, <strong>Google Analytics 4</strong> (Google Ireland Limited) is loaded. It sets the
                cookies _ga and _ga_K1HBHXS1Q4, which last up to 2 years and are used to tell visitors and visits
                apart. We do not use them for advertising and do not link them to the data from the form. There is no
                Facebook pixel and there are no advertising networks.
              </p>
              <p className="t-body mt-4">
                You can change your decision at any time: the <strong>Cookie settings</strong> link in the footer of
                every page reopens the choice. If you decline or withdraw your consent, we delete the Analytics
                cookies. We remember your choice only in your browser&apos;s storage, for up to 12 months.
              </p>
            </>
          ),
        },
        {
          id: "prava",
          n: "07",
          naslov: "Your rights",
          sadrzaj: (
            <>
              <p className="t-body mt-5">At any time you have the right to:</p>
              <RightsList rights={rights} />
              <p className="t-body mt-6">
                Send your request to <a href={contact.emailHref} className={A}>{contact.email}</a>. We will reply
                within one month.
              </p>
              <p className="t-body mt-4">
                If you believe that we are not handling your data in accordance with the regulations, you can contact
                the Croatian Personal Data Protection Agency (AZOP), Selska cesta 136, 10000 Zagreb, or go to{" "}
                <a href="https://azop.hr" target="_blank" rel="noopener noreferrer" className={A}>azop.hr</a>.
              </p>
            </>
          ),
        },
        {
          id: "sigurnost",
          n: "08",
          naslov: "Security",
          sadrzaj: (
            <p className="t-body mt-5">
              The website is served exclusively over an encrypted connection (HTTPS). The form validates input on both
              the device and the server, limits the number of submissions and contains a hidden trap for automated
              scripts. The message is passed from the server to our e-mail address (see section 05). The website has
              no database of its own for anyone to break into.
            </p>
          ),
        },
        {
          id: "izmjene",
          n: "09",
          naslov: "Changes to this policy",
          sadrzaj: (
            <p className="t-body mt-5">
              If the way we process data changes, we will change this policy as well and update the date at the top of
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

function FieldList({ fields }: { fields: readonly [string, string][] }) {
  return (
    <ul className="mt-5 border-t border-[var(--line)]">
      {fields.map(([polje, status]) => (
        <li key={polje} className="flex items-baseline justify-between gap-6 border-b border-[var(--line)] py-3">
          <span className="text-[0.9375rem] text-[var(--text)]">{polje}</span>
          <span className="t-label shrink-0 text-[var(--muted)]">{status}</span>
        </li>
      ))}
    </ul>
  );
}

function RightsList({ rights }: { rights: string[] }) {
  return (
    <ul className="mt-5 flex flex-col gap-3">
      {rights.map((p) => (
        <li key={p} className="flex gap-3.5">
          <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 bg-[var(--red)]" />
          <span className="text-[0.9375rem] leading-relaxed text-[var(--text-2)]">{p}</span>
        </li>
      ))}
    </ul>
  );
}
