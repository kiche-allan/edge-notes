import type { Metadata } from "next";
import SectionPage from "@/components/SectionPage";
import TechModule from "@/components/sections/Tech";
import { SECTION_META } from "@/lib/site";

export const metadata: Metadata = { title: "Tech", description: SECTION_META.tech.lede };


export default function TechPage() {
  return (
    <SectionPage lane="tech">
      <TechModule />
    </SectionPage>
  );
}
