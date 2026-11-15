import jobsData from "@/data/jobs.json";

export function slugify(title, id) {
  const base = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)+/g, "");
  return `${base}-${id}`;
}

export function getAllJobs() {
  return jobsData.map((job) => ({
    ...job,
    slug: slugify(job.title, job.id),
  }));
}

export function getJobBySlug(slug) {
  const jobs = getAllJobs();
  // slug format is [title-slug]-[id]
  const match = slug.match(/-(\d+)$/);
  if (match) {
    const id = parseInt(match[1], 10);
    const found = jobs.find((j) => j.id === id);
    if (found && found.slug === slug) {
      return found;
    }
  }
  return jobs.find((j) => j.slug === slug) || null;
}

export function getSimilarJobs(currentJob, limit = 6) {
  if (!currentJob) return [];
  const jobs = getAllJobs();
  return jobs
    .filter(
      (job) =>
        job.id !== currentJob.id &&
        job.category.toLowerCase() === currentJob.category.toLowerCase()
    )
    .slice(0, limit);
}

export function filterAndSortJobs({
  categories = [],
  jobTypes = [],
  workModes = [],
  experiences = [],
  sort = "newest",
  search = "",
  location = "",
}) {
  let jobs = getAllJobs();

  // Search keyword (title, company)
  if (search && search.trim()) {
    const query = search.trim().toLowerCase();
    jobs = jobs.filter(
      (job) =>
        job.title.toLowerCase().includes(query) ||
        job.company.toLowerCase().includes(query)
    );
  }

  // Location filter
  if (location && location.trim()) {
    const query = location.trim().toLowerCase();
    jobs = jobs.filter((job) =>
      job.location.toLowerCase().includes(query)
    );
  }

  // Category Filter (OR logic within group)
  if (categories && categories.length > 0) {
    const lowerCats = categories.map((c) => c.toLowerCase());
    jobs = jobs.filter((job) => lowerCats.includes(job.category.toLowerCase()));
  }

  // Job Type Filter / Employment Type (OR logic within group)
  // Accommodates both job.employmentType (Full-Time, Contractual, etc.) and job.jobType
  if (jobTypes && jobTypes.length > 0) {
    const lowerTypes = jobTypes.map((t) => t.toLowerCase());
    jobs = jobs.filter(
      (job) =>
        (job.employmentType && lowerTypes.includes(job.employmentType.toLowerCase())) ||
        (job.jobType && lowerTypes.includes(job.jobType.toLowerCase()))
    );
  }

  // Work Location / Work Mode (On-site, Remote, Hybrid)
  if (workModes && workModes.length > 0) {
    const lowerModes = workModes.map((m) => m.toLowerCase());
    jobs = jobs.filter(
      (job) =>
        (job.jobType && lowerModes.includes(job.jobType.toLowerCase())) ||
        (job.location && lowerModes.some((m) => job.location.toLowerCase().includes(m)))
    );
  }

  // Experience Filter (OR logic within group)
  if (experiences && experiences.length > 0) {
    const lowerExp = experiences.map((e) => e.toLowerCase());
    jobs = jobs.filter((job) => lowerExp.includes(job.experience.toLowerCase()));
  }

  // Date / Salary / Title Sorting
  jobs.sort((a, b) => {
    if (sort === "oldest") {
      return new Date(a.publishedAt) - new Date(b.publishedAt);
    }
    if (sort === "salary") {
      const salA = a.salaryMax || a.salaryMin || 0;
      const salB = b.salaryMax || b.salaryMin || 0;
      return salB - salA;
    }
    if (sort === "az") {
      return a.title.localeCompare(b.title);
    }
    // Default: newest first
    return new Date(b.publishedAt) - new Date(a.publishedAt);
  });

  return jobs;
}

export function formatSalary(min, max, currency = "USD", period = "year") {
  const formatNum = (num) => {
    if (num >= 1000) {
      return `$${Math.round(num / 1000)}k`;
    }
    return `$${num}`;
  };

  if (min && max) {
    return `${formatNum(min)} – ${formatNum(max)} / ${period}`;
  } else if (min) {
    return `${formatNum(min)} / ${period}`;
  } else if (max) {
    return `${formatNum(max)} / ${period}`;
  }
  return "Negotiable";
}

export function formatShortSalary(min, max) {
  const val = max || min;
  if (!val) return "Negotiable";
  if (val >= 1000) {
    return `$${Math.round(val / 1000)}k`;
  }
  return `$${val}`;
}

export function formatDate(dateString) {
  if (!dateString) return "";
  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "2-digit",
    year: "numeric",
  });
}
