import { supabase } from "./supabase";
import {
  shows as fallbackShows,
  blogPosts as fallbackPosts,
  type Show,
  type BlogPost,
} from "@/data";

/**
 * Contentlaag: leest uit Supabase wanneer geconfigureerd, valt anders
 * terug op de statische data in src/data.ts. Zo blijft de site volledig
 * werken vóórdat het Supabase-project bestaat, en wordt het CMS leidend
 * zodra de env vars op Vercel staan.
 */

interface ShowRow {
  slug: string;
  title: string;
  date: string;
  time: string | null;
  location: string | null;
  address: string | null;
  city: string | null;
  description: string | null;
  status: string;
  image: string | null;
  highlights: string[] | null;
  rsvp: boolean | null;
  poster: string | null;
}

interface BlogRow {
  slug: string;
  title: string;
  date: string;
  category: string | null;
  author: string | null;
  summary: string | null;
  meta_description: string | null;
  content: string;
  faqs: { question: string; answer: string }[] | null;
}

function rowToShow(r: ShowRow): Show {
  return {
    id: r.slug,
    slug: r.slug,
    title: r.title,
    date: r.date,
    time: r.time ?? "",
    location: r.location ?? "",
    address: r.address ?? "",
    city: r.city ?? "",
    description: r.description ?? "",
    status: r.status === "past" ? "past" : "upcoming",
    image: r.image ?? "/images/kuil-podium.jpg",
    highlights: r.highlights ?? undefined,
    rsvp: r.rsvp ?? undefined,
    poster: r.poster ?? undefined,
  };
}

function rowToPost(r: BlogRow): BlogPost {
  return {
    slug: r.slug,
    title: r.title,
    date: r.date,
    category: r.category ?? "Band Life",
    author: r.author ?? "Quarter Life Crisis",
    summary: r.summary ?? "",
    metaDescription: r.meta_description ?? "",
    content: r.content,
    faqs: r.faqs ?? [],
  };
}

/** Status volgt uit de datum: de dag na de show is hij vanzelf 'past'. */
function metStatus(show: Show): Show {
  const vandaag = new Date().toLocaleDateString("sv-SE", { timeZone: "Europe/Amsterdam" });
  return { ...show, status: show.date < vandaag ? "past" : "upcoming" };
}

/**
 * Shows uit src/data.ts, aangevuld met Supabase. Een show in Supabase met
 * dezelfde slug gaat voor, maar vervangt nooit de hele lijst.
 */
export async function getShows(): Promise<Show[]> {
  const bySlug = new Map(fallbackShows.map((s) => [s.slug, s]));
  if (supabase) {
    const { data } = await supabase.from("shows").select("*");
    for (const row of (data ?? []) as ShowRow[]) bySlug.set(row.slug, rowToShow(row));
  }
  return [...bySlug.values()]
    .map(metStatus)
    .sort((a, b) => b.date.localeCompare(a.date));
}

export async function getShow(slug: string): Promise<Show | undefined> {
  const all = await getShows();
  return all.find((s) => s.slug === slug);
}

export async function getBlogPosts(): Promise<BlogPost[]> {
  if (!supabase) return fallbackPosts;
  const { data, error } = await supabase
    .from("blog_posts")
    .select("*")
    .eq("published", true)
    .order("date", { ascending: false });
  if (error || !data || data.length === 0) return fallbackPosts;
  return (data as BlogRow[]).map(rowToPost);
}

export async function getBlogPost(slug: string): Promise<BlogPost | undefined> {
  const all = await getBlogPosts();
  return all.find((p) => p.slug === slug);
}
