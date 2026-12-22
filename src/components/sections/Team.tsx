import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/ui/Reveal";
import SectionLabel from "@/components/ui/SectionLabel";
import Figure from "@/components/ui/Figure";
import { getSite } from "@/lib/content";
import { path, type Lang } from "@/lib/i18n";
import { contact, images, type ClanTima } from "@/lib/site";

const copy = {
  hr: {
    label: "Naš tim",
    title: "Ljudi iza rješenja.",
    lead: "Tehnologija je važna. Ljudi koji stoje iza nje još su važniji, kod nas znate koga zovete i tko vam odgovara.",
    members: "Članovi tima",
    figAlt: "Tim za zajedničkim stolom radi na prijenosnim računalima",
    noIdea: "Ne znate koga zvati? Nazovite glavni kontakt na",
    orWrite: "ili pišite na",
    redirect: "preusmjerimo vas osobi koja vam može odgovoriti.",
    linkedin: "LinkedIn profil",
    main: "Glavni kontakt",
    call: "Nazovite",
    teaserLead: "Kod nas znate koga zovete i tko vam odgovara.",
    meet: "Upoznajte tim",
  },
  en: {
    label: "Our team",
    title: "The people behind the solutions.",
    lead: "Technology matters. The people behind it matter even more: with us you know who you are calling and who is answering.",
    members: "Team members",
    figAlt: "A team working on laptops around a shared table",
    noIdea: "Not sure who to call? Phone our main contact on",
    orWrite: "or write to",
    redirect: "we will put you through to the person who can help.",
    linkedin: "LinkedIn profile",
    main: "Main contact",
    call: "Call",
    teaserLead: "With us you know who you are calling and who is answering.",
    meet: "Meet the team",
  },
} satisfies Record<Lang, Record<string, string>>;

function LinkedInMark() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9h4v12H3V9Zm7 0h3.8v1.7h.05c.53-.95 1.83-1.95 3.77-1.95C21.6 8.75 23 11 23 14.1V21h-4v-6.1c0-1.46-.03-3.34-2.05-3.34-2.06 0-2.37 1.59-2.37 3.23V21h-4V9Z" />
    </svg>
  );
}

/** A portrait renders only once a real photo path is set in lib/site.ts.
    Until then the card is simply text — no grey box, no monogram. */
function Portrait({ member }: { member: ClanTima }) {
  if (!member.image) return null;

  return (
    <div className="relative overflow-hidden bg-[var(--paper-mute)]" style={{ aspectRatio: "4 / 5" }}>
      <Image
        src={member.image}
        alt={`${member.name}, ${member.role}`}
        fill
        sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
        loading="lazy"
        className="object-cover grayscale-[35%] transition-[transform,filter] duration-[900ms] ease-out will-change-transform group-hover:scale-[1.05] group-hover:grayscale-0 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
      />
    </div>
  );
}

