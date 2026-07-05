export default function Header({ query, onQueryChange, resultCount, totalCount }) {
  return (
    <header className="header">
      <div className="header__inner">
        <div className="header__brand">
          <span className="header__mark" aria-hidden="true">
            ✦
          </span>
          <span className="header__brandName">Marigold Stays</span>
        </div>

        <h1 className="header__title">
          Find a stay worth
          <br />
          <span className="header__titleAccent">boarding for.</span>
        </h1>
        <p className="header__subtitle">
          Search {totalCount ? totalCount.toLocaleString("en-IN") : "hundreds of"} handpicked hotels across India —
          filter by city, budget and rating.
        </p>

        <label className="searchField" htmlFor="hotel-search">
          <span className="searchField__icon" aria-hidden="true">
            ⌕
          </span>
          <input
            id="hotel-search"
            type="text"
            inputMode="search"
            placeholder="Search by hotel name or city — try “Goa” or “Marina”"
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
            autoComplete="off"
          />
          {query && (
            <button
              type="button"
              className="searchField__clear"
              onClick={() => onQueryChange("")}
              aria-label="Clear search"
            >
              ×
            </button>
          )}
        </label>

        <div className="header__ticketEdge" aria-hidden="true">
          {Array.from({ length: 28 }).map((_, i) => (
            <span key={i} />
          ))}
        </div>
      </div>
    </header>
  );
}
