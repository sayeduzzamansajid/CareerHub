import Link from "next/link";
import { formatShortSalary, formatDate } from "@/lib/jobs";

export default function JobCard({ job }) {
  const salaryText = formatShortSalary(job.salaryMin, job.salaryMax);
  const formattedDate = formatDate(job.publishedAt);

  return (
    <Link
      className="group relative flex min-h-[250px] flex-col rounded-2xl border border-slate-200/90 bg-white p-5.5 shadow-[0_1px_3px_rgba(0,0,0,0.04),0_1px_2px_rgba(0,0,0,0.02)] transition-all duration-200 hover:-translate-y-1 hover:border-emerald-300 hover:shadow-[0_12px_24px_-6px_rgba(16,185,129,0.09),0_4px_12px_-2px_rgba(0,0,0,0.04)]"
      href={`/jobs/${job.slug}`}
    >
      <div className="flex items-start gap-3.5">
        <span className="grid size-12 shrink-0 place-items-center rounded-xl border border-slate-100 bg-white p-2 shadow-xs transition-transform group-hover:scale-105 [&_img]:max-h-7 [&_img]:max-w-7 [&_img]:object-contain">
          {job.companyLogo ? (
            <img src={job.companyLogo} alt={`${job.company} logo`} />
          ) : (
            <span className="font-bold text-slate-400">{job.company?.[0]}</span>
          )}
        </span>
        <div className="min-w-0 flex-1">
          <h3 className="line-clamp-1 text-[15px] font-bold text-slate-900 group-hover:text-emerald-700 transition-colors">
            {job.title}
          </h3>
          <div className="mt-1 flex items-center gap-1.5 text-xs text-slate-500">
            <span className="font-semibold text-slate-700">{job.company}</span>
            <span className="text-slate-300">·</span>
            <span className="inline-flex items-center gap-1 font-medium text-emerald-700">
              <svg
                className="size-3 text-emerald-600"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
              </svg>
              {job.applicants || 0} Applicants
            </span>
          </div>
        </div>
        <span
          className="shrink-0 text-slate-300 transition-colors group-hover:text-emerald-600"
          title="Save job"
        >
          <svg
            className="size-4.5"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M17.593 3.322c1.1.128 1.907 1.077 1.907 2.185V21L12 17.25 4.5 21V5.507c0-1.108.806-2.057 1.907-2.185a48.507 48.507 0 0 1 11.186 0Z"
            />
          </svg>
        </span>
      </div>
      <div className="mt-3.5 flex flex-wrap gap-1.5">
        <span className="inline-flex items-center rounded-md border border-emerald-100 bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700">
          {job.category}
        </span>
        <span className="inline-flex items-center rounded-md border border-slate-200/70 bg-slate-50 px-2.5 py-1 text-[11px] font-medium text-slate-600">
          {job.jobType}
        </span>
        <span className="inline-flex items-center rounded-md border border-slate-200/70 bg-slate-50 px-2.5 py-1 text-[11px] font-medium text-slate-600">
          {job.experience}
        </span>
      </div>
      <p className="mt-3.5 line-clamp-2 flex-1 text-xs leading-relaxed text-slate-500">
        {job.description}
      </p>
      <div className="mt-6 flex items-center justify-between gap-2 border-t border-slate-100 pt-3.5">
        <div className="flex items-baseline gap-1">
          <span className="text-base font-extrabold text-slate-900">
            {salaryText}
          </span>
          <span className="text-xs font-medium text-slate-400">
            /{job.salaryPeriod || "year"}
          </span>
        </div>
        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400">
          <svg
            className="size-3.5 shrink-0 text-slate-400"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            viewBox="0 0 24 24"
          >
            <circle cx="12" cy="12" r="10" />
            <polyline points="12 6 12 12 16 14" />
          </svg>
          <span>{formattedDate}</span>
        </span>
      </div>
    </Link>
  );
}
