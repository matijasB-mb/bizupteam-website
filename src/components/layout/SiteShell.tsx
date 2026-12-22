import { Archivo, Inter } from "next/font/google";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import SmoothScroll from "@/components/ui/SmoothScroll";
import GrowTransition from "@/components/ui/GrowTransition";
import LdJson from "@/components/ui/LdJson";
import CookieConsent from "@/components/ui/CookieConsent";
import { htmlLang, type Lang } from "@/lib/i18n";
import { siteGraph } from "@/lib/jsonld";
import { ui } from "@/lib/text";
import "@/app/globals.css";

/* Archivo carries the headlines — a grotesk with enough width and weight to
   hold at display size. Inter does the reading, where Croatian diacritics and
   small UI text need its clarity more than they need character. */

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin", "latin-ext"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "latin-ext"],
  display: "swap",
  weight: ["400", "500"],
});

/**
 * Cijeli dokument za jedan jezik.
 *
 * Hrvatski i engleski imaju svaki svoj korijenski layout (route grupe (hr) i
 * (en)), a oba su ovaj isti sastav. Tako je `<html lang>` točan već u
 * poslanom HTML-u — što čitači zaslona i tražilice čitaju prije ikakvog
 * JavaScripta — a ništa se u izgledu ne razlikuje između jezika.
 */
export default function SiteShell({
  lang,
  children,
}: {
  lang: Lang;
  children: React.ReactNode;
}) {
  return (
    <html lang={htmlLang[lang]} className={`${inter.variable} ${archivo.variable}`}>
      <body>
        <a
          href="#sadrzaj"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-[var(--ink)] focus:px-5 focus:py-3 focus:text-white"
        >
          {ui[lang].skip}
        </a>
        <SmoothScroll />
        <GrowTransition />
        <Navbar lang={lang} />
        <main id="sadrzaj">{children}</main>
        <Footer lang={lang} />
        <CookieConsent lang={lang} />
        <LdJson data={siteGraph(lang)} />
      </body>
    </html>
  );
}
