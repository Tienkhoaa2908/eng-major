import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getLesson, getOutline, interleavedQuestions, isAuthored, lessons, outline } from "@/content";
import { LessonPlayer } from "@/components/lesson-player";
import type { LessonOutline } from "@/lib/content-types";

export const dynamicParams = false;

export function generateStaticParams() {
  return lessons.map((l) => ({ id: l.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const l = getLesson(id);
  return { title: l ? `Bài ${l.number}. ${l.title.vi} — eng-major` : "eng-major" };
}

export default async function LessonPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const lesson = getLesson(id);
  if (!lesson) notFound();
  const interleaved = interleavedQuestions(lesson).map((x) => ({ ...x, lessonTitle: `Bài ${getOutline(x.lessonId)?.number}` }));
  const prerequisites = lesson.prerequisites.map((p) => getOutline(p)).filter((o): o is LessonOutline => !!o);
  const next = outline.find((o) => o.number === lesson.number + 1);
  return (
    <LessonPlayer
      lesson={lesson}
      interleaved={interleaved}
      prerequisites={prerequisites}
      next={next}
      nextAuthored={next ? isAuthored(next.id) : false}
    />
  );
}
