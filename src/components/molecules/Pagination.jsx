/**
 * Prev/next + up to 5 page number buttons; aligned start for table-adjacent layout.
 */
import { memo, useCallback } from "react";

const Pagination = memo(function Pagination({ pageIndex, pageCount, canPrevious, canNext, onPrevious, onNext, onPageChange }) {
  const handlePage = useCallback(
    (i) => onPageChange(i),
    [onPageChange],
  );

  return (
    <div className="px-4 sm:px-6 py-3 sm:py-4 flex items-center justify-start gap-1">
      <button
        onClick={onPrevious}
        disabled={!canPrevious}
        className="px-2 py-1 text-sm text-gray-500 hover:text-gray-700 disabled:opacity-30 disabled:cursor-not-allowed"
      >
        &lt;
      </button>
      {Array.from({ length: Math.min(pageCount, 5) }, (_, i) => i).map((i) => (
        <button
          key={i}
          onClick={() => handlePage(i)}
          className={`w-8 h-8 text-sm rounded-lg font-medium transition-colors ${
            pageIndex === i
              ? "bg-blue-600 text-white"
              : "text-gray-600 hover:bg-gray-100"
          }`}
        >
          {i + 1}
        </button>
      ))}
      <button
        onClick={onNext}
        disabled={!canNext}
        className="px-2 py-1 text-sm text-gray-500 hover:text-gray-700 disabled:opacity-30 disabled:cursor-not-allowed"
      >
        &gt;
      </button>
    </div>
  );
});

export default Pagination;
