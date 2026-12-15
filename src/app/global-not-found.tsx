import type { Metadata } from "next";
import SiteShell from "@/components/layout/SiteShell";
import PageHero from "@/components/ui/PageHero";
import { ButtonLink } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Stranica nije pronađena | Page not found",
  robots: { index: false, follow: true },
};

/**
 * 404 za cijelu stranicu. Jezik nepostojećeg URL-a ne znamo, pa je tekst
 * dvojezičan, a okvir hrvatski. Na statičkom hostingu ovo postaje 404.html,
 * pa Apache (ErrorDocument) pogrešan URL dočeka stranicom s izbornikom.
 */
export default function GlobalNotFound() {
  return (
    <SiteShell lang="hr">
      <PageHero
        lang="hr"
        eyebrow="404"
        title="Ove stranice nema. This page does not exist."
        lead="Poveznica je možda stara ili je adresa krivo upisana. Počnite od početne ili nam se javite izravno. The link may be old or the address mistyped: start from the home page or contact us directly."
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
          <ButtonLink href="/" variant="solid" tone="paper">
            Na početnu
          </ButtonLink>
          <ButtonLink href="/en/" variant="outline" tone="paper">
            English version
          </ButtonLink>
          <ButtonLink href="/kontakt/" variant="outline" tone="paper">
            Kontakt
          </ButtonLink>
        </div>
      </PageHero>
    </SiteShell>
  );
}