function Card({ member, index, lang }: { member: ClanTima; index: number; lang: Lang }) {
  return (
    <Reveal delay={index * 90} className="h-full">
      <article className="group flex h-full flex-col border-t border-[var(--line-strong)] pt-6 text-center">
        <Portrait member={member} />

        <h3 className={`t-h3 ${member.image ? "mt-6" : ""}`}>{member.name}</h3>
        <p className="mt-1.5 text-[0.9375rem] text-[var(--muted)]">{member.role}</p>

        {/* Every contact line is optional. A person without a direct number
            gets no empty row and no dash — the central number below the grid
            covers them, and a placeholder would only look like a defect. */}
        {(member.phone || member.email) && (
          <div className="mt-5 flex flex-col items-center gap-2 border-t border-[var(--line)] pt-5 text-[0.9375rem]">
            {member.phone && (
              <a
                href={member.phoneHref}
                className="inline-flex w-fit py-0.5 tabular-nums text-[var(--text-2)] transition-colors duration-300 hover:text-[var(--red-on-light)]"
              >
                {member.phone}
              </a>
            )}
            {member.email && (
              <a
                href={`mailto:${member.email}`}
                className="inline-flex w-fit break-all py-0.5 text-[var(--text-2)] transition-colors duration-300 hover:text-[var(--red-on-light)]"
              >
                {member.email}
              </a>
            )}
          </div>
        )}

        <div className="flex-1" />

        {(member.location || (member.linkedin && member.linkedin !== "#")) && (
          <div className="mt-5 flex min-h-9 items-center justify-between gap-3 border-t border-[var(--line)] pt-4">
            <span className="t-label text-[var(--muted)]">{member.location}</span>
            {/* Rendered only once a real profile URL is set — a dead "#" link is
                a control that lies about being clickable. */}
            {member.linkedin && member.linkedin !== "#" && (
              <a
                href={member.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${copy[lang].linkedin}: ${member.name}`}
                className="inline-flex h-9 w-9 items-center justify-center text-[var(--muted)] transition-colors duration-300 hover:text-[var(--red-on-light)] group-hover:text-[var(--text-2)]"
              >
                <LinkedInMark />
              </a>
            )}
          </div>
        )}
      </article>
    </Reveal>
  );
}

/** The main contact gets a full-width row of their own, above the others. */
function LeadCard({ member, lang }: { member: ClanTima; lang: Lang }) {
  const T = copy[lang];

  return (
    <Reveal>
      <article className="flex flex-col items-center gap-7 rounded-2xl bg-[var(--ink)] p-8 text-center text-white sm:p-12">
        <div>
          <p className="t-label text-[var(--red-on-dark)]">{T.main}</p>
          <div className="mt-4 flex flex-wrap items-baseline justify-center gap-x-3 gap-y-1">
            <h3 className="t-h3 text-white">{member.name}</h3>
            <span aria-hidden="true" className="text-[1.0625rem] text-white/35">|</span>
            <p className="text-[1.0625rem] text-white/65">{member.role}</p>
          </div>
        </div>

        {member.phone && (
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
            <a
              href={member.phoneHref}
              className="t-h3 whitespace-nowrap tabular-nums text-white transition-colors duration-300 hover:text-[var(--red-on-dark)]"
            >
              {member.phone}
            </a>
            <a
              href={member.phoneHref}
              data-grow=""
              className="inline-flex items-center justify-center rounded-full bg-white px-7 py-3.5 font-medium leading-none text-[var(--ink)] transition-colors duration-300 hover:bg-[var(--red)] hover:text-white"
            >
              {T.call}
            </a>
          </div>
        )}
      </article>
    </Reveal>
  );
}

/**
 * The people section, set on the third neutral so it breaks the light/dark
 * alternation the rest of the page runs on without adding a third dark block
 * before the contact finale.
 *
 * Names, roles and numbers come from the client — see the note in lib/site.ts.
 */
export default function Team({ lang, showIntro = true }: { lang: Lang; showIntro?: boolean }) {
  const T = copy[lang];
  const { tim } = getSite(lang);
  const lead = tim.find((member) => member.lead);
  const others = tim.filter((member) => !member.lead);

  return (
    <section id="tim" className="section bg-[var(--paper-mute)]">
      <div className="shell">
        {showIntro && (
        <Reveal>
          <div className="grid gap-y-8 lg:grid-cols-12 lg:gap-x-16">
            <div className="lg:col-span-6">
              <SectionLabel>{T.label}</SectionLabel>
              <h2 className="t-h2 mt-7 max-w-[12ch]">{T.title}</h2>
            </div>
            <p className="t-lead lg:col-span-5 lg:col-start-8 lg:self-end">{T.lead}</p>
          </div>
        </Reveal>
        )}

        {/* Grounds the section in real work before the portrait grid */}
        {!showIntro && <h2 className="sr-only">{T.members}</h2>}

        <Figure
          className={showIntro ? "mt-16 sm:mt-20" : ""}
          src={images.teamWorking}
          alt={T.figAlt}
          ratio="21 / 9"
          sizes="(min-width: 1344px) 1216px, 100vw"
        />

        {/* Three across, not four: six people divide evenly into two rows and
            the cards get a wider measure for the longer role titles. */}
        {lead && (
          <div className="mt-16">
            <LeadCard member={lead} lang={lang} />
          </div>
        )}

        <div className="mt-16 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {others.map((member, i) => (
            <Card key={member.id} member={member} index={i} lang={lang} />
          ))}
        </div>

        <Reveal>
          <p className="mx-auto mt-14 max-w-[52ch] text-center text-[0.9375rem] leading-relaxed text-[var(--muted)]">
            {T.noIdea}{" "}
            <a
              href={contact.phoneHref}
              className="tabular-nums text-[var(--text)] underline underline-offset-4 transition-colors duration-300 hover:text-[var(--red-on-light)]"
            >
              {contact.phone}
            </a>{" "}
            {T.orWrite}{" "}
            <a
              href={contact.emailHref}
              className="text-[var(--text)] underline underline-offset-4 transition-colors duration-300 hover:text-[var(--red-on-light)]"
            >
              {contact.email}
            </a>{" "},
            {T.redirect}
          </p>
        </Reveal>
      </div>
    </section>
  );
}


/**
 * Homepage version: a heading, one line and a link. The people themselves live
 * on /tim — repeating six cards here only pushed the contact form further down.
 */
export function TeamTeaser({ lang }: { lang: Lang }) {
  const T = copy[lang];

  return (
    <section id="tim" className="section bg-[var(--paper-mute)]">
      <div className="shell">
        <Reveal>
          <div className="grid gap-y-8 lg:grid-cols-12 lg:items-end lg:gap-x-16">
            <div className="lg:col-span-6">
              <SectionLabel>{T.label}</SectionLabel>
              <h2 className="t-h2 mt-7 max-w-[12ch]">{T.title}</h2>
            </div>
            <div className="lg:col-span-5 lg:col-start-8">
              <p className="t-lead">{T.teaserLead}</p>
              <Link
                href={path("team", lang)}
                className="group mt-8 inline-flex items-center gap-2.5 border-b border-[var(--line-strong)] pb-1.5 text-[0.9375rem] font-medium transition-colors duration-300 hover:border-[var(--red)] hover:text-[var(--red-on-light)]"
              >
                {T.meet}
                <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
