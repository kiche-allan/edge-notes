import type { Metadata } from "next";
import SectionPage from "@/components/SectionPage";
import TechModule from "@/components/sections/Tech";
import { SECTION_META } from "@/lib/site";

export const metadata: Metadata = { title: "Tech", description: SECTION_META.tech.lede };

type Props = { searchParams: Promise<{ topic?: string }> };

export default async function TechPage({ searchParams }: Props) {
  const { topic } = await searchParams;
  return (
    <SectionPage lane="tech" topic={topic}>
      <TechModule />
    </SectionPage>
  );
}
