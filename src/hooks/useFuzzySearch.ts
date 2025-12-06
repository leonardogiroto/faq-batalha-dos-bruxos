"use client";

import { useEffect, useMemo, useState } from "react";
import Fuse, { IFuseOptions } from "fuse.js";

type UseFuseSearchParams<T> = {
  items: T[];
  query: string;
  keys: string[];
  fuseOptions?: Omit<IFuseOptions<T>, "keys">;
  debounceMs?: number;
};

export function useFuseSearch<T>({
  items,
  query,
  keys,
  fuseOptions,
  debounceMs = 150,
}: UseFuseSearchParams<T>) {
  const [debouncedQuery, setDebouncedQuery] = useState(query);

  // Debounce da query
  useEffect(() => {
    const id = setTimeout(() => setDebouncedQuery(query), debounceMs);
    return () => clearTimeout(id);
  }, [query, debounceMs]);

  // Instância do Fuse (recria só quando items mudarem)
  const fuse = useMemo(() => {
    if (!items.length) return null;

    return new Fuse(items, {
      threshold: 0.2, // mais “rígido” (menos falso positivo)
      ignoreLocation: true,
      minMatchCharLength: 2,
      ...fuseOptions,
      keys,
    });
  }, [items, keys, fuseOptions]);

  const results = useMemo(() => {
    const q = debouncedQuery.trim();

    if (!q) return items;
    if (!fuse) return items;

    return fuse.search(q).map((r) => r.item);
  }, [debouncedQuery, fuse, items]);

  const isSearching = !!query && query !== debouncedQuery;

  return {
    results, // lista filtrada
    isSearching,
    debouncedQuery,
  };
}
