import Link from "next/link";
import { notFound } from "next/navigation";
import JobCard from "@/components/JobCard";
import {
  getJobBySlug,
  getSimilarJobs,
  getAllJobs,
  formatSalary,
  formatDate,
} from "@/lib/jobs";

export async function generateStaticParams() {
  const jobs = getAllJobs();
  return jobs.map((job) => ({
    slug: job.slug,
  }));
}

export async function generateMetadata({ params }) {
  const resolvedParams = await params;
  const job = getJobBySlug(resolvedParams.slug);
  if (!job) {
    return {
      title: "Job Not Found | CareerHub",
    };
  }
  return {
    title: `${job.title} at ${job.company} | CareerHub`,
    description: job.description,
  };
}

export default async function JobDetailsPage({ params }) {
  const resolvedParams = await params;
  const job = getJobBySlug(resolvedParams.slug);

  if (!job) {
    notFound();
  }

  const similarJobs = getSimilarJobs(job, 6);
  const salaryString = formatSalary(
    job.salaryMin,
    job.salaryMax,
    job.currency,
    job.salaryPeriod
  );
  const formattedDate = formatDate(job.publishedAt);

  return (
    <main className="mx-auto min-h-screen max-w-[1320px] px-5 py-9 lg:px-10">
      {/* Breadcrumb */}
      <div className="mb-6 flex items-center gap-2 text-sm text-slate-500">
        <Link className="font-medium hover:text-emerald-700 transition" href="/">
          Find Jobs
        </Link>
        <span className="text-slate-300">/</span>
        <span className="text-slate-800 font-semibold">Job Details</span>
      </div>

      {/* Job Header Card */}
      <section className="flex flex-col justify-between gap-6 rounded-2xl border border-slate-200/80 bg-white p-7 shadow-xs md:flex-row">
        <div className="flex items-start gap-5">
          <div
            className="grid size-20 shrink-0 place-items-center rounded-2xl border border-slate-100 bg-white p-3.5 shadow-xs [&_img]:max-h-12 [&_img]:max-w-12"
            id="detail-logo"
          >
            {job.companyLogo ? (
              <img src={job.companyLogo} alt={`${job.company} logo`} />
            ) : (
              <span className="text-2xl font-bold text-slate-400">
                {job.company?.[0]}
              </span>
            )}
          </div>
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-100 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
              ✦ Career Opportunity
            </span>
            <h1
              className="mt-2 text-2xl md:text-3xl font-extrabold tracking-tight text-slate-900"
              id="detail-role"
            >
              {job.title}
            </h1>
            <p className="mt-1.5 text-sm text-slate-500">
              <span className="font-semibold text-slate-700" id="detail-company">
                {job.company}
              </span>{" "}
              · <span id="detail-location">{job.location}</span>
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <span
                className="rounded-md border border-emerald-100 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700"
                id="detail-type"
              >
                {job.jobType}
              </span>
              <span
                className="rounded-md border border-slate-200/70 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-600"
                id="detail-experience"
              >
                {job.experience}
              </span>
            </div>
          </div>
        </div>
        <div className="flex flex-col items-start justify-between gap-3 md:items-end">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.12em] text-slate-400">
              Offered Salary
            </span>
            <div
              className="mt-1 text-2xl font-extrabold text-slate-900"
              id="detail-salary"
            >
              {salaryString}
            </div>
          </div>
          <Link
            className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 shadow-xs transition hover:bg-slate-50 hover:text-slate-900"
            href="/"
          >
            ← All jobs
          </Link>
        </div>
      </section>

      {/* Main Content & Overview Grid */}
      <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">
        {/* Left: Role Details */}
        <article className="space-y-6 rounded-2xl border border-slate-200/80 bg-white p-7 shadow-xs">
          {job.description && (
            <section className="border-b border-slate-100 pb-6 last:border-0 last:pb-0">
              <h2 className="mb-3 text-lg font-bold text-slate-900">
                About this role
              </h2>
              <p
                className="text-sm leading-7 text-slate-600"
                id="detail-description"
              >
                {job.description}
              </p>
            </section>
          )}

          {job.responsibilities && job.responsibilities.length > 0 && (
            <section className="border-b border-slate-100 pb-6 last:border-0 last:pb-0">
              <h2 className="mb-3 text-lg font-bold text-slate-900">
                What you'll do
              </h2>
              <ul
                className="list-disc space-y-2 pl-5 text-sm leading-7 text-slate-600"
                id="detail-responsibilities"
              >
                {job.responsibilities.map((resp, i) => (
                  <li key={i}>{resp}</li>
                ))}
              </ul>
            </section>
          )}

          {job.requirements && job.requirements.length > 0 && (
            <section className="border-b border-slate-100 pb-6 last:border-0 last:pb-0">
              <h2 className="mb-3 text-lg font-bold text-slate-900">
                What we're looking for
              </h2>
              <ul
                className="list-disc space-y-2 pl-5 text-sm leading-7 text-slate-600"
                id="detail-requirements"
              >
                {job.requirements.map((req, i) => (
                  <li key={i}>{req}</li>
                ))}
              </ul>
            </section>
          )}

          {job.benefits && job.benefits.length > 0 && (
            <section className="border-b border-slate-100 pb-6 last:border-0 last:pb-0">
              <h2 className="mb-3 text-lg font-bold text-slate-900">
                Perks &amp; benefits
              </h2>
              <ul
                className="list-disc space-y-2 pl-5 text-sm leading-7 text-slate-600"
                id="detail-benefits"
              >
                {job.benefits.map((benefit, i) => (
                  <li key={i}>{benefit}</li>
                ))}
              </ul>
            </section>
          )}
        </article>

        {/* Right: JOB OVERVIEW Sidebar */}
        <aside className="self-start lg:sticky lg:top-24 rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs">
          <div className="border-b border-slate-100 pb-4">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-emerald-600">
              JOB OVERVIEW
            </p>
            <h3 className="mt-1 text-base font-bold text-slate-900">
              Job Summary
            </h3>
          </div>

          <div className="mt-5 space-y-4">
            {/* Date Posted */}
            <div className="flex items-center gap-3.5">
              <div className="grid size-10 shrink-0 place-items-center rounded-xl border border-emerald-100 bg-emerald-50 text-emerald-600">
                <svg
                  className="size-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  viewBox="0 0 24 24"
                >
                  <rect width="18" height="18" x="3" y="4" rx="2" ry="2" />
                  <line x1="16" x2="16" y1="2" y2="6" />
                  <line x1="8" x2="8" y1="2" y2="6" />
                  <line x1="3" x2="21" y1="10" y2="10" />
                </svg>
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-medium text-slate-400">Date Posted</p>
                <p
                  className="truncate text-sm font-semibold text-slate-800"
                  id="overview-published"
                >
                  {formattedDate}
                </p>
              </div>
            </div>

            {/* Employment Type */}
            <div className="flex items-center gap-3.5">
              <div className="grid size-10 shrink-0 place-items-center rounded-xl border border-emerald-100 bg-emerald-50 text-emerald-600">
                <svg
                  className="size-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  viewBox="0 0 24 24"
                >
                  <rect width="20" height="14" x="2" y="7" rx="2" ry="2" />
                  <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
                </svg>
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-medium text-slate-400">Job Nature</p>
                <p
                  className="truncate text-sm font-semibold text-slate-800"
                  id="overview-type"
                >
                  {job.employmentType}
                </p>
              </div>
            </div>

            {/* Work Mode */}
            <div className="flex items-center gap-3.5">
              <div className="grid size-10 shrink-0 place-items-center rounded-xl border border-emerald-100 bg-emerald-50 text-emerald-600">
                <svg
                  className="size-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  viewBox="0 0 24 24"
                >
                  <circle cx="12" cy="12" r="10" />
                  <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20M2 12h20" />
                </svg>
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-medium text-slate-400">Work Mode</p>
                <p
                  className="truncate text-sm font-semibold text-slate-800"
                  id="overview-work-mode"
                >
                  {job.jobType}
                </p>
              </div>
            </div>

            {/* Location */}
            <div className="flex items-center gap-3.5">
              <div className="grid size-10 shrink-0 place-items-center rounded-xl border border-emerald-100 bg-emerald-50 text-emerald-600">
                <svg
                  className="size-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  viewBox="0 0 24 24"
                >
                  <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-medium text-slate-400">Location</p>
                <p
                  className="truncate text-sm font-semibold text-slate-800"
                  id="overview-location"
                >
                  {job.location}
                </p>
              </div>
            </div>

            {/* Experience */}
            <div className="flex items-center gap-3.5">
              <div className="grid size-10 shrink-0 place-items-center rounded-xl border border-emerald-100 bg-emerald-50 text-emerald-600">
                <svg
                  className="size-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  viewBox="0 0 24 24"
                >
                  <path d="m12 2 3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                </svg>
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-medium text-slate-400">Experience</p>
                <p
                  className="truncate text-sm font-semibold text-slate-800"
                  id="overview-experience"
                >
                  {job.experience}
                </p>
              </div>
            </div>

            {/* Category */}
            <div className="flex items-center gap-3.5">
              <div className="grid size-10 shrink-0 place-items-center rounded-xl border border-emerald-100 bg-emerald-50 text-emerald-600">
                <svg
                  className="size-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  viewBox="0 0 24 24"
                >
                  <path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.9a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z" />
                  <path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65" />
                  <path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65" />
                </svg>
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-medium text-slate-400">Category</p>
                <p
                  className="truncate text-sm font-semibold text-slate-800"
                  id="overview-category"
                >
                  {job.category}
                </p>
              </div>
            </div>

            {/* Offered Salary */}
            <div className="flex items-center gap-3.5">
              <div className="grid size-10 shrink-0 place-items-center rounded-xl border border-emerald-100 bg-emerald-50 text-emerald-600">
                <svg
                  className="size-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  viewBox="0 0 24 24"
                >
                  <line x1="12" x2="12" y1="2" y2="22" />
                  <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                </svg>
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-medium text-slate-400">Offered Salary</p>
                <p
                  className="truncate text-sm font-semibold text-slate-800"
                  id="overview-salary"
                >
                  {salaryString}
                </p>
              </div>
            </div>

            {/* Total Applicants */}
            <div className="flex items-center gap-3.5">
              <div className="grid size-10 shrink-0 place-items-center rounded-xl border border-emerald-100 bg-emerald-50 text-emerald-600">
                <svg
                  className="size-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  viewBox="0 0 24 24"
                >
                  <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                  <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-medium text-slate-400">Total Applicants</p>
                <p
                  className="truncate text-sm font-semibold text-slate-800"
                  id="overview-applicants"
                >
                  {job.applicants || 0} Applicants
                </p>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="mt-6 space-y-2.5 border-t border-slate-100 pt-5">
            <button
              type="button"
              className="inline-flex w-full items-center justify-center rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white shadow-xs transition hover:bg-emerald-700 cursor-pointer"
            >
              Apply Now
            </button>
            <Link
              className="inline-flex w-full items-center justify-center rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 no-underline shadow-xs transition hover:bg-slate-50"
              href="/#jobs"
            >
              Browse all jobs ↗
            </Link>
          </div>

          {/* Disclaimer */}
          {job.disclaimer && (
            <div className="mt-5 border-t border-slate-100 pt-4">
              <p className="text-xs leading-5 text-slate-400" id="detail-disclaimer">
                {job.disclaimer}
              </p>
            </div>
          )}
        </aside>
      </div>

      {/* Similar Jobs Section */}
      {similarJobs.length > 0 && (
        <section className="mt-10">
          <div className="my-6 flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-xl font-bold text-slate-900">
              Similar Jobs in {job.category}
            </h2>
            <Link
              className="text-sm font-semibold text-emerald-600 hover:text-emerald-700"
              href={`/?category=${encodeURIComponent(job.category)}#jobs`}
            >
              See all {job.category} jobs →
            </Link>
          </div>
          <div
            className="grid gap-5 md:grid-cols-2 xl:grid-cols-3"
            id="related-grid"
          >
            {similarJobs.map((simJob) => (
              <JobCard key={simJob.id} job={simJob} />
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
