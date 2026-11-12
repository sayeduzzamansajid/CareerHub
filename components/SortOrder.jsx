"use client";

import { useRouter, useSearchParams, usePathname } from "next/navigation";

export default function SortOrder() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const currentSort = searchParams.get("sort") || "newest";

  const handleSortChange = (e) => {
    const value = e.target.value;
    const params = new URLSearchParams(searchParams.toString());
    if (value && value !== "newest") {
      params.set("sort", value);
    } else {
      params.delete("sort");
    }
    params.delete("page");

    const qs = params.toString();
    router.push(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };

  return (
    <div className="flex items-center gap-2 text-sm text-slate-500 font-medium">
      <span>Sort By:</span>
      <div className="relative inline-flex items-center">
        <select
          aria-label="Sort jobs"
          className="appearance-none rounded-lg border border-slate-200 bg-white pl-3.5 pr-8 py-2 text-sm font-semibold text-emerald-950 outline-none cursor-pointer hover:border-emerald-300 focus:border-emerald-500 shadow-xs transition"
          id="sort-order"
          value={currentSort}
          onChange={handleSortChange}
        >
          <option value="newest">Newest</option>
          <option value="oldest">Oldest</option>
          <option value="salary">Top Salary</option>
          <option value="az">A–Z</option>
        </select>
        <svg
          className="pointer-events-none absolute right-2.5 size-4 text-slate-500"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="m19.5 8.25-7.5 7.5-7.5-7.5"
          />
        </svg>
      </div>
    </div>
  );
}
