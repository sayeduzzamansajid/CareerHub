"use client";

import { useRouter, useSearchParams, usePathname } from "next/navigation";

const JOB_TYPES = [
  "Full-Time",
  "Part-Time",
  "Contractual",
  "Freelance",
  "Internship",
];

const WORK_MODES = ["On-site", "Remote", "Hybrid"];

const EXPERIENCES = ["Entry Level", "Mid Level", "Senior"];

const CATEGORIES = [
  "Engineering",
  "Design",
  "Data",
  "Marketing",
  "Business",
  "Content",
];

export default function Filters() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const getFilterValues = (key) => {
    const raw = searchParams.get(key);
    if (!raw) return [];
    return raw
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
  };

  const selectedJobTypes = getFilterValues("jobType");
  const selectedWorkModes = getFilterValues("workMode");
  const selectedExperiences = getFilterValues("experience");
  const selectedCategories = getFilterValues("category");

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

    params.delete("page");

    const qs = params.toString();
    router.push(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };

  const handleReset = () => {
    const params = new URLSearchParams(searchParams.toString());
    params.delete("category");
    params.delete("jobType");
    params.delete("workMode");
    params.delete("experience");
    params.delete("page");
    params.delete("search");
    params.delete("location");

    const qs = params.toString();
    router.push(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };

  const hasActiveFilters =
    selectedJobTypes.length > 0 ||
    selectedWorkModes.length > 0 ||
    selectedExperiences.length > 0 ||
    selectedCategories.length > 0;

  return (
    <aside className="self-start lg:sticky lg:top-24 rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs max-h-[calc(100vh-7rem)] overflow-y-auto">
      {/* Header */}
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

      {/* 1. Job Type */}
      <section className="border-b border-slate-100 py-4.5 last:border-0">
        <h3 className="text-xs font-bold uppercase tracking-[0.12em] text-slate-400">
          Job Type
        </h3>
        <div className="mt-3.5 grid grid-cols-2 gap-x-3 gap-y-3">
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

      {/* 2. Work Location */}
      <section className="border-b border-slate-100 py-4.5 last:border-0">
        <h3 className="text-xs font-bold uppercase tracking-[0.12em] text-slate-400">
          Work Location
        </h3>
        <div className="mt-3.5 grid grid-cols-2 gap-x-3 gap-y-3">
          {WORK_MODES.map((mode) => {
            const checked = selectedWorkModes.includes(mode);
            return (
              <label
                key={mode}
                className="flex items-center gap-2.5 text-xs font-medium text-slate-600 hover:text-slate-900 cursor-pointer select-none"
              >
                <input
                  className="size-4 rounded accent-emerald-600 cursor-pointer"
                  type="checkbox"
                  value={mode}
                  checked={checked}
                  onChange={() => updateFilters("workMode", mode)}
                />
                <span>{mode}</span>
              </label>
            );
          })}
        </div>
      </section>

      {/* 3. Experience Level */}
      <section className="border-b border-slate-100 py-4.5 last:border-0">
        <h3 className="text-xs font-bold uppercase tracking-[0.12em] text-slate-400">
          Experience Level
        </h3>
        <div className="mt-3.5 grid grid-cols-2 gap-x-3 gap-y-3">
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

      {/* 4. Category */}
      <section className="border-b border-slate-100 py-4.5 last:border-0 extra">
        <h3 className="text-xs font-bold uppercase tracking-[0.12em] text-slate-400">
          Category
        </h3>
        <div className="mt-3.5 grid grid-cols-2 gap-x-3 gap-y-3">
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
    </aside>
  );
}
