const posts = [
  {
    id: 1,
    title: "Life Archive 프로젝트 아이디어",
    description: "개인 기록 웹앱에서 필요한 핵심 기능 정리",
    date: "2026.06.01",
  },
  {
    id: 2,
    title: "좋은 기록 시스템의 조건",
    description: "언제든 빠르게 쓰고, 나중에 쉽게 찾을 수 있어야 한다.",
    date: "2026.05.31",
  },
];

export default function PostsPage() {
  return (
    <div className="space-y-6">
      <section>
        <p className="text-sm font-medium text-slate-500">Posts</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-950">
          게시물 기록
        </h1>
        <p className="mt-3 text-slate-600">
          생각나는 아이디어와 메모를 저장합니다.
        </p>
      </section>

      <section className="space-y-3">
        {posts.map((post) => (
          <article
            key={post.id}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="text-lg font-semibold text-slate-950">
                  {post.title}
                </h2>
                <p className="mt-2 text-sm text-slate-500">
                  {post.description}
                </p>
              </div>
              <p className="shrink-0 text-sm text-slate-400">{post.date}</p>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}