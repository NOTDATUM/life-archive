const studyNotes = [
  {
    id: 1,
    title: "Web Development",
    children: ["Next.js App Router", "React Component", "Tailwind CSS"],
  },
  {
    id: 2,
    title: "Database",
    children: ["PostgreSQL 기초", "Prisma Schema"],
  },
];

export default function StudyPage() {
  return (
    <div className="space-y-6">
      <section>
        <p className="text-sm font-medium text-slate-500">Study</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-950">
          공부 기록
        </h1>
        <p className="mt-3 text-slate-600">
          공부한 내용을 계층적으로 정리합니다.
        </p>
      </section>

      <section className="grid gap-4 md:grid-cols-2">
        {studyNotes.map((note) => (
          <article
            key={note.id}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
          >
            <h2 className="text-lg font-semibold text-slate-950">
              {note.title}
            </h2>

            <ul className="mt-4 space-y-2">
              {note.children.map((child) => (
                <li
                  key={child}
                  className="rounded-xl bg-slate-50 px-3 py-2 text-sm text-slate-600"
                >
                  {child}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </section>
    </div>
  );
}