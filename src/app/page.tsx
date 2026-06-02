const recentItems = [
  {
    title: "React component 구조 정리",
    type: "공부 기록",
    date: "2026.06.02",
  },
  {
    title: "Life Archive 아이디어 정리",
    type: "게시물",
    date: "2026.06.01",
  },
  {
    title: "6월 개발 계획",
    type: "일정",
    date: "2026.06.01",
  },
];

const summaryCards = [
  {
    title: "게시물",
    value: "12",
    description: "기록한 생각과 아이디어",
  },
  {
    title: "공부 기록",
    value: "8",
    description: "정리한 학습 노트",
  },
  {
    title: "일정",
    value: "5",
    description: "이번 주 예정된 일정",
  },
  {
    title: "재정 기록",
    value: "₩320,000",
    description: "이번 달 지출",
  },
];

export default function Home() {
  return (
    <div className="space-y-8">
      <section>
        <p className="text-sm font-medium text-slate-500">Dashboard</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-950">
          오늘의 기록
        </h1>
        <p className="mt-3 text-slate-600">
          일정, 생각, 공부 기록, 재정 상태를 한 곳에서 확인합니다.
        </p>
      </section>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {summaryCards.map((card) => (
          <article
            key={card.title}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
          >
            <p className="text-sm font-medium text-slate-500">{card.title}</p>
            <p className="mt-3 text-3xl font-bold text-slate-950">
              {card.value}
            </p>
            <p className="mt-2 text-sm text-slate-500">{card.description}</p>
          </article>
        ))}
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="mb-5 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold text-slate-950">최근 기록</h2>
            <p className="mt-1 text-sm text-slate-500">
              최근에 작성하거나 수정한 기록입니다.
            </p>
          </div>
        </div>

        <div className="divide-y divide-slate-100">
          {recentItems.map((item) => (
            <div
              key={item.title}
              className="flex items-center justify-between py-4"
            >
              <div>
                <p className="font-medium text-slate-950">{item.title}</p>
                <p className="mt-1 text-sm text-slate-500">{item.type}</p>
              </div>
              <p className="text-sm text-slate-400">{item.date}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}