import Link from "next/link";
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

export default async function SimilarJobsSection({ currentJob }) {
  const similarJobs = getSimilarJobs(currentJob, 6);

  if (!similarJobs || similarJobs.length === 0) {
    return null;
  }

  return (
    <section className="mt-10">
      <div className="my-6 flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-xl font-bold text-slate-900">
          Similar Jobs in {currentJob.category}
        </h2>
        <Link
          className="text-sm font-semibold text-emerald-600 hover:text-emerald-700"
          href={`/?category=${encodeURIComponent(currentJob.category)}#jobs`}
        >
          See all {currentJob.category} jobs →
        </Link>
      </div>
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3" id="related-grid">
        {similarJobs.map((simJob) => (
          <JobCard key={simJob.id} job={simJob} />
        ))}
      </div>
    </section>
  );
}
