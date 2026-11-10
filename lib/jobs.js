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
