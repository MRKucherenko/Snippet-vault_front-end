interface PaginationProps {
  page: number;
  onPageChange: (page: number) => void;
}

export const Pagination = ({ page, onPageChange }: PaginationProps) => {
  return (
    <div className="flex items-center justify-center gap-4 p-4 z-0">
      <button
        onClick={() => onPageChange(page - 1)}
        disabled={page === 1}
        className="px-4 py-2 text-sm border rounded-lg disabled:opacity-40 hover:bg-gray-100"
      >
        ← Prev
      </button>

      <span className="text-sm text-gray-500">Page {page}</span>

      <button
        onClick={() => onPageChange(page + 1)}
        className="px-4 py-2 text-sm border rounded-lg hover:bg-gray-100"
      >
        Next →
      </button>
    </div>
  );
};