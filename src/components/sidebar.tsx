import Link from "next/link";

const navigationItems = [
  {
    label: "Dashboard",
    href: "/",
  },
  {
    label: "Posts",
    href: "/posts",
  },
  {
    label: "Study",
    href: "/study",
  },
  {
    label: "Calendar",
    href: "/calendar",
  },
  {
    label: "Finance",
    href: "/finance",
  },
];

export function Sidebar() {
  return (
    <aside className="hidden min-h-screen w-64 border-r border-slate-200 bg-white px-5 py-6 md:block">
      <div>
        <p className="text-xl font-bold tracking-tight text-slate-950">
          Life Archive
        </p>
        <p className="mt-1 text-sm text-slate-500">Personal 기록 저장소</p>
      </div>

      <nav className="mt-8 space-y-1">
        {navigationItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="block rounded-xl px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-950"
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </aside>
  );
}