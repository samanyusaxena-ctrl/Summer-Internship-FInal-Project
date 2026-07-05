import { formatPrice } from "../utils/format";

const RATING_OPTIONS = [
  { label: "Any rating", value: 0 },
  { label: "3+ stars", value: 3 },
  { label: "4+ stars", value: 4 },
  { label: "4.5+ stars", value: 4.5 },
];

const SORT_OPTIONS = [
  { label: "Recommended", value: "recommended" },
  { label: "Price: low to high", value: "price_low" },
  { label: "Price: high to low", value: "price_high" },
  { label: "Highest rated", value: "rating_high" },
  { label: "Name: A to Z", value: "name_az" },
];

export default function FilterBar({
  locations,
  location,
  onLocationChange,
  minRating,
  onMinRatingChange,
  priceBounds,
  maxPrice,
  onMaxPriceChange,
  sortBy,
  onSortByChange,
  onReset,
  hasActiveFilters,
}) {
  return (
    <section className="filterBar" aria-label="Filter and sort hotels">
      <div className="filterBar__group">
        <label className="filterBar__label" htmlFor="filter-location">
          City
        </label>
        <select
          id="filter-location"
          value={location}
          onChange={(e) => onLocationChange(e.target.value)}
        >
          {locations.map((loc) => (
            <option key={loc} value={loc}>
              {loc === "all" ? "All cities" : loc}
            </option>
          ))}
        </select>
      </div>

      <div className="filterBar__group">
        <label className="filterBar__label" htmlFor="filter-rating">
          Rating
        </label>
        <select
          id="filter-rating"
          value={minRating}
          onChange={(e) => onMinRatingChange(Number(e.target.value))}
        >
          {RATING_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>

      <div className="filterBar__group filterBar__group--price">
        <label className="filterBar__label" htmlFor="filter-price">
          Max price: <span className="filterBar__priceValue">{formatPrice(maxPrice)}</span>
        </label>
        <input
          id="filter-price"
          type="range"
          min={priceBounds.min}
          max={priceBounds.max || 1}
          step={100}
          value={maxPrice}
          onChange={(e) => onMaxPriceChange(Number(e.target.value))}
        />
      </div>

      <div className="filterBar__group">
        <label className="filterBar__label" htmlFor="filter-sort">
          Sort by
        </label>
        <select id="filter-sort" value={sortBy} onChange={(e) => onSortByChange(e.target.value)}>
          {SORT_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>

      {hasActiveFilters && (
        <button type="button" className="filterBar__reset" onClick={onReset}>
          Reset filters
        </button>
      )}
    </section>
  );
}
