# Status

**Zadnje ažurirano:** 26.10.2026. — priprema za produkciju (bizupteam.hr)

## 14.12.2026. — SEO/GEO pregled i test e-maila

- Naslovi i oznake koriste " | "; duge crtice maknute iz svog vidljivog teksta i meta opisa.
- Provjera izvoza (naslovi, opisi, canonical, OG/Twitter, H1 i redoslijed naslova,
  alt, JSON-LD, interne poveznice, sitemap): 0 problema.
- `upiti.php`: 24 testa s pravim PHP `mail()` prema lokalnom SMTP-u, sve prolazi.
  Stvarna isporuka na info@ i dalje čeka hosting, SPF i Email Routing (DEPLOY.md).
- Otvoreno: tekst "Fleksibilni modeli najma ... bez dugoročne obveze" protivi se
  ugovoru od 24 mjeseca na paketima (pitati klijenta).

## Produkcija

Objava na MyDataKnox: vidi **DEPLOY.md** (`npm run build:static` → `bizupteam-hosting.zip`).

- Svi URL-ovi, canonical, sitemap, robots i JSON-LD koriste `https://bizupteam.hr`
  sa završnom kosom crtom (`/o-nama/`). `*.vercel.app` dobiva `noindex` header.
- E-mail: **info@bizupteam.hr** (primatelj i pošiljatelj u `deploy/upiti.php`).
  Sandučić mora postojati; na hostingu namjestiti SPF + DKIM.
- OIB 68154006666 (podnožje, kontakt, privatnost, uvjeti, JSON-LD, mail potvrda).
- Obrazac testiran s kraja na kraj na izvozu (PHP): 200, 403 za tuđi Origin,
  422 za neispravan unos, 413 za preveliko tijelo. **Stvarna isporuka e-maila
  nije testirana** (lokalno nema SMTP-a) — prvi test je poslati upit nakon objave.
- Slike: Canon snimke su WebP, stock JPEG ≤1600 px (6,1 MB → 0,9 MB). Originali
  nisu u repozitoriju.
- Zagreb: poštanski broj 10000. Cijene paketa su **bez PDV-a**, ugovorno razdoblje
  24 mjeseca, svaki paket ima standardnu cijenu i cijenu za A1 korisnike (ušteda
  se računa iz njih).
- Preostalo za klijenta: glavni telefon je od 17.12. 098 950 9187 (Mario Mlinarić), potvrditi naziv "1643i II"
  (klijent piše "1643 II"), A1 odobrenje teksta o A1 cijenama, pravni pregled
  privatnosti i uvjeta, Google Search Console + Business Profile nakon lansiranja.

---

## Gdje smo stali

Naslovnica je izgrađena i prolazi build, lint i typecheck. Opseg se bitno
smanjio nakon razgovora s klijentom — nema personaliziranih QR kodova, nema
portala, nema Supabasea. Jedna stranica, jedan zajednički QR koji vodi na nju.

### Gotovo

- Design system s tokenima (`globals.css`) — ink/paper/crvena, tri crvene
  nijanse zbog kontrasta
- Navbar — proziran nad hero-om, prelazi u svijetli; fullscreen mobilni
  izbornik s Escape i zaključavanjem scrolla
- Hero — spreman za video, s komponiranom CSS scenom kao fallbackom;
  scroll parallax; indeks obiju usluga iznad preloma
- O nama — uključuje klijentovu vlastitu rečenicu s kartice
- Usluga 01 — A1, u ulozi savjetnika, ne operatora
- Usluga 02 — Canon, tri stupa + 4 paketa (Basic / Low / Mid / Premium)
- Zašto Biz Up — 4 prednosti, isti redoslijed kao na tiskanoj kartici
- Kontakt — obrazac s validacijom na obje strane, honeypot, rate limit
- Podnožje
- SEO — metadata, OG, LocalBusiness JSON-LD, sitemap, robots
- Sigurnosna zaglavlja — CSP, HSTS, nosniff, frame-ancestors, Permissions-Policy

