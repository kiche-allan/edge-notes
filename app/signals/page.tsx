import type { Metadata } from "next";
import SectionPage from "@/components/SectionPage";
import SignalsModule from "@/components/sections/Signals";
import { SECTION_META } from "@/lib/site";

export const metadata: Metadata = { title: "Signals", description: SECTION_META.signals.lede };


export default function SignalsPage() {
  return (
    <SectionPage lane="signals">
      <SignalsModule />
    </SectionPage>
  );
}
