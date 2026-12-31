export const DEFAULT_PAGE_SIZE = 10;

export function paginateItems(items = [], page = 1, pageSize = DEFAULT_PAGE_SIZE) {
  const safeSize = Math.max(1, pageSize);
  const totalPages = Math.max(1, Math.ceil(items.length / safeSize));
  const currentPage = Math.min(Math.max(1, page), totalPages);
  const start = (currentPage - 1) * safeSize;
  const end = start + safeSize;

  return {
    items: items.slice(start, end),
    currentPage,
    totalPages,
    totalItems: items.length,
    rangeStart: items.length === 0 ? 0 : start + 1,
    rangeEnd: Math.min(end, items.length),
  };
}
