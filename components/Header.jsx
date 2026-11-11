import Link from "next/link";
import jobsData from "@/data/jobs.json";

export default function Header() {
  const totalCount = jobsData.length;

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur">
      <div className="mx-auto flex min-h-20 max-w-[1320px] items-center justify-between gap-5 px-5 lg:px-10">
        <Link
          className="flex items-center gap-2 text-[23px] font-extrabold tracking-tight text-emerald-950 no-underline"
          href="/"
        >
          <span className="grid size-10 place-items-center rounded-xl bg-emerald-600 text-xl font-black text-white shadow-xs">
            ↗
          </span>
          <span>
            Career<span className="text-emerald-600">Hub</span>
          </span>
        </Link>
        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-1.5 rounded-full bg-slate-100/80 p-1 md:flex"
        >
          <Link
            className="rounded-full px-4 py-2 text-sm font-semibold transition bg-white text-emerald-700 shadow-xs"
            href="/"
          >
            Find Jobs
          </Link>
          <Link
            className="rounded-full px-4 py-2 text-sm font-semibold transition hover:bg-white hover:text-emerald-700 text-slate-600"
            href="/#jobs"
          >
            Explore Roles
          </Link>
        </nav>
        <div className="flex items-center gap-3">
          <span className="hidden rounded-full border border-emerald-100 bg-emerald-50 px-3.5 py-1.5 text-xs font-semibold text-emerald-700 lg:inline-flex">
            {totalCount} curated roles
          </span>
          <Link
            className="inline-flex items-center justify-center rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white no-underline shadow-xs transition hover:bg-emerald-700"
            href="/#jobs"
          >
            Explore jobs ↗
          </Link>
        </div>
      </div>
    </header>
  );
}
