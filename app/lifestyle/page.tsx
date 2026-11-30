import type { Metadata } from "next";
import SectionPage from "@/components/SectionPage";
import LifestyleModule from "@/components/sections/Lifestyle";
import { SECTION_META } from "@/lib/site";

export const metadata: Metadata = { title: "Lifestyle", description: SECTION_META.lifestyle.lede };

type Props = { searchParams: Promise<{ topic?: string }> };

export default async function LifestylePage({ searchParams }: Props) {
  const { topic } = await searchParams;
  return (
    <SectionPage lane="lifestyle" topic={topic}>
      <LifestyleModule />
    </SectionPage>
  );
}
