"use client";

import { useRouter, useSearchParams, usePathname } from "next/navigation";

const CATEGORIES = [
  "Engineering",
  "Design",
  "Marketing",
  "Data",
  "Business",
];

const JOB_TYPES = ["Remote", "Hybrid", "On-site"];

const EXPERIENCES = ["Entry Level", "Mid Level", "Senior"];

export default function Filters() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // Parse multi-value params from comma separated or multiple entries
  const getFilterValues = (key) => {
    const raw = searchParams.get(key);
    if (!raw) return [];
    return raw.split(",").map((s) => s.trim()).filter(Boolean);
  };

  const selectedCategories = getFilterValues("category");
  const selectedJobTypes = getFilterValues("jobType");
  const selectedExperiences = getFilterValues("experience");

  const updateFilters = (key, value) => {
    const current = getFilterValues(key);
    let next;
    if (current.includes(value)) {
      next = current.filter((item) => item !== value);
    } else {
      next = [...current, value];
    }

    const params = new URLSearchParams(searchParams.toString());
    if (next.length > 0) {
      params.set(key, next.join(","));
    } else {
      params.delete(key);
    }

    // Reset pagination to page 1 if present
    params.delete("page");

    const qs = params.toString();
    router.push(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };

  const handleReset = () => {
    // Preserve sort or clear all filter params
    const params = new URLSearchParams(searchParams.toString());
    params.delete("category");
    params.delete("jobType");
    params.delete("experience");
    params.delete("page");
    params.delete("search");
    params.delete("location");

    const qs = params.toString();
    router.push(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };

  const hasActiveFilters =
    selectedCategories.length > 0 ||
    selectedJobTypes.length > 0 ||
    selectedExperiences.length > 0;

  return (
    <aside className="self-start lg:sticky lg:top-24 rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs max-h-[calc(100vh-7rem)] overflow-y-auto">
      <div className="flex items-center justify-between border-b border-slate-100 pb-4">
        <h2 className="text-sm font-bold uppercase tracking-[0.14em] text-slate-900">
          Filters
        </h2>
        {hasActiveFilters && (
          <button
            className="text-xs font-semibold text-emerald-600 hover:text-emerald-700 hover:underline cursor-pointer"
            id="reset-filters"
            type="button"
            onClick={handleReset}
          >
            Reset All
          </button>
        )}
      </div>

      {/* Category Filter */}
      <section className="border-b border-slate-100 py-4.5">
        <h3 className="text-xs font-bold uppercase tracking-[0.12em] text-slate-400">
          Category
        </h3>
        <div className="mt-3.5 flex flex-col gap-y-3">
          {CATEGORIES.map((cat) => {
            const checked = selectedCategories.includes(cat);
            return (
              <label
                key={cat}
                className="flex items-center gap-2.5 text-xs font-medium text-slate-600 hover:text-slate-900 cursor-pointer select-none"
              >
                <input
                  className="size-4 rounded accent-emerald-600 cursor-pointer"
                  type="checkbox"
                  value={cat}
                  checked={checked}
                  onChange={() => updateFilters("category", cat)}
                />
                <span>{cat}</span>
              </label>
            );
          })}
        </div>
      </section>

      {/* Job Type Filter */}
      <section className="border-b border-slate-100 py-4.5">
        <h3 className="text-xs font-bold uppercase tracking-[0.12em] text-slate-400">
          Job Type
        </h3>
        <div className="mt-3.5 flex flex-col gap-y-3">
          {JOB_TYPES.map((type) => {
            const checked = selectedJobTypes.includes(type);
            return (
              <label
                key={type}
                className="flex items-center gap-2.5 text-xs font-medium text-slate-600 hover:text-slate-900 cursor-pointer select-none"
              >
                <input
                  className="size-4 rounded accent-emerald-600 cursor-pointer"
                  type="checkbox"
                  value={type}
                  checked={checked}
                  onChange={() => updateFilters("jobType", type)}
                />
                <span>{type}</span>
              </label>
            );
          })}
        </div>
      </section>

      {/* Experience Filter */}
      <section className="py-4.5">
        <h3 className="text-xs font-bold uppercase tracking-[0.12em] text-slate-400">
          Experience Level
        </h3>
        <div className="mt-3.5 flex flex-col gap-y-3">
          {EXPERIENCES.map((exp) => {
            const checked = selectedExperiences.includes(exp);
            return (
              <label
                key={exp}
                className="flex items-center gap-2.5 text-xs font-medium text-slate-600 hover:text-slate-900 cursor-pointer select-none"
              >
                <input
                  className="size-4 rounded accent-emerald-600 cursor-pointer"
                  type="checkbox"
                  value={exp}
                  checked={checked}
                  onChange={() => updateFilters("experience", exp)}
                />
                <span>{exp}</span>
              </label>
            );
          })}
        </div>
      </section>
    </aside>
  );
}
