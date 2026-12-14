import SectionLabel from "@/components/ui/SectionLabel";
import { ButtonLink } from "@/components/ui/Button";
import { site } from "@/lib/site";

/**
 * Naslovni blok: tamna podloga, crveni odsjaj i tekst.
 *
 * Carries `id="top"` so the navbar goes transparent over it, as on every other
 * dark opening band.
 */
export default function Hero() {
  return (
    <section
      id="top"
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-[#050505] text-white"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background: "radial-gradient(ellipse at 50% 42%, rgba(227,30,36,.16), transparent 60%)",
        }}
      />

      <div className="shell relative flex flex-1 flex-col items-center justify-center pt-28 pb-16 text-center sm:pb-20">
        <SectionLabel tone="paper" className="hero-cue" style={{ "--i": 0 } as React.CSSProperties}>
          {site.cities} · Poslovna rješenja
        </SectionLabel>

        <h1
          className="t-display hero-cue mt-7 max-w-[19ch] text-balance text-white"
          style={{ "--i": 1 } as React.CSSProperties}
        >
          Jedan partner za sve što vaš ured drži u pogonu.
        </h1>

        <p
          className="t-lead hero-cue mt-7 max-w-[52ch] text-balance text-white/70"
          style={{ "--i": 2 } as React.CSSProperties}
        >
          Telekomunikacijske usluge kao ugovorni partner A1-a i uredska
          tehnologija kao partner Canona. Iz Osijeka i Zagreba, za tvrtke koje
          žele manje dobavljača i brže odgovore.
        </p>

        <div
          className="hero-cue mt-10 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center sm:justify-center sm:gap-4"
          style={{ "--i": 3 } as React.CSSProperties}
        >
          <ButtonLink
            href="#kontakt"
            variant="solid"
            tone="paper"
            className="border-[var(--red)]! bg-[var(--red)]! text-white! hover:border-[var(--red-on-dark)]! hover:bg-[var(--red-on-dark)]!"
          >
            Kontaktirajte nas
          </ButtonLink>
          <ButtonLink href="#usluge" variant="outline" tone="paper">
            Istražite usluge
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
