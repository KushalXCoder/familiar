import type { Metadata } from "next";
import { CreatorNote } from "@/components/creator-note";
import { ExperienceLibrary } from "@/components/experiences/experience-library";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export const metadata: Metadata = {
  title: "Explore experiences | Familiar",
  description:
    "Find a calm, guided way to prepare for a new place, conversation, or everyday experience.",
};

export default function ExperiencesPage() {
  return (
    <div id="top" className="min-h-screen">
      <SiteHeader page="experiences" />
      <main>
        <ExperienceLibrary />
      </main>
      <SiteFooter />
      <CreatorNote />
    </div>
  );
}
