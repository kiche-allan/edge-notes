import type { Metadata } from "next";
import SectionPage from "@/components/SectionPage";
import MusicModule from "@/components/sections/Music";
import { SECTION_META } from "@/lib/site";

export const metadata: Metadata = { title: "Music", description: SECTION_META.music.lede };


export default function MusicPage() {
  return (
    <SectionPage lane="music">
      <MusicModule />
    </SectionPage>
  );
}
