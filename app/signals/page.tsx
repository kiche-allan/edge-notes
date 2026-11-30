import type { Metadata } from "next";
import SectionPage from "@/components/SectionPage";
import SignalsModule from "@/components/sections/Signals";
import { SECTION_META } from "@/lib/site";

export const metadata: Metadata = { title: "Signals", description: SECTION_META.signals.lede };

type Props = { searchParams: Promise<{ topic?: string }> };

export default async function SignalsPage({ searchParams }: Props) {
  const { topic } = await searchParams;
  return (
    <SectionPage lane="signals" topic={topic}>
      <SignalsModule />
    </SectionPage>
  );
}
