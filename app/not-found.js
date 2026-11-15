import Link from "next/link";

export const metadata = {
  title: "Page Not Found | CareerHub",
  description: "The job or page you are looking for does not exist.",
};

export default function NotFound() {
  return (
    <main className="grid min-h-[70vh] place-items-center bg-[#f7f8fc] px-5 py-16">
      <div className="w-full max-w-[640px] rounded-3xl border border-slate-100 bg-white px-7 py-14 text-center shadow-sm md:px-14">
        <div className="mx-auto mb-5 grid size-16 place-items-center rounded-2xl bg-emerald-50 text-4xl text-emerald-600">
          ⌕
        </div>
        <p className="mx-auto mt-4 max-w-lg text-sm leading-7 text-slate-500 font-semibold tracking-wider">
          PAGE NOT FOUND
        </p>
        <div className="text-[100px] font-black leading-none tracking-tight text-emerald-600 md:text-[132px]">
          404
        </div>
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-emerald-950">
          Looks like this opportunity got away.
        </h1>
        <p className="mx-auto mt-4 max-w-lg text-sm leading-7 text-slate-500">
          The page you're looking for doesn't exist or the job may have moved.
          There are plenty of other opportunities to discover.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            className="inline-flex items-center justify-center rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white no-underline shadow-sm transition hover:bg-emerald-700"
            href="/"
          >
            Explore all jobs ↗
          </Link>
          <Link
            className="inline-flex items-center rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-emerald-900 hover:bg-slate-50"
            href="/jobs/frontend-engineer-1"
          >
            View a sample job
          </Link>
        </div>
      </div>
    </main>
  );
}
