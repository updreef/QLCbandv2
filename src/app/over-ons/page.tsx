import type { Metadata } from "next";
import OverOns from "@/components/pages/OverOns";
import { getShows } from "@/lib/content";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Over Ons",
  description:
    "Zes mannen, midden twintig, één vraag: waarom zijn we gestopt met muziek maken? Lees het verhaal achter Quarter Life Crisis.",
  alternates: { canonical: "/over-ons" },
};

export default async function OverOnsPage() {
  const shows = await getShows();
  return <OverOns aantalShows={shows.filter((s) => s.status === "past").length} />;
}