### Unutarnje stranice

- 12 ruta, sve statički generirane
- Navbar: padajući panel „Usluge", mobilna harmonika, aktivna stanja
- Usluge grupirane u dva stupa: Telekomunikacije (A1) i Uredska tehnologija (Canon)
- `/usluge/a1-telekomunikacije` — namjerno kratka, radi A1 odobrenja
- Podnožje s poveznicama na sve usluge
- `DeviceFrame` — Canon slot s tehničkim crtežom dok fotografije nema
- `ContactForm` izdvojen: naslovnica i /kontakt dijele jednu implementaciju
- Kontakt obrazac dobio polje „Vrsta usluge" (i u e-mailu koji ruta šalje)
- Sitemap pokriva svih 10 ruta

### Polish pass

- Smooth scroll (Lenis) — jedan delegirani listener hvata svaki `#` anchor
- Ambijentalni sloj „protok" — potpis stranice, u heroju, A1 i Canon sekciji
- **Put dokumenta** — crvena linija koja se puni na scroll, ISPIS → CLOUD
- Nova sekcija **Naš tim** — 4 kartice, demo podaci
- Fotografije u 4 od 7 sekcija, clip-path reveal i zoom na hover
- Natpis „Povezani. Gdje god posao treba." u kadru A1 fotografije

### Provjereno u pregledniku

| Provjera | Rezultat |
|---|---|
| Build / lint / typecheck | prolazi, bez upozorenja |
| Horizontalni scroll na 320 / 375 / 390 / 768 / 1440 / 1920 | nema |
| Kontrast teksta (240 čvorova, WCAG AA) | prolazi |
| Mobilni izbornik: otvaranje, Escape, zaključavanje scrolla | radi |
| Obrazac: klijentska validacija | blokira, 0 mrežnih poziva |
| Obrazac: valjan unos | 1 poziv, poštena poruka o neaktivnom slanju |
| API: 422 / 429 / honeypot 200 | ispravno |
| Konzola | bez grešaka |
| Fotografije se učitavaju, WebP, 352 kB → 142 kB (1920w) / 33 kB (640w) | da |
| Anchor linkovi: svi ciljevi postoje, Cmd-klik i vanjski linkovi prolaze | da |
| Put dokumenta: napredak 0 → 1 kroz vidno polje | da |
| Kontrast natpisa preko A1 fotografije (uzorkovani pikseli) | 16.6:1 |
| Tim: 2 stupca na 768, 1 na 320 | da |
| Svih 12 ruta: 200, jedan H1, jedinstven title i description | da |
| Mrtvih poveznica (`href="#"`) i internih 404 | 0 |
| Kontrast na podstranicama (uzorkovano po stranici) | prolazi |
| Padajući izbornik: hover, fokus, Escape; zatvoren je izvan tab reda | da |
| Mobilna harmonika: otvaranje, 6 poveznica, zaključavanje scrolla | da |
| Tablica na 320 px skrola unutar svog okvira, ne stranice | da |
| Naslovnica nakon refaktora: iste sekcije, iste visine | da |

Vizualni screenshot nije snimljen — preview pane nije bio prikazan, pa
preglednik nije kompozitirao sličice. Provjera je rađena kroz izračunate
stilove i geometriju. **Treba pogledati stranicu očima prije slanja klijentu.**

---

## Sljedeće

### Hitno

- [ ] **Pogledati stranicu u pregledniku** — jedina neprovjerena stvar.
      Posebno: osjećaj smooth scrolla i tempo crvene linije u „Putu dokumenta".
      Oboje je namješteno naslijepo, kroz brojke, ne okom.
- [ ] **Zamijeniti demo podatke tima** prije nego stranica ode live —
      imena, funkcije, brojevi i LinkedIn u `lib/site.ts`
