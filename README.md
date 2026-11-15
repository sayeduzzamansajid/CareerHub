# CareerHub — Job Discovery Platform

A full-featured Job Discovery Platform built with **Next.js 14 (App Router)**, **React**, and **Tailwind CSS**, based on the CareerHub Batch 5 specification.

## Features

- **Local Structured Data**: Powered entirely by `jobs.json` with 156 curated jobs without external API dependencies.
- **Dynamic Routing & Slugs**: Unique SEO-friendly slugs formatted as `/jobs/{title-slug}-{id}`.
- **Server-Side Filtering**:
  - Multi-select Category (Engineering, Design, Marketing, Data, Business)
  - Multi-select Job Type (Remote, Hybrid, On-site)
  - Multi-select Experience Level (Entry Level, Mid Level, Senior)
  - Combined filtering logic: **OR** logic within the same group, **AND** logic across different groups.
- **Server-Side Date & Salary Sorting**:
  - Newest First
  - Oldest First
  - Top Salary
  - Alphabetical (A-Z)
- **URL Query State Persistence**: Filter and sort states are reflected directly in the URL search parameters (`?category=Engineering&jobType=Remote&sort=newest`), allowing direct bookmarking and link sharing.
- **Dynamic Job Details View**:
  - Complete role overview, responsibilities, requirements, benefits, and salary details.
  - Direct URL access support.
  - Custom 404 page for non-existent job slugs.
- **Similar Jobs Recommendation**: Displays up to 6 related job positions matching the current job's category (excluding the current role).
- **Empty State**: Clear and intuitive fallback message when no jobs match filter criteria.
- **Pagination**: Responsive pagination synchronized with URL parameters.

## Getting Started

First, install dependencies (if not already installed):

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the application.

## Build for Production

```bash
npm run build
npm start
```
