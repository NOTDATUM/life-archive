const events = [
  {
    id: 1,
    title: "Next.js 레이아웃 공부",
    date: "2026.06.02",
    time: "20:00",
  },
  {
    id: 2,
    title: "Life Archive 화면 설계",
    date: "2026.06.03",
    time: "21:00",
  },
];

export default function CalendarPage() {
  return (
    <div className="space-y-6">
      <section>
        <p className="text-sm font-medium text-slate-500">Calendar</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-950">
          일정 기록
        </h1>
        <p className="mt-3 text-slate-600">
          앞으로의 일정과 지나간 일정을 기록합니다.
        </p>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-slate-950">다가오는 일정</h2>

        <div className="mt-5 space-y-3">
          {events.map((event) => (
            <article
              key={event.id}
              className="flex items-center justify-between rounded-xl bg-slate-50 px-4 py-3"
            >
              <div>
                <p className="font-medium text-slate-950">{event.title}</p>
                <p className="mt-1 text-sm text-slate-500">{event.date}</p>
              </div>
              <p className="text-sm font-medium text-slate-500">
                {event.time}
              </p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}