- [ ] Prave fotografije tima na putanje iz `lib/site.ts` (sad su monogrami)
- [x] ~~Fotografije uređaja~~ — svih pet ima Canon CDN snimak
- [ ] **A4 kolor snimci su iz serije C1530** — Canon ih objavljuje pod
      zajedničkom oznakom C1538iF / C1533iF jer dijele kućište. Na prvom snimku
      izbliza piše C1538iF. Klijent je najavio svoje fotografije.
- [ ] **Potvrditi generaciju 1643i** — na stranici stoji `imageRUNNER 1643i II`
      jer su i snimak i specifikacije s Canonove stranice za II (43 ppm).
      Originalni 1643i ima 45 ppm. Ako klijent drži stariji, treba promijeniti
      naziv i tri brojke.
- [ ] Za padajuću sekciju „Specifikacije" trebaju **datasheet PDF linkovi**
      (canon.a.bigcontent.io) — te mogu čitati, pa specifikacije izvlačim sam.
- [x] ~~Potvrditi oznaku Canon uređaja~~ — klijent potvrdio pet uređaja
      (C3926i, C1533iF, 2930i, 1643i, 1440i); katalog zamijenjen
- [ ] **Reći klijentu:** nije sve „imageRUNNER ADVANCE serija". Samo C3926i je
      ADVANCE DX; C1533iF, 2930i i 1643i su imageRUNNER, a 1440i je i-SENSYS X.
      Canonov predstavnik bi to primijetio.
- [ ] Potvrditi telefon — stara stranica ima `0916367770`, ranija bilješka `7775`

### Prioritet

- [ ] Highfield video — **1 pokušaj, 10 kredita.** Hero je sada dizajniran,
      pa su kadar i proporcije poznati. Upute za snimanje u
      `public/media/README.md`. Generirati tek kad se klijent složi s konceptom.
- [ ] Aktivirati slanje obrasca: Resend ključ + verificirani pošiljatelj u Vercelu
- [ ] Prava fotografija umjesto CSS scene, ako video ne prođe

### Normalno

- [ ] Reference — klijent ih je nabrojao rukom (Vinodolska općina,
      Požeško-slavonska županija i drugi). Rukopis nije čitljiv dovoljno
      pouzdano da bih ih napisao. Tražiti popis u tekstu **i dopuštenje** za
      objavu imena.
- [ ] Sekcija „Tim" — samo ako stignu dobre fotografije. Bez njih je stranica
      jača nego s lošim portretima.
- [ ] OG slika (`opengraph-image`) — trenutno nema, pa dijeljenje linka nema
      pregled
- [ ] Favicon — još uvijek Next.js zadani

### Nije hitno

- [ ] Cijene paketa, ako ih klijent želi javno
- [ ] Google Analytics ili Plausible, ako klijent traži
- [x] ~~Stranica privatnosti~~ — `/privatnost`, povezana iz podnožja i obrasca
- [ ] **Dopuniti dva podatka u izjavi o privatnosti** (označeni crveno na
      stranici, ne mogu se previdjeti): OIB tvrtke i rok čuvanja upita
      (prijedlog: 2 godine)
- [ ] Dati izjavu o privatnosti na pravni pregled prije launcha — točna je u
      odnosu na ono što stranica tehnički radi, ali nisam pravnik

---

## Blokade

- **A1 mora odobriti tekst.** Sve o A1 pisano je u ulozi savjetnika, nikad
  operatora, upravo zato. Ne mijenjati taj ton bez njihove suglasnosti.
  Sada postoji i `/usluge/a1-telekomunikacije` — držana kratkom baš zato što
  je svaka rečenica dodatna površina za njihov pregled.
- **Nema fotografija klijenta.** Nijedna izmišljena fotografija nije korištena.
- **Nema cijena.** Nigdje nije navedena nijedna brojka koju klijent nije dao.

---

## Odluke koje ne treba ponovno otvarati

