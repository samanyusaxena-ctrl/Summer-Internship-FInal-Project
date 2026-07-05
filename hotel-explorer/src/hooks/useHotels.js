import { useEffect, useMemo, useState } from "react";
import { fetchHotels } from "../api/hotelApi";

const PAGE_SIZE = 12;

const SORT_OPTIONS = {
  recommended: (a, b) => b.rating - a.rating || a.price - b.price,
  price_low: (a, b) => a.price - b.price,
  price_high: (a, b) => b.price - a.price,
  rating_high: (a, b) => b.rating - a.rating,
  name_az: (a, b) => a.name.localeCompare(b.name),
};

export function useHotels() {
  const [allHotels, setAllHotels] = useState([]);
  const [status, setStatus] = useState("loading"); // loading | success | error
  const [error, setError] = useState(null);
  const [reloadToken, setReloadToken] = useState(0);

  const [query, setQuery] = useState("");
  const [location, setLocation] = useState("all");
  const [minRating, setMinRating] = useState(0);
  const [maxPrice, setMaxPrice] = useState(null);
  const [sortBy, setSortBy] = useState("recommended");
  const [page, setPage] = useState(1);

  useEffect(() => {
    let cancelled = false;

    setStatus("loading");
    fetchHotels()
      .then((hotels) => {
        if (cancelled) return;
        setAllHotels(hotels);
        setStatus("success");
      })
      .catch((err) => {
        if (cancelled) return;
        setError(err.message || "Something went wrong while loading hotels.");
        setStatus("error");
      });

    return () => {
      cancelled = true;
    };
  }, [reloadToken]);

  function retry() {
    setReloadToken((t) => t + 1);
  }

  const locations = useMemo(() => {
    const unique = new Set(allHotels.map((h) => h.location));
    return ["all", ...Array.from(unique).sort()];
  }, [allHotels]);

  const priceBounds = useMemo(() => {
    if (allHotels.length === 0) return { min: 0, max: 0 };
    const prices = allHotels.map((h) => h.price);
    return { min: Math.floor(Math.min(...prices)), max: Math.ceil(Math.max(...prices)) };
  }, [allHotels]);

  const effectiveMaxPrice = maxPrice ?? priceBounds.max;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();

    return allHotels
      .filter((h) => (q ? h.name.toLowerCase().includes(q) || h.location.toLowerCase().includes(q) : true))
      .filter((h) => (location === "all" ? true : h.location === location))
      .filter((h) => h.rating >= minRating)
      .filter((h) => h.price <= effectiveMaxPrice)
      .sort(SORT_OPTIONS[sortBy] || SORT_OPTIONS.recommended);
  }, [allHotels, query, location, minRating, effectiveMaxPrice, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);

  const pageItems = useMemo(() => {
    const start = (safePage - 1) * PAGE_SIZE;
    return filtered.slice(start, start + PAGE_SIZE);
  }, [filtered, safePage]);

  // Reset to page 1 whenever the filter set changes meaningfully.
  useEffect(() => {
    setPage(1);
  }, [query, location, minRating, maxPrice, sortBy]);

  function resetFilters() {
    setQuery("");
    setLocation("all");
    setMinRating(0);
    setMaxPrice(null);
    setSortBy("recommended");
  }

  return {
    status,
    error,
    locations,
    priceBounds,
    results: pageItems,
    resultCount: filtered.length,
    totalCount: allHotels.length,
    page: safePage,
    totalPages,
    setPage,
    query,
    setQuery,
    location,
    setLocation,
    minRating,
    setMinRating,
    maxPrice: effectiveMaxPrice,
    setMaxPrice,
    sortBy,
    setSortBy,
    resetFilters,
    retry,
  };
}
