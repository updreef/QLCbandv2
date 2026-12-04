import { supabase } from "@/lib/supabase";

/** Startgetal zolang migratie 0003 nog niet in Supabase staat (oude vaste waarde voor De Kuil). */
const OUDE_BASIS: Record<string, number> = { "feest-de-kuil": 28 };

/**
 * Teller voor een evenement: aanmeldingen via de site + kaarten buiten de site
 * (admin → tab Kaarten). Valt terug op rsvp_count + oude basis
 * als de nieuwe functie nog niet bestaat. null = onbekend.
 */
export async function haalTeller(slug: string): Promise<number | null> {
  if (!supabase) return null;
  const nieuw = await supabase.rpc("event_teller", { p_event_slug: slug });
  if (!nieuw.error && typeof nieuw.data === "number") return nieuw.data;
  const oud = await supabase.rpc("rsvp_count", { p_event_slug: slug });
  if (!oud.error && typeof oud.data === "number") return oud.data + (OUDE_BASIS[slug] ?? 0);
  return null;
}
