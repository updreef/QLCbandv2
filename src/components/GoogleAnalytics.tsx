"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Script from "next/script";
import { usePathname } from "next/navigation";

// Google Analytics 4 met toestemming. Zonder keuze of na weigeren laadt er niets van Google.
const GA_ID = "G-WGYBTNGMQX";
const KEY = "qlc-cookies";
const OPEN = "qlc:cookies";

type Keuze = "ja" | "nee";
type Gtag = (...args: unknown[]) => void;
type W = Window & { dataLayer?: unknown[]; gtag?: Gtag } & Record<string, unknown>;

const listeners = new Set<() => void>();
// Werkt de opslag niet, dan geldt de keuze tot je de pagina opnieuw laadt.
let geheugen: Keuze | null = null;

function lees(): Keuze | null {
  try {
    const v = localStorage.getItem(KEY);
    if (v === "ja" || v === "nee") return v;
  } catch {}
  return geheugen;
}

function volg(cb: () => void) {
  listeners.add(cb);
  return () => { listeners.delete(cb); };
}

function wisCookies() {
  const domein = location.hostname.split(".").slice(-2).join(".");
  for (const c of document.cookie.split(";")) {
    const naam = c.split("=")[0].trim();
    if (!/^_ga(_|$)/.test(naam)) continue;
    for (const d of ["", `; domain=.${domein}`]) document.cookie = `${naam}=; Max-Age=0; path=/${d}`;
  }
}

function kies(v: Keuze) {
  geheugen = v;
  try { localStorage.setItem(KEY, v); } catch {}
  (window as unknown as W)[`ga-disable-${GA_ID}`] = v === "nee";
  if (v === "nee") wisCookies();
  listeners.forEach((l) => l());
}

export default function GoogleAnalytics() {
  // undefined tijdens het laden: dan tonen en doen we nog niks
  const keuze = useSyncExternalStore<Keuze | null | undefined>(volg, lees, () => undefined);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const toon = () => setOpen(true);
    window.addEventListener(OPEN, toon);
    return () => window.removeEventListener(OPEN, toon);
  }, []);

  if (pathname.startsWith("/admin") || keuze === undefined) return null;
  const klik = (v: Keuze) => { kies(v); setOpen(false); };

  return (
    <>
      {keuze === "ja" && <Meten />}
      {(keuze === null || open) && (
        <div role="dialog" aria-labelledby="cookie-titel" className="fixed inset-x-3 bottom-3 z-50 border-2 border-brand-tlbr bg-brand-base3 p-4 text-brand-crm shadow-2xl sm:left-auto sm:max-w-sm">
          <p id="cookie-titel" className="font-poster text-xl uppercase tracking-wider">Mogen we meetellen?</p>
          <p className="mt-1 text-sm leading-relaxed text-brand-crm/80">
            Met Google Analytics zien we hoeveel mensen langskomen en welke pagina&apos;s ze bekijken. Dat werkt met cookies, dus alleen als jij het goed vindt.
          </p>
          <div className="mt-3 grid grid-cols-2 gap-2">
            {([["nee", "Liever niet"], ["ja", "Prima"]] as const).map(([v, tekst]) => (
              <button key={v} type="button" onClick={() => klik(v)} className="border-2 border-brand-tlbr px-4 py-2 font-poster uppercase tracking-wider transition-colors hover:bg-brand-tlbr hover:text-brand-base3">
                {tekst}
              </button>
            ))}
          </div>
        </div>
      )}
    </>
  );
}

function Meten() {
  useEffect(() => {
    const w = window as unknown as W;
    if (!w.gtag) {
      w.dataLayer = w.dataLayer ?? [];
      // gtag leest het arguments-object zelf, geen gewone array
      w.gtag = function () { w.dataLayer!.push(arguments); };
      w.gtag("consent", "default", { ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied", analytics_storage: "granted" });
      w.gtag("js", new Date());
      w.gtag("config", GA_ID);
    }
    // Bellen, mailen en appen: daar komen de boekingen vandaan. Andere pagina's telt GA zelf mee.
    const klik = (e: MouseEvent) => {
      const href = e.target instanceof Element ? e.target.closest("a")?.getAttribute("href") : null;
      if (!href) return;
      const soort = href.startsWith("tel:") ? "phone_click" : href.startsWith("mailto:") ? "email_click" : /wa\.me|whatsapp/.test(href) ? "whatsapp_click" : null;
      if (soort) w.gtag?.("event", soort);
    };
    document.addEventListener("click", klik, true);
    return () => document.removeEventListener("click", klik, true);
  }, []);
  return <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />;
}

/** In de footer, om je keuze later te wijzigen. */
export function CookieKnop({ className }: { className?: string }) {
  return <button type="button" onClick={() => window.dispatchEvent(new Event(OPEN))} className={className}>Cookies</button>;
}
