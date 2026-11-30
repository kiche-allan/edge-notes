import type { Metadata } from "next";
import SectionPage from "@/components/SectionPage";
import HealthModule from "@/components/sections/Health";
import { SECTION_META } from "@/lib/site";

export const metadata: Metadata = { title: "Health", description: SECTION_META.health.lede };

type Props = { searchParams: Promise<{ topic?: string }> };

export default async function HealthPage({ searchParams }: Props) {
  const { topic } = await searchParams;
  return (
    <SectionPage lane="health" topic={topic}>
      <HealthModule />
    </SectionPage>
  );
}
