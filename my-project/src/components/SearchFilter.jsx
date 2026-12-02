import { useEffect, useMemo, useState } from "react";

/**
 * Reusable search + filter bar with simple Tailwind CSS.
 *
 * @param {Array<Object>} items - Source array of records to filter.
 * @param {Function} onChange - Called with filtered items whenever criteria change.
 * @param {Array<string>} [searchFields] - Object keys to match against the search query.
 * @param {Array<{ key: string, label: string, options: Array<{ label: string, value: string }> }>} [filters]
 * @param {Array<{ label: string, value: string, comparator: (a: any, b: any) => number }>} [sortOptions]
 * @param {string} [placeholder="Search..."]
 * @param {number} [debounceMs=200]
 */
export default function SearchFilter({
  items = [],
  onChange,
  searchFields = ["name", "title"],
  filters = [],
  sortOptions = [],
  placeholder = "Search...",
  debounceMs = 200,
}) {
  const [query, setQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [activeFilters, setActiveFilters] = useState(() =>
    Object.fromEntries(filters.map((f) => [f.key, "all"]))
  );
  const [sortBy, setSortBy] = useState(sortOptions[0]?.value ?? "");

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(query.trim().toLowerCase());
    }, debounceMs);
    return () => clearTimeout(timer);
  }, [query, debounceMs]);

  const filteredItems = useMemo(() => {
    let result = items.filter((item) => {
      if (debouncedQuery) {
        const matchesSearch = searchFields.some((field) => {
          const value = item?.[field];
          return value != null && String(value).toLowerCase().includes(debouncedQuery);
        });
        if (!matchesSearch) return false;
      }

      for (const filter of filters) {
        const selected = activeFilters[filter.key];
        if (selected && selected !== "all" && item?.[filter.key] !== selected) {
          return false;
        }
      }

      return true;
    });

    if (sortBy) {
      const sortConfig = sortOptions.find((opt) => opt.value === sortBy);
      if (sortConfig?.comparator) {
        result = [...result].sort(sortConfig.comparator);
      }
    }

    return result;
  }, [items, debouncedQuery, searchFields, filters, activeFilters, sortBy, sortOptions]);

  useEffect(() => {
    onChange?.(filteredItems);
  }, [filteredItems, onChange]);

  const hasActiveCriteria =
    query.length > 0 ||
    Object.values(activeFilters).some((val) => val && val !== "all");

  const handleFilterChange = (key, value) => {
    setActiveFilters((prev) => ({ ...prev, [key]: value }));
  };

  const handleReset = () => {
    setQuery("");
    setDebouncedQuery("");
    setActiveFilters(Object.fromEntries(filters.map((f) => [f.key, "all"])));
    if (sortOptions[0]?.value) setSortBy(sortOptions[0].value);
  };

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-gray-200 bg-white p-3 shadow-xs">
      <div className="relative min-w-[220px] flex-1">
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={placeholder}
          aria-label={placeholder}
          className="w-full rounded-md border border-gray-300 bg-white py-1.5 pr-8 pl-3 text-sm text-gray-900 placeholder-gray-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 focus:outline-none"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery("")}
            aria-label="Clear search"
            className="absolute top-1/2 right-2 -translate-y-1/2 cursor-pointer px-1 text-xs text-gray-400 hover:text-gray-600"
          >
            ✕
          </button>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {filters.map((filter) => (
          <select
            key={filter.key}
            value={activeFilters[filter.key] ?? "all"}
            onChange={(e) => handleFilterChange(filter.key, e.target.value)}
            aria-label={filter.label}
            className="cursor-pointer rounded-md border border-gray-300 bg-white px-2.5 py-1.5 text-sm text-gray-700 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 focus:outline-none"
          >
            <option value="all">{filter.label}: All</option>
            {filter.options.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        ))}

        {sortOptions.length > 0 && (
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            aria-label="Sort by"
            className="cursor-pointer rounded-md border border-gray-300 bg-white px-2.5 py-1.5 text-sm text-gray-700 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 focus:outline-none"
          >
            {sortOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>
                Sort: {opt.label}
              </option>
            ))}
          </select>
        )}

        {hasActiveCriteria && (
          <button
            type="button"
            onClick={handleReset}
            className="cursor-pointer rounded-md border border-gray-200 bg-gray-50 px-2.5 py-1.5 text-sm font-medium text-gray-600 hover:bg-gray-100"
          >
            Reset
          </button>
        )}
      </div>
    </div>
  );
}