const transactions = [
  {
    id: 1,
    title: "카페",
    category: "식비",
    amount: "-₩5,500",
    date: "2026.06.02",
  },
  {
    id: 2,
    title: "과외비",
    category: "수입",
    amount: "+₩300,000",
    date: "2026.06.01",
  },
];

export default function FinancePage() {
  return (
    <div className="space-y-6">
      <section>
        <p className="text-sm font-medium text-slate-500">Finance</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-950">
          재정 기록
        </h1>
        <p className="mt-3 text-slate-600">
          수입과 지출을 기록하고 월별 흐름을 확인합니다.
        </p>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-sm font-medium text-slate-500">이번 달 수입</p>
          <p className="mt-3 text-2xl font-bold text-slate-950">₩300,000</p>
        </article>

        <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-sm font-medium text-slate-500">이번 달 지출</p>
          <p className="mt-3 text-2xl font-bold text-slate-950">₩5,500</p>
        </article>

        <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-sm font-medium text-slate-500">잔액 변화</p>
          <p className="mt-3 text-2xl font-bold text-slate-950">+₩294,500</p>
        </article>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-slate-950">최근 거래</h2>

        <div className="mt-5 divide-y divide-slate-100">
          {transactions.map((transaction) => (
            <div
              key={transaction.id}
              className="flex items-center justify-between py-4"
            >
              <div>
                <p className="font-medium text-slate-950">
                  {transaction.title}
                </p>
                <p className="mt-1 text-sm text-slate-500">
                  {transaction.category} · {transaction.date}
                </p>
              </div>

              <p className="font-semibold text-slate-950">
                {transaction.amount}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}