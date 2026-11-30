import type { Metadata } from "next";
import SectionPage from "@/components/SectionPage";
import MusicModule from "@/components/sections/Music";
import { SECTION_META } from "@/lib/site";

export const metadata: Metadata = { title: "Music", description: SECTION_META.music.lede };

type Props = { searchParams: Promise<{ topic?: string }> };

export default async function MusicPage({ searchParams }: Props) {
  const { topic } = await searchParams;
  return (
    <SectionPage lane="music" topic={topic}>
      <MusicModule />
    </SectionPage>
  );
}
