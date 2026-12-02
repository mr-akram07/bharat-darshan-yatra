import { useState, useMemo, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Info } from 'lucide-react';
import { usePageMeta } from '../utils/usePageMeta';
import { packages } from '../data/packages';
import Hero from '../components/Hero';
import SearchFilter from '../components/SearchFilter';
import PackageCard from '../components/PackageCard';

export default function YatraPackages() {
  usePageMeta(
    'Yatra Packages',
    'Browse 6 complete Indian pilgrimage packages including Char Dham, Varanasi-Ayodhya, Mathura-Vrindavan, Vaishno Devi, Tirupati Balaji, and Rameswaram-Madurai.'
  );

  const [searchParams, setSearchParams] = useSearchParams();

  const [searchQuery, setSearchQuery] = useState(searchParams.get('q') || '');
  const [selectedCategory, setSelectedCategory] = useState(
    searchParams.get('category') || ''
  );
  const [selectedDuration, setSelectedDuration] = useState('');
  const [sortBy, setSortBy] = useState('featured');
  const selectedMonth = searchParams.get('month') || '';

  useEffect(() => {
    const urlCat = searchParams.get('category') || '';
    if (urlCat !== selectedCategory && urlCat) {
      setSelectedCategory(urlCat);
    }
  }, [searchParams]);

  const categories = useMemo(
    () => Array.from(new Set(packages.map((pkg) => pkg.category))),
    []
  );

  const filteredPackages = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const list = packages.filter((pkg) => {
      const matchesSearch =
        !query ||
        pkg.title.toLowerCase().includes(query) ||
        pkg.shortDescription.toLowerCase().includes(query) ||
        pkg.temples.some((t) => t.toLowerCase().includes(query));

      const matchesCategory =
        !selectedCategory || pkg.category === selectedCategory;

      const matchesDuration =
        !selectedDuration ||
        (selectedDuration === 'short' && pkg.days <= 4) ||
        (selectedDuration === 'medium' && pkg.days >= 5 && pkg.days <= 7) ||
        (selectedDuration === 'long' && pkg.days >= 8);

      return matchesSearch && matchesCategory && matchesDuration;
    });

    const sorted = [...list];
    if (sortBy === 'price-asc') {
      sorted.sort((a, b) => a.startingPrice - b.startingPrice);
    } else if (sortBy === 'price-desc') {
      sorted.sort((a, b) => b.startingPrice - a.startingPrice);
    } else if (sortBy === 'duration-asc') {
      sorted.sort((a, b) => a.days - b.days);
    } else if (sortBy === 'duration-desc') {
      sorted.sort((a, b) => b.days - a.days);
    }
    return sorted;
  }, [searchQuery, selectedCategory, selectedDuration, sortBy]);

  const handleClearFilters = () => {
    setSearchQuery('');
    setSelectedCategory('');
    setSelectedDuration('');
    setSortBy('featured');
    setSearchParams({});
  };

  return (
    <>
      <Hero
        compact
        image="https://images.pexels.com/photos/39121732/pexels-photo-39121732/free-photo-of-scenic-view-of-varanasi-ghats-in-india.jpeg?auto=compress&cs=tinysrgb&w=1200"
        imageAlt="Varanasi ghats along the sacred Ganga"
        eyebrow="Sacred Circuits Across India"
        title="Pilgrimage Yatra Packages"
        subtitle="Explore six carefully paced spiritual itineraries—complete with day-wise schedules, hotel details, inclusions, and transparent illustrative pricing."
      />

      <section className="section">
        <div className="container">
          {selectedMonth && (
            <div className="notice-banner">
              <Info size={18} style={{ color: '#D97706', flexShrink: 0, marginTop: '2px' }} />
              <div>
                Showing yatra packages matching your search. Looking for fixed group dates in{' '}
                <strong>{selectedMonth}</strong>?{' '}
                <Link
                  to={`/departures?month=${encodeURIComponent(selectedMonth)}`}
                  style={{ color: '#641E16', fontWeight: 600, textDecoration: 'underline' }}
                >
                  View Group Departures for {selectedMonth}
                </Link>
                .
              </div>
            </div>
          )}

          <SearchFilter
            variant="packages"
            searchQuery={searchQuery}
            onSearchQueryChange={setSearchQuery}
            yatraType={selectedCategory}
            onYatraTypeChange={setSelectedCategory}
            durationFilter={selectedDuration}
            onDurationFilterChange={setSelectedDuration}
            sortBy={sortBy}
            onSortByChange={setSortBy}
            onClearFilters={handleClearFilters}
            categories={categories}
          />

          <p style={{ marginBottom: '1.25rem', color: '#5C4B3B', fontSize: '0.92rem' }}>
            Showing <strong>{filteredPackages.length}</strong> of{' '}
            <strong>{packages.length}</strong> curated pilgrimage packages
          </p>

          {filteredPackages.length === 0 ? (
            <div className="detail-card" style={{ textAlign: 'center', padding: '3rem 1.5rem' }}>
              <h3 style={{ border: 'none', marginBottom: '0.5rem' }}>No Matching Packages</h3>
              <p style={{ color: '#5C4B3B', marginBottom: '1.25rem' }}>
                Try adjusting your search keywords or resetting the category and duration filters.
              </p>
              <button
                type="button"
                className="btn btn-primary"
                onClick={handleClearFilters}
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid-3">
              {filteredPackages.map((pkg) => (
                <PackageCard key={pkg.id} pkg={pkg} />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
