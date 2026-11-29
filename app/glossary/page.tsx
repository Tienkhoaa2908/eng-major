import type { Metadata } from "next";
import { outline } from "@/content";
import { GlossaryView } from "@/components/glossary-view";

export const metadata: Metadata = { title: "Sổ từ — eng-major" };

export default function GlossaryPage() {
  const lessonTitles = Object.fromEntries(outline.map((o) => [o.id, `Bài ${o.number}. ${o.title.vi}`]));
  return (
    <section className="page">
      <h1>Sổ từ</h1>
      <GlossaryView lessonTitles={lessonTitles} />
    </section>
  );
}
