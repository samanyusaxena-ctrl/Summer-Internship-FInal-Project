import { useState } from "react";
import Header from "./components/Header";
import FilterBar from "./components/FilterBar";
import HotelGrid from "./components/HotelGrid";
import HotelModal from "./components/HotelModal";
import Pagination from "./components/Pagination";
import { LoadingView, ErrorView, EmptyView } from "./components/StatusView";
import { useHotels } from "./hooks/useHotels";

export default function App() {
  const {
    status,
    error,
    locations,
    priceBounds,
    results,
    resultCount,
    totalCount,
    page,
    totalPages,
    setPage,
    query,
    setQuery,
    location,
    setLocation,
    minRating,
    setMinRating,
    maxPrice,
    setMaxPrice,
    sortBy,
    setSortBy,
    resetFilters,
    retry,
  } = useHotels();

  const [selectedHotel, setSelectedHotel] = useState(null);

  function handlePageChange(nextPage) {
    setPage(nextPage);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  const hasActiveFilters =
    query.trim() !== "" || location !== "all" || minRating !== 0 || sortBy !== "recommended" || maxPrice < priceBounds.max;

  return (
    <div className="app">
      <Header query={query} onQueryChange={setQuery} resultCount={resultCount} totalCount={totalCount} />

      <main className="main">
        {status === "success" && (
          <FilterBar
            locations={locations}
            location={location}
            onLocationChange={setLocation}
            minRating={minRating}
            onMinRatingChange={setMinRating}
            priceBounds={priceBounds}
            maxPrice={maxPrice}
            onMaxPriceChange={setMaxPrice}
            sortBy={sortBy}
            onSortByChange={setSortBy}
            onReset={resetFilters}
            hasActiveFilters={hasActiveFilters}
          />
        )}

        {status === "success" && (
          <p className="resultSummary">
            Showing <strong>{results.length}</strong> of <strong>{resultCount}</strong> stays
            {hasActiveFilters ? " matching your filters" : ""}
          </p>
        )}

        {status === "loading" && <LoadingView />}
        {status === "error" && <ErrorView message={error} onRetry={retry} />}
        {status === "success" && resultCount === 0 && <EmptyView onReset={resetFilters} />}

        {status === "success" && resultCount > 0 && (
          <>
            <HotelGrid hotels={results} onOpenHotel={setSelectedHotel} />
            <Pagination page={page} totalPages={totalPages} onPageChange={handlePageChange} />
          </>
        )}
      </main>

      <footer className="footer">
        <p>Marigold Stays — a demo booking experience built on the Demo Hotels API.</p>
      </footer>

      {selectedHotel && <HotelModal hotel={selectedHotel} onClose={() => setSelectedHotel(null)} />}
    </div>
  );
}
