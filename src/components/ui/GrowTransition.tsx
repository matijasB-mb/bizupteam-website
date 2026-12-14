"use client";

import { useCallback, useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import { getLenis } from "@/lib/smoothScroll";

/**
 * "Grows into the next screen": a click on a button marked `data-grow` opens a
 * panel exactly over the button, which grows to fill the viewport while its
 * colour turns into the background of wherever the button leads. The page (or
 * section) is swapped underneath and the panel fades away.
 *
 * One listener on `window` in the capture phase covers every such button, so it
 * runs before next/link and the smooth-scroll handler; both of those respect
 * `defaultPrevented` and stay out of the way. Modified clicks, external links,
 * phone and mail links, and reduced-motion visitors get the plain behaviour.
 */

const GROW_MS = 520;
const FADE_MS = 380;
const EASE = "cubic-bezier(0.7, 0, 0.2, 1)";

const isSeeThrough = (color: string) => color === "transparent" || /[,/]\s*0\)$/.test(color);

/* First solid background at or inside an element — what that screen looks like. */
function backgroundOf(element: Element | null): string {
  const candidates = element ? [element, ...element.querySelectorAll("section")] : [];
  for (const node of candidates) {
    const color = getComputedStyle(node).backgroundColor;
    if (!isSeeThrough(color)) return color;
  }
  return "#0b0b0c"; // every internal page opens on the dark hero
}

export default function GrowTransition() {
  const router = useRouter();
  const pathname = usePathname();
  const panel = useRef<HTMLDivElement | null>(null);
  const waiting = useRef(false);

  const release = useCallback(() => {
    const node = panel.current;
    if (!node) return;
    panel.current = null;
    waiting.current = false;
    const fade = node.animate([{ opacity: 1 }, { opacity: 0 }], {
      duration: FADE_MS,
      easing: "ease-out",
      fill: "forwards",
    });
    fade.onfinish = () => node.remove();
  }, []);

  /* The new route has rendered underneath — uncover it. */
  useEffect(() => {
    if (!waiting.current) return;
    const timer = window.setTimeout(release, 60);
    return () => window.clearTimeout(timer);
  }, [pathname, release]);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const link = (event.target as Element | null)?.closest?.<HTMLAnchorElement>("a[data-grow]");
      const href = link?.getAttribute("href");
      if (!link || !href) return;

      const hash = href.startsWith("#") ? href : null;
      if (!hash && !href.startsWith("/")) return;
      const target = hash ? document.querySelector(hash) : null;
      if (hash && !target) return;

      event.preventDefault();
      if (panel.current) return; // already on the way

      const rect = link.getBoundingClientRect();
      const style = getComputedStyle(link);
      const from = isSeeThrough(style.backgroundColor) ? style.color : style.backgroundColor;
      const to = backgroundOf(target);
      const right = document.documentElement.clientWidth - rect.right;
      const bottom = window.innerHeight - rect.bottom;

      const node = document.createElement("div");
      node.setAttribute("aria-hidden", "true");
      node.style.cssText = "position:fixed;inset:0;z-index:100;";
      document.body.appendChild(node);
      panel.current = node;

      const grow = node.animate(
        [
          {
            clipPath: `inset(${rect.top}px ${right}px ${bottom}px ${rect.left}px round ${rect.height / 2}px)`,
            backgroundColor: from,
          },
          { clipPath: "inset(0px 0px 0px 0px round 0px)", backgroundColor: to },
        ],
        { duration: GROW_MS, easing: EASE, fill: "forwards" },
      );

      grow.onfinish = () => {
        if (hash) {
          const top = target!.getBoundingClientRect().top + window.scrollY - (hash === "#top" ? 0 : 72);
          const lenis = getLenis();
          if (lenis) lenis.scrollTo(top, { immediate: true, force: true });
          else window.scrollTo({ top, behavior: "instant" });
          history.pushState(null, "", hash);
          window.setTimeout(release, 80);
          return;
        }

        const url = new URL(href, window.location.href);
        if (url.pathname === window.location.pathname) {
          window.scrollTo({ top: 0, behavior: "instant" });
          release();
          return;
        }
        waiting.current = true;
        router.push(href);
        // Never leave the visitor behind a panel if navigation stalls.
        window.setTimeout(release, 4000);
      };
    };

    window.addEventListener("click", onClick, true);
    return () => window.removeEventListener("click", onClick, true);
  }, [release, router]);

  return null;
}
