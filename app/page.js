import { Suspense } from "react";
import Filters from "@/components/Filters";
import SearchForm from "@/components/SearchForm";
import SortOrder from "@/components/SortOrder";
import JobCard from "@/components/JobCard";
import EmptyState from "@/components/EmptyState";
import Pagination from "@/components/Pagination";
import { filterAndSortJobs } from "@/lib/jobs";

export const dynamic = "force-dynamic";

const ITEMS_PER_PAGE = 12;

export default async function HomePage({ searchParams }) {
  const resolvedParams = await searchParams;

  const parseMultiParam = (value) => {
    if (!value) return [];
    if (Array.isArray(value)) return value;
    return value.split(",").map((s) => s.trim()).filter(Boolean);
  };

  const categories = parseMultiParam(resolvedParams?.category);
  const jobTypes = parseMultiParam(resolvedParams?.jobType);
  const workModes = parseMultiParam(resolvedParams?.workMode);
  const experiences = parseMultiParam(resolvedParams?.experience);
  const sort = resolvedParams?.sort || "newest";
  const search = resolvedParams?.search || "";
  const location = resolvedParams?.location || "";
  const currentPage = Math.max(1, parseInt(resolvedParams?.page || "1", 10));

  const allFilteredJobs = filterAndSortJobs({
    categories,
    jobTypes,
    workModes,
    experiences,
    sort,
    search,
    location,
  });

  const totalJobs = allFilteredJobs.length;
  const totalPages = Math.ceil(totalJobs / ITEMS_PER_PAGE);
  const paginatedJobs = allFilteredJobs.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8 md:px-7">
      <div className="mx-auto grid max-w-[1320px] gap-6 lg:grid-cols-[275px_minmax(0,1fr)]">
        {/* Left Sidebar: Filters */}
        <Suspense fallback={<aside className="w-[275px] bg-white rounded-2xl h-96" />}>
          <Filters />
        </Suspense>

        {/* Right Content Area */}
        <div className="min-w-0">
          {/* Hero Banner with Search */}
          <section className="rounded-2xl border border-slate-200/80 bg-white p-7 shadow-xs">
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700">
                ✦ Verified Opportunities
              </span>
            </div>
            <h1 className="mt-3 text-2xl md:text-3xl font-extrabold tracking-tight text-slate-900">
              Find your dream job here!
            </h1>
            <p className="mt-1.5 text-sm leading-6 text-slate-500">
              Explore our newest curated job opportunities to discover and apply
              for top positions.
            </p>
            <Suspense fallback={null}>
              <SearchForm />
            </Suspense>
          </section>

          {/* Results Header: Count & Sort */}
          <div className="my-6 flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-base font-bold text-slate-800">
              Showing{" "}
              <strong className="font-extrabold text-emerald-600" id="result-count">
                {totalJobs}
              </strong>{" "}
              available jobs
            </h2>
            <Suspense fallback={null}>
              <SortOrder />
            </Suspense>
          </div>

          <span id="jobs"></span>

          {/* Job Cards Grid */}
          <div
            aria-live="polite"
            className="grid gap-5 md:grid-cols-2 xl:grid-cols-3"
            id="job-grid"
          >
            {paginatedJobs.length > 0 ? (
              paginatedJobs.map((job) => <JobCard key={job.id} job={job} />)
            ) : (
              <EmptyState />
            )}
          </div>

          {/* Pagination */}
          <Suspense fallback={null}>
            <Pagination currentPage={currentPage} totalPages={totalPages} />
          </Suspense>
        </div>
      </div>
    </main>
  );
}
