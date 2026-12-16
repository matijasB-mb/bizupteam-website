import CustomSolutions from "@/components/ui/CustomSolutions";
import Paketi from "@/components/ui/Paketi";
import type { Lang } from "@/lib/i18n";

/** Cjenik najma, odmah ispod uvoda: na naslovnici i na stranici najma.
    `id="cjenik"` je cilj navigacije i gumba „Pogledajte cjenik". */
export default function Cjenik({ lang, ctaHref }: { lang: Lang; ctaHref: string }) {
  return (
    <section id="cjenik" className="section bg-[var(--paper-warm)] pt-14! sm:pt-16!">
      <div className="shell">
        <Paketi lang={lang} ctaHref={ctaHref} heading="h2" />
        <CustomSolutions lang={lang} variant="note" />
      </div>
    </section>
  );
}
