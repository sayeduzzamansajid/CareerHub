import Link from "next/link";

export default function EmptyState() {
  return (
    <div className="col-span-full flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
      <div className="grid size-16 place-items-center rounded-2xl bg-emerald-50 text-3xl text-emerald-600">
        ⌕
      </div>
      <h3 className="mt-4 text-lg font-bold text-slate-800">No jobs found</h3>
      <p className="mt-1 text-sm text-slate-500 max-w-sm">
        We couldn't find any opportunities matching your selected filters. Try
        adjusting or clearing your filters to see more results.
      </p>
      <Link
        href="/"
        className="mt-5 inline-flex items-center justify-center rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition hover:bg-emerald-700"
      >
        Clear all filters
      </Link>
    </div>
  );
}
