"use client";

import { Fragment, useMemo, useState } from "react";
import type { Term } from "@/lib/content-types";
import { saveTerm, termKey, termStatus, type TermStatus } from "@/lib/progress";
import { useProgress } from "./progress-provider";

type Segment = { kind: "term"; text: string; term: Term } | { kind: "word"; text: string } | { kind: "gap"; text: string };

const escapeRe = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

function splitSentences(paragraph: string): string[] {
  return paragraph.split(/(?<=[.!?])\s+(?=[A-Z("“])/);
}

function segment(sentence: string, terms: Term[]): Segment[] {
  const sorted = [...terms].sort((a, b) => b.term.length - a.term.length);
  // Khớp cả dạng số nhiều / chia động từ đơn giản: phase → phases, deploy → deployed
  const re = sorted.length ? new RegExp(`\\b(${sorted.map((t) => escapeRe(t.term)).join("|")})(?:s|es|d|ed|ing)?\\b`, "gi") : null;
  const out: Segment[] = [];
  const pushPlain = (s: string) => {
    for (const part of s.split(/([A-Za-z][A-Za-z'’-]*)/)) {
      if (!part) continue;
      out.push(/^[A-Za-z]/.test(part) ? { kind: "word", text: part } : { kind: "gap", text: part });
    }
  };
  let last = 0;
  if (re) {
    for (const m of sentence.matchAll(re)) {
      const idx = m.index ?? 0;
      pushPlain(sentence.slice(last, idx));
      const term = sorted.find((t) => t.term.toLowerCase() === m[1].toLowerCase())!;
      out.push({ kind: "term", text: m[0], term });
      last = idx + m[0].length;
    }
  }
  pushPlain(sentence.slice(last));
  return out;
}

interface Selection {
  word: string;
  sentence: string;
  term?: Term;
}

interface DictEntry {
  phonetic?: string;
  meanings: { partOfSpeech: string; definition: string }[];
}

async function lookup(word: string): Promise<DictEntry | null> {
  try {
    const res = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(word.toLowerCase())}`);
    if (!res.ok) return null;
    const data = (await res.json()) as { phonetic?: string; meanings: { partOfSpeech: string; definitions: { definition: string }[] }[] }[];
    const first = data[0];
    return {
      phonetic: first.phonetic,
      meanings: first.meanings.slice(0, 3).map((m) => ({ partOfSpeech: m.partOfSpeech, definition: m.definitions[0]?.definition ?? "" })),
    };
  } catch {
    return null;
  }
}

export const STATUS_LABEL: Record<TermStatus, string> = { new: "Từ mới", learning: "Đang học", known: "Đã biết" };

/** Đoạn đọc: thuật ngữ tô màu theo trạng thái, chạm để xem nghĩa và lưu; từ khác tra từ điển. */
export function ReadingText({ text, glossary, lessonId }: { text: string; glossary: Term[]; lessonId: string }) {
  const { progress, update } = useProgress();
  const [sel, setSel] = useState<Selection | null>(null);
  const [dict, setDict] = useState<{ word: string; entry: DictEntry | null; loading: boolean } | null>(null);

  // Đoạn cách nhau bằng dòng trống; trong một đoạn, xuống dòng đơn được giữ (danh sách)
  const paragraphs = useMemo(
    () =>
      text
        .trim()
        .split(/\n\s*\n/)
        .map((p) =>
          p
            .split("\n")
            .map((line) => line.trim())
            .filter(Boolean)
            .map((line) => splitSentences(line.replace(/\s+/g, " ")).map((s) => ({ s, segs: segment(s, glossary) }))),
        ),
    [text, glossary],
  );

  const open = async (s: Selection) => {
    setSel(s);
    if (s.term) {
      setDict(null);
      return;
    }
    setDict({ word: s.word, entry: null, loading: true });
    const entry = await lookup(s.word);
    setDict((d) => (d && d.word === s.word ? { word: s.word, entry, loading: false } : d));
  };

  const status = sel ? termStatus(progress, sel.term?.term ?? sel.word) : "new";
  const saved = sel ? !!progress.terms[termKey(sel.term?.term ?? sel.word)] : false;

  const save = () => {
    if (!sel) return;
    if (sel.term) {
      const t = sel.term;
      update((p) => saveTerm(p, { term: t.term, definitionEn: t.definitionEn, meaningVi: t.meaningVi, sentence: sel.sentence, lessonId }, new Date()));
    } else {
      const def = dict?.entry?.meanings[0];
      update((p) =>
        saveTerm(
          p,
          { term: sel.word.toLowerCase(), definitionEn: def ? `(${def.partOfSpeech}) ${def.definition}` : "", meaningVi: "", sentence: sel.sentence, lessonId },
          new Date(),
        ),
      );
    }
  };

  return (
    <div className="reading-wrap">
      <div className="reading-text" lang="en">
        {paragraphs.map((lines, pi) => (
          <p key={pi}>
            {lines.map((sentences, li) => (
              <Fragment key={li}>
                {li > 0 && <br />}
            {sentences.map(({ s, segs }, si) => (
              <Fragment key={si}>
                {si > 0 && " "}
                {segs.map((seg, i) => {
                  if (seg.kind === "gap") return <Fragment key={i}>{seg.text}</Fragment>;
                  if (seg.kind === "term") {
                    const st = termStatus(progress, seg.term.term);
                    return (
                      <button key={i} type="button" className={`tok term st-${st}`} onClick={() => open({ word: seg.text, sentence: s, term: seg.term })}>
                        {seg.text}
                      </button>
                    );
                  }
                  return (
                    <span key={i} className="tok word" role="button" tabIndex={-1} onClick={() => open({ word: seg.text, sentence: s })}>
                      {seg.text}
                    </span>
                  );
                })}
              </Fragment>
            ))}
              </Fragment>
            ))}
          </p>
        ))}
      </div>

      {sel && (
        <aside className="word-panel" aria-live="polite">
          <div className="word-panel-head">
            <strong lang="en">{sel.term?.term ?? sel.word}</strong>
            {sel.term && <span className="pos">{sel.term.pos}</span>}
            <span className={`status st-${status}`}>{STATUS_LABEL[status]}</span>
            <button type="button" className="close" aria-label="Đóng" onClick={() => setSel(null)}>
              ×
            </button>
          </div>
          {sel.term ? (
            <>
              <p className="meaning-vi">{sel.term.meaningVi}</p>
              <p className="def-en" lang="en">
                {sel.term.definitionEn}
              </p>
            </>
          ) : dict?.loading ? (
            <p className="muted">Đang tra từ điển…</p>
          ) : dict?.entry ? (
            <>
              {dict.entry.phonetic && <p className="muted">{dict.entry.phonetic}</p>}
              <ul className="dict" lang="en">
                {dict.entry.meanings.map((m, i) => (
                  <li key={i}>
                    <em>{m.partOfSpeech}</em> {m.definition}
                  </li>
                ))}
              </ul>
              <p className="attrib">
                Từ điển: <a href="https://dictionaryapi.dev/">Free Dictionary API</a>, dữ liệu Wiktionary (CC BY-SA)
              </p>
            </>
          ) : (
            <p className="muted">Không tìm thấy trong từ điển. Vẫn có thể lưu kèm câu gốc.</p>
          )}
          <div className="word-panel-actions">
            <button type="button" className="btn" disabled={saved} onClick={save}>
              {saved ? "Đã có trong sổ từ" : "Lưu vào sổ từ"}
            </button>
          </div>
        </aside>
      )}
    </div>
  );
}
