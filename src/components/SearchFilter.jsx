import { Search, Calendar, Compass, SlidersHorizontal, RotateCcw } from 'lucide-react';

export default function SearchFilter({
  variant = 'hero',
  yatraType = '',
  onYatraTypeChange,
  travelMonth = '',
  onTravelMonthChange,
  onHeroSearch,
  searchQuery = '',
  onSearchQueryChange,
  durationFilter = '',
  onDurationFilterChange,
  sortBy = 'featured',
  onSortByChange,
  onClearFilters,
  categories = []
}) {
  if (variant === 'hero') {
    const handleSubmit = (e) => {
      e.preventDefault();
      if (onHeroSearch) {
        onHeroSearch({ yatraType, travelMonth });
      }
    };

    return (
      <form className="hero-search-bar" onSubmit={handleSubmit} role="search">
        <div className="field-group">
          <label htmlFor="hero-yatra-type" className="field-label">
            <Compass size={14} /> Yatra Type
          </label>
          <select
            id="hero-yatra-type"
            className="field-control"
            value={yatraType}
            onChange={(e) => onYatraTypeChange?.(e.target.value)}
          >
            <option value="">All Sacred Yatras</option>
            <option value="Himalayan Pilgrimage">Himalayan Pilgrimage</option>
            <option value="Sacred River & Temple Circuit">Sacred River &amp; Temple Circuit</option>
            <option value="Bhakti & Braj Darshan">Bhakti &amp; Braj Darshan</option>
            <option value="Shakti Peeth & Hill Shrine">Shakti Peeth &amp; Hill Shrine</option>
            <option value="South India Temple Yatra">South India Temple Yatra</option>
          </select>
        </div>

        <div className="field-group">
          <label htmlFor="hero-travel-month" className="field-label">
            <Calendar size={14} /> Travel Month
          </label>
          <select
            id="hero-travel-month"
            className="field-control"
            value={travelMonth}
            onChange={(e) => onTravelMonthChange?.(e.target.value)}
          >
            <option value="">Any Preferred Month</option>
            <option value="January 2027">January 2027</option>
            <option value="February 2027">February 2027</option>
            <option value="March 2027">March 2027</option>
            <option value="April 2027">April 2027</option>
            <option value="May 2027">May 2027</option>
            <option value="June 2027">June 2027</option>
          </select>
        </div>

        <button type="submit" className="btn btn-primary">
          <Search size={17} />
          Search Yatras
        </button>
      </form>
    );
  }

  return (
    <div className="filter-panel">
      <div className="filter-grid">
        <div className="field-group filter-search-field">
          <label htmlFor="pkg-search" className="field-label">
            <Search size={14} /> Search Package
          </label>
          <input
            id="pkg-search"
            type="search"
            className="field-control"
            placeholder="Search by package name or temple (e.g., Char Dham, Ayodhya, Tirupati)..."
            value={searchQuery}
            onChange={(e) => onSearchQueryChange?.(e.target.value)}
          />
        </div>

        <div className="field-group">
          <label htmlFor="pkg-category" className="field-label">
            <Compass size={14} /> Yatra Category
          </label>
          <select
            id="pkg-category"
            className="field-control"
            value={yatraType}
            onChange={(e) => onYatraTypeChange?.(e.target.value)}
          >
            <option value="">All Categories</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <div className="field-group">
          <label htmlFor="pkg-duration" className="field-label">
            <Calendar size={14} /> Duration
          </label>
          <select
            id="pkg-duration"
            className="field-control"
            value={durationFilter}
            onChange={(e) => onDurationFilterChange?.(e.target.value)}
          >
            <option value="">Any Duration</option>
            <option value="short">Short (Up to 4 Days)</option>
            <option value="medium">Medium (5 – 7 Days)</option>
            <option value="long">Extended (8+ Days)</option>
          </select>
        </div>

        <div className="field-group">
          <label htmlFor="pkg-sort" className="field-label">
            <SlidersHorizontal size={14} /> Sort By
          </label>
          <select
            id="pkg-sort"
            className="field-control"
            value={sortBy}
            onChange={(e) => onSortByChange?.(e.target.value)}
          >
            <option value="featured">Recommended</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="duration-asc">Duration: Shortest First</option>
            <option value="duration-desc">Duration: Longest First</option>
          </select>
        </div>

        <button
          type="button"
          className="btn btn-outline-maroon filter-clear-btn"
          onClick={onClearFilters}
          title="Reset all filters"
        >
          <RotateCcw size={15} />
          Clear Filters
        </button>
      </div>
    </div>
  );
}