- Jedna stranica, ne više njih — klijent je to izričito potvrdio
- Bez personaliziranih QR kodova; jedan zajednički QR na naslovnicu
- Četiri paketa, ne tri — klijentove stvarne brojke iz bilješki imaju četiri
- Bez animacijske biblioteke — IntersectionObserver i CSS su dovoljni i brži

## Engleska inačica (15.12.2026.)

Cijela stranica postoji i na engleskom, pod `/en/`. Hrvatski URL-ovi se nisu promijenili.

- **Arhitektura:** dvije route grupe, `src/app/(hr)` i `src/app/(en)/en`, svaka s vlastitim korijenskim layoutom (`<html lang>` je točan već u poslanom HTML-u). Zajednički sastav je `SiteShell`. 404 je `global-not-found.tsx` (dvojezična).
- **Sadržaj:** stranice su zajednički prikazi u `src/views/`, tekst po jeziku u `copy = { hr, en }`. Podaci: `site.ts` / `site.en.ts`, `usluge.ts` / `usluge.en.ts`; `content.ts` provjerava da engleska datoteka ima iste izvoze kao hrvatska (inače build ne prolazi).
- **Adrese:** `src/lib/i18n.ts` (hr ↔ en). Slugovi su britanski engleski: `/en/services/a3-colour/` itd.
- **SEO:** hreflang hr/en/x-default na svakoj stranici i u sitemapu (28 URL-ova), canonical po jeziku, `og-en.png`, engleski dio u `llms.txt`.
- **Obrazac:** šalje `jezik`. Poruke grešaka slaže preglednik na jeziku posjetitelja; `upiti.php` i `/api/kontakt` označavaju upit `[EN]`, a kupac dobiva potvrdu na engleskom.
- **Prekidač jezika** (HR · EN) u navigaciji vodi na istu stranicu na drugom jeziku.
- **Pravni tekstovi** na engleskom imaju napomenu da vrijedi hrvatska inačica. Treba ih pregledati pravnik, kao i hrvatske.

Provjere: SEO audit 0 problema, i18n audit (lang, hreflang uzajamnost, curenje jezika, interne poveznice) 0 problema, 14 engleskih stranica na 360 px bez preljeva, 14/14 testova engleske e-mail potvrde i 24/24 starih testova.

Otvoreno: tvrdnja "najam bez dugoročne obveze" na stranici najma proturječi ugovoru od 24 mjeseca (isto na oba jezika).

## Cjenik bliže posjetitelju (16.12.2026.)

Klijent: sve je dobro, ali do cijena se predugo dolazi. Objavljeno na Vercel; na bizupteam.hr čeka upload ZIP-a:

- Paketi su prva sekcija ispod hero bloka na naslovnici i na stranici najma (`sections/Cjenik.tsx`, `id="cjenik"`); iz Canon sekcije ostala je samo poveznica.
- U tablici i karticama cijena, A1 cijena i gumb stoje iznad specifikacija.
- Navigacija i podnožje: „Cjenik". Hero: „od 25 € mjesečno + PDV" i gumb za cjenik. Glavni gumbi: „Zatražite ponudu".
- Gumb paketa upisuje paket u poruku obrasca (`data-paket` / `?paket=`); `upiti.php` se nije mijenjao.
- Ispravljen dvostruki pomak kod skoka na sidra (Lenis već oduzima `scroll-padding-top`).
- Novi tekst za klijenta na potvrdu: paketi su za crno-bijeli A4, a kolor i A3 idu ponudom po mjeri.

- 22.12.2026.: dodan Google Analytics 4 (G-K1HBHXS1Q4) uz pristanak (`ui/CookieConsent.tsx`), CSP u `next.config.ts` i `deploy/.htaccess`, izjava o privatnosti i uvjeti ažurirani. Klijent u Analyticsu treba postaviti čuvanje podataka na 14 mjeseci.
