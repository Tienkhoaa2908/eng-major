import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getModule, getOutline, lessonsOfModule, moduleTestPool, modules } from "@/content";
import { ModuleTest } from "@/components/module-test";

export const dynamicParams = false;

export function generateStaticParams() {
  return modules.filter((m) => lessonsOfModule(m.id).length > 0).map((m) => ({ id: m.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const m = getModule(id);
  return { title: m ? `Kiểm tra module ${m.number} — eng-major` : "eng-major" };
}

export default async function ModulePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const m = getModule(id);
  if (!m) notFound();
  const pool = moduleTestPool(id).map((x) => {
    const o = getOutline(x.lessonId);
    return { key: `${x.lessonId}:${x.question.id}`, lessonTitle: `Bài ${o?.number}`, question: x.question };
  });
  return (
    <section className="page narrow">
      <h1>
        Kiểm tra module {m.number}: {m.title.vi}
      </h1>
      <ModuleTest moduleId={id} pool={pool} />
    </section>
  );
}
