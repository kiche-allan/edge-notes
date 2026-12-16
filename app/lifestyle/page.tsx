import type { Metadata } from "next";
import SectionPage from "@/components/SectionPage";
import LifestyleModule from "@/components/sections/Lifestyle";
import { SECTION_META } from "@/lib/site";

export const metadata: Metadata = { title: "Lifestyle", description: SECTION_META.lifestyle.lede };


export default function LifestylePage() {
  return (
    <SectionPage lane="lifestyle">
      <LifestyleModule />
    </SectionPage>
  );
}
