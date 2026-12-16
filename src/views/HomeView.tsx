import Hero from "@/components/sections/Hero";
import Cjenik from "@/components/sections/Cjenik";
import About from "@/components/sections/About";
import ServiceA1 from "@/components/sections/ServiceA1";
import ServiceCanon from "@/components/sections/ServiceCanon";
import WhyBizUp from "@/components/sections/WhyBizUp";
import { TeamTeaser } from "@/components/sections/Team";
import Contact from "@/components/sections/Contact";
import type { Lang } from "@/lib/i18n";

export default function HomeView({ lang }: { lang: Lang }) {
  return (
    <>
      <Hero lang={lang} />
      <Cjenik lang={lang} ctaHref="#kontakt" />
      <About lang={lang} />
      {/* Both services live under one anchor so "Usluge" lands on the pair */}
      <div id="usluge">
        <ServiceA1 lang={lang} />
        <ServiceCanon lang={lang} />
      </div>
      <WhyBizUp lang={lang} />
      <TeamTeaser lang={lang} />
      <Contact lang={lang} />
    </>
  );
}
