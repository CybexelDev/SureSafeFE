// src/components/Pagination.jsx
import { ChevronLeft, ChevronRight } from "lucide-react";

function getPages(current, total) {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);

  const set = new Set([1, total, current - 1, current, current + 1]);
  if (current <= 3) [2, 3, 4, 5].forEach((p) => set.add(p));
  if (current >= total - 2) [total - 1, total - 2, total - 3, total - 4].forEach((p) => set.add(p));

  const sorted = [...set].filter((p) => p >= 1 && p <= total).sort((a, b) => a - b);
  const out = [];
  sorted.forEach((p, i) => {
    if (i > 0 && p - sorted[i - 1] > 1) out.push(`gap-${i}`);
    out.push(p);
  });
  return out;
}

const base =
  "grid h-7 w-7 sm:h-9 sm:min-w-9 place-items-center rounded-[8px] px-2 text-[11px] font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#4B0082]";

export default function Pagination({ page, totalPages, onChange }) {
  if (totalPages <= 1) return null;

  return (
    <nav aria-label="Pagination" className="flex inter items-center gap-1.5">
      <button
        type="button"
        onClick={() => onChange(page - 1)}
        disabled={page === 1}
        aria-label="Previous page"
        className={`${base} bg-[#F0F3FF] text-gray-600 cursor-pointer rounded-[8px]  hover:bg-[#F1EBFF] disabled:cursor-not-allowed disabled:opacity-40`}
      >
        <svg width="6" height="9" viewBox="0 0 6 9" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M4.5 9L0 4.5L4.5 0L5.55 1.05L2.1 4.5L5.55 7.95L4.5 9V9" fill="#111C2D"/>
</svg>

      </button>

      {getPages(page, totalPages).map((p) =>
        typeof p === "string" ? (
          <span key={p} className="px-1 text-[11px] text-gray-400">
            …
          </span>
        ) : (
          <button
            key={p}
            type="button"
            onClick={() => onChange(p)}
            aria-current={p === page ? "page" : undefined}
            className={`${base} ${
              p === page
                ? "bg-[#2F0052] text-white"
                : "bg-[#F0F3FF] text-gray-700 rounded-[8px] cursor-pointer hover:bg-[#F1EBFF]"
            }`}
          >
            {p}
          </button>
        )
      )}

      <button
        type="button"
        onClick={() => onChange(page + 1)}
        disabled={page === totalPages}
        aria-label="Next page"
        className={`${base} bg-[#F0F3FF] cursor-pointer text-gray-600 rounded-[8px] hover:bg-[#F1EBFF] disabled:cursor-not-allowed disabled:opacity-40`}
      >
        <svg width="6" height="9" viewBox="0 0 6 9" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M3.45 4.5L0 1.05L1.05 0L5.55 4.5L1.05 9L0 7.95L3.45 4.5V4.5" fill="#111C2D"/>
</svg>

      </button>
    </nav>
  );
}