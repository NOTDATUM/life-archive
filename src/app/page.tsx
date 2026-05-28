export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <section className="mx-auto flex min-h-screen max-w-5xl flex-col justify-center px-6">
        <p className="mb-4 text-sm font-medium text-slate-400">
          Life Archive
        </p>

        <h1 className="max-w-3xl text-5xl font-bold tracking-tight">
          기록하고, 정리하고, 다시 꺼내보는 나만의 인생 아카이브
        </h1>

        <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
          일정, 생각, 공부 기록, 재정 상태를 한 곳에 모아 관리하는
          개인 기록 웹앱입니다.
        </p>

        <div className="mt-10 flex gap-4">
          <button className="rounded-xl bg-white px-5 py-3 font-medium text-slate-950">
            시작하기
          </button>
          <button className="rounded-xl border border-slate-700 px-5 py-3 font-medium text-slate-200">
            기록 보기
          </button>
        </div>
      </section>
    </main>
  );
}