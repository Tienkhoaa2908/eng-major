import type { Passage } from "@/lib/content-types";

export function PassageCard({ passage }: { passage: Passage }) {
  const { title, level, source, glossary, questions, conceptNote } = passage;
  return (
    <article className="card">
      <header className="card-head">
        <h3>{title}</h3>
        <span className="level" title="Độ khó tiếng Anh (ước lượng CEFR)">
          {level}
        </span>
      </header>
      <p className="card-idea">{conceptNote.keyIdeas[0]}</p>
      <dl className="card-meta">
        <div>
          <dt>Thuật ngữ</dt>
          <dd>{glossary.length}</dd>
        </div>
        <div>
          <dt>Câu hỏi</dt>
          <dd>{questions.length}</dd>
        </div>
        <div>
          <dt>Giấy phép</dt>
          <dd>{source.license}</dd>
        </div>
      </dl>
      <p className="card-source">
        Nguồn:{" "}
        <a href={source.url} target="_blank" rel="noreferrer">
          {source.title}
        </a>
      </p>
    </article>
  );
}
