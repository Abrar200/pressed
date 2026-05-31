import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { menuItems, categories, dietaryFilters, isAvailableAt } from '@/data/menuData';
import { useLocation as useLocationCtx } from '@/context/LocationContext';
import LocationSelector from '@/components/LocationSelector';
import MenuCard from '@/components/MenuCard';
import { Search, X, SlidersHorizontal, MapPin, Info, ExternalLink, ArrowRight } from 'lucide-react';

const Menu: React.FC = () => {
  const { selectedLocationId, selectedLocation } = useLocationCtx();
  const [activeCategory, setActiveCategory] = useState('all');
  const [activeTags, setActiveTags] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [showUnavailable, setShowUnavailable] = useState(true);

  const toggleTag = (tag: string) => {
    setActiveTags(prev =>
      prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]
    );
  };

  const filteredItems = useMemo(() => {
    return menuItems.filter(item => {
      const matchesCategory = activeCategory === 'all' || item.category === activeCategory;
      const matchesTags = activeTags.length === 0 || activeTags.some(tag => item.tags.includes(tag));
      const matchesSearch =
        searchQuery === '' ||
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesLocation = showUnavailable || isAvailableAt(item, selectedLocationId);
      return matchesCategory && matchesTags && matchesSearch && matchesLocation;
    });
  }, [activeCategory, activeTags, searchQuery, selectedLocationId, showUnavailable]);

  // Split into available and unavailable
  const availableItems = filteredItems.filter(item => isAvailableAt(item, selectedLocationId));
  const unavailableItems = filteredItems.filter(item => !isAvailableAt(item, selectedLocationId));

  const clearFilters = () => {
    setActiveCategory('all');
    setActiveTags([]);
    setSearchQuery('');
  };

  const hasActiveFilters = activeCategory !== 'all' || activeTags.length > 0 || searchQuery !== '';

  return (
    <div>

      {/* Hero */}
      <div className="bg-[#FAFAF5] py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-[#6B7F3A] font-semibold text-sm uppercase tracking-wider">Our Menu</span>
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mt-2">What's on the press?</h1>
          <p className="text-gray-500 text-lg mt-3 max-w-xl">
            Every panini made fresh to order with premium ingredients and artisan bread.
          </p>
          {/* Location selector for menu */}
          <div className="mt-6 max-w-md">
            <label className="block text-sm font-medium text-gray-600 mb-2">
              <MapPin className="w-4 h-4 inline -mt-0.5 mr-1 text-[#6B7F3A]" />
              Viewing menu for:
            </label>
            <LocationSelector variant="inline" />
          </div>
        </div>
      </div>

      {/* Location notice */}
      {selectedLocation && (
        <div className="bg-[#6B7F3A]/5 border-b border-[#6B7F3A]/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm">
              <Info className="w-4 h-4 text-[#6B7F3A]" />
              <span className="text-gray-600">
                Showing menu for <strong className="text-[#6B7F3A]">{selectedLocation.name}</strong>.
                Some items may only be available at specific locations.
              </span>
            </div>
            <label className="flex items-center gap-2 text-sm cursor-pointer">
              <input
                type="checkbox"
                checked={showUnavailable}
                onChange={e => setShowUnavailable(e.target.checked)}
                className="rounded border-gray-300 text-[#6B7F3A] focus:ring-[#6B7F3A]"
              />
              <span className="text-gray-500">Show unavailable</span>
            </label>
          </div>
        </div>
      )}

      {/* Filters */}
      <div className="sticky top-0 z-30 bg-white border-b border-gray-100 shadow-sm">

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center gap-3 flex-wrap">
            {/* Search */}
            <div className="relative flex-1 min-w-[200px] max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder="Search menu..."
                className="w-full pl-10 pr-4 py-2.5 rounded-full border border-gray-200 text-sm focus:outline-none focus:border-[#6B7F3A] focus:ring-1 focus:ring-[#6B7F3A]/20 transition-colors"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2"
                >
                  <X className="w-4 h-4 text-gray-400 hover:text-gray-600" />
                </button>
              )}
            </div>

            {/* Category pills */}
            <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
              {categories.map(cat => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                    activeCategory === cat.id
                      ? 'bg-[#6B7F3A] text-white'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            {/* Filter toggle */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`p-2.5 rounded-full border transition-colors ${
                showFilters || activeTags.length > 0
                  ? 'border-[#6B7F3A] bg-[#6B7F3A]/10 text-[#6B7F3A]'
                  : 'border-gray-200 text-gray-500 hover:bg-gray-50'
              }`}
            >
              <SlidersHorizontal className="w-4 h-4" />
            </button>
          </div>

          {/* Dietary filters */}
          {showFilters && (
            <div className="flex items-center gap-2 mt-3 flex-wrap">
              <span className="text-xs text-gray-400 font-medium mr-1">Dietary:</span>
              {dietaryFilters.map(filter => (
                <button
                  key={filter.id}
                  onClick={() => toggleTag(filter.id)}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                    activeTags.includes(filter.id)
                      ? 'bg-[#6B7F3A] text-white'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {filter.label}
                </button>
              ))}
              {hasActiveFilters && (
                <button
                  onClick={clearFilters}
                  className="text-xs text-red-500 hover:text-red-600 font-medium ml-2"
                >
                  Clear all
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Menu Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        {filteredItems.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-gray-400 text-lg">No items match your filters.</p>
            <button
              onClick={clearFilters}
              className="mt-4 text-[#6B7F3A] font-semibold hover:underline"
            >
              Clear filters
            </button>
          </div>
        ) : (
          <>
            <p className="text-sm text-gray-400 mb-6">
              {availableItems.length} items
              {selectedLocationId && unavailableItems.length > 0 && showUnavailable && (
                <span> · {unavailableItems.length} not available at this location</span>
              )}
            </p>

            {/* Available items */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {availableItems.map(item => (
                <MenuCard key={item.id} item={item} showAvailability />
              ))}
            </div>

            {/* Unavailable items */}
            {selectedLocationId && unavailableItems.length > 0 && showUnavailable && (
              <div className="mt-12">
                <div className="flex items-center gap-3 mb-6">
                  <div className="h-px flex-1 bg-gray-200" />
                  <span className="text-sm text-gray-400 font-medium px-3">
                    Not available at {selectedLocation?.shortName}
                  </span>
                  <div className="h-px flex-1 bg-gray-200" />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {unavailableItems.map(item => (
                    <MenuCard key={item.id} item={item} showAvailability />
                  ))}
                </div>
              </div>
            )}
          </>
        )}

        {/* Order on Square CTA */}
        <div className="mt-16 bg-[#FAFAF5] rounded-2xl p-8 sm:p-12 text-center">
          <svg className="w-10 h-10 mx-auto text-[#6B7F3A] mb-4" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="3" y="3" width="18" height="18" rx="3" stroke="currentColor" strokeWidth="2"/>
            <rect x="8" y="8" width="8" height="8" rx="1.5" fill="currentColor"/>
          </svg>
          <h3 className="text-2xl font-bold text-gray-900 mb-2">Ready to order?</h3>
          <p className="text-gray-500 mb-6 max-w-md mx-auto">
            Place your order through Square for fast pickup at either of our locations.
          </p>
          <Link
            to="/order"
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-[#6B7F3A] text-white font-bold rounded-full hover:bg-[#5a6d30] transition-colors"
          >
            Order on Square
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </div>
  );
};
export default Menu;
