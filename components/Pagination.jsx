"use client";

import { useRouter, useSearchParams, usePathname } from "next/navigation";

export default function Pagination({ currentPage, totalPages }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  if (totalPages <= 1) return null;

  const goToPage = (page) => {
    const params = new URLSearchParams(searchParams.toString());
    if (page === 1) {
      params.delete("page");
    } else {
      params.set("page", page.toString());
    }
    const qs = params.toString();
    router.push(qs ? `${pathname}?${qs}#jobs` : `${pathname}#jobs`);
  };

  const getPageNumbers = () => {
    const pages = [];
    const maxVisible = 5;

    if (totalPages <= maxVisible + 2) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      pages.push(1);
      let start = Math.max(2, currentPage - 1);
      let end = Math.min(totalPages - 1, currentPage + 1);

      if (currentPage <= 3) {
        end = 4;
      } else if (currentPage >= totalPages - 2) {
        start = totalPages - 3;
      }

      if (start > 2) {
        pages.push("...");
      }

      for (let i = start; i <= end; i++) {
        pages.push(i);
      }

      if (end < totalPages - 1) {
        pages.push("...");
      }

      pages.push(totalPages);
    }

    return pages;
  };

  const pageNumbers = getPageNumbers();

  return (
    <div className="my-8 flex flex-wrap items-center justify-center gap-2" id="pagination">
      {currentPage > 1 && (
        <button
          onClick={() => goToPage(currentPage - 1)}
          className="h-9 px-3 rounded-xl border text-xs font-semibold transition cursor-pointer border-slate-200 bg-white text-slate-700 hover:border-emerald-300 hover:bg-emerald-50/50 hover:text-emerald-700 shadow-xs"
        >
          Previous
        </button>
      )}

      {pageNumbers.map((p, idx) => {
        if (p === "...") {
          return (
            <span key={`ellipsis-${idx}`} className="px-1 text-slate-400">
              …
            </span>
          );
        }

        const isActive = p === currentPage;
        return (
          <button
            key={p}
            onClick={() => goToPage(p)}
            className={`h-9 min-w-9 rounded-xl border text-xs font-semibold transition cursor-pointer shadow-xs ${
              isActive
                ? "border-emerald-600 bg-emerald-600 text-white"
                : "border-slate-200 bg-white text-slate-700 hover:border-emerald-300 hover:bg-emerald-50/50 hover:text-emerald-700"
            }`}
          >
            {p}
          </button>
        );
      })}

      {currentPage < totalPages && (
        <button
          onClick={() => goToPage(currentPage + 1)}
          className="h-9 px-3 rounded-xl border text-xs font-semibold transition cursor-pointer border-slate-200 bg-white text-slate-700 hover:border-emerald-300 hover:bg-emerald-50/50 hover:text-emerald-700 shadow-xs"
        >
          Next
        </button>
      )}
    </div>
  );
}
