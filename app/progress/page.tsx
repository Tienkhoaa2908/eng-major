import type { Metadata } from "next";
import { outline } from "@/content";
import { ProgressView } from "@/components/progress-view";

export const metadata: Metadata = { title: "Tiến độ — eng-major" };

export default function ProgressPage() {
  return (
    <section className="page">
      <h1>Tiến độ và cài đặt</h1>
      <ProgressView outline={outline} />
    </section>
  );
}
