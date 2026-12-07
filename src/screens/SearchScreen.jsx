import { useState } from 'react';
import { ArrowLeft, Search, X, Clock, ArrowUpDown } from 'lucide-react';
import { CATEGORIES, PRODUCTS } from '../data/bioRevivalData';
import { useApp } from '../context/AppContext';
import ProductCard from '../components/ProductCard';

const SUGGESTIONS = ['Balsamic', 'Olive Oil', 'Truffle', 'Caviar', 'Mango', 'Gift set'];

export default function SearchScreen({ initialQuery = '' }) {
  const { setSubScreen, recentSearches, addRecentSearch } = useApp();
  const [query, setQuery] = useState(initialQuery);
  const [selectedCat, setSelectedCat] = useState('all');
  const [sortBy, setSortBy] = useState('default');

  const q = query.trim().toLowerCase();
  let results = PRODUCTS.filter((p) => {
    const matchesCat = selectedCat === 'all' || p.categoryIds.includes(selectedCat);
    const matchesQuery =
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.code.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q);
    return matchesCat && matchesQuery;
  });

  if (sortBy === 'price-asc') results = [...results].sort((a, b) => a.price - b.price);
  if (sortBy === 'price-desc') results = [...results].sort((a, b) => b.price - a.price);

  const handleSearchSelect = (term) => {
    setQuery(term);
    addRecentSearch(term);
  };

  return (
    <div className="pb-24 bg-white min-h-dvh">
      <header className="px-4 pt-4 pb-3 border-b border-[#E5E7EB] sticky top-0 bg-white z-20">
        <div className="flex items-center gap-2.5">
          <button
            onClick={() => setSubScreen(null)}
            className="w-9 h-9 rounded-full bg-[#F7F8FA] border border-[#E5E7EB] flex items-center justify-center shrink-0"
          >
            <ArrowLeft className="w-4 h-4 text-[#111827]" />
          </button>

          <div className="flex-1 flex items-center gap-2 h-11 px-3.5 rounded-2xl bg-[#F7F8FA] border border-[#E5E7EB] focus-within:border-[#00A859]">
            <Search className="w-4 h-4 text-[#00A859] shrink-0" />
            <input
              autoFocus
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && query.trim()) addRecentSearch(query);
              }}
              placeholder="Search Bio Revival pearls..."
              className="w-full bg-transparent text-sm outline-none"
            />
            {query && (
              <button onClick={() => setQuery('')} className="text-[#6B7280]">
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="flex gap-2 overflow-x-auto no-scrollbar mt-3 pb-1">
          <button
            onClick={() => setSelectedCat('all')}
            className={`px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap border ${
              selectedCat === 'all'
                ? 'bg-[#00A859] text-white border-[#00A859]'
                : 'bg-[#F7F8FA] text-[#6B7280] border-[#E5E7EB]'
            }`}
          >
            All ({PRODUCTS.length})
          </button>
          {CATEGORIES.filter((c) => c.productCount > 0).map((c) => (
            <button
              key={c.id}
              onClick={() => setSelectedCat(c.id)}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap border ${
                selectedCat === c.id
                  ? 'bg-[#00A859] text-white border-[#00A859]'
                  : 'bg-[#F7F8FA] text-[#6B7280] border-[#E5E7EB]'
              }`}
            >
              {c.shortName}
            </button>
          ))}
        </div>
      </header>

      <div className="p-4">
        {!q && selectedCat === 'all' && (
          <div className="mb-5 space-y-4">
            {recentSearches.length > 0 && (
              <div>
                <h2 className="text-xs font-bold text-[#111827] uppercase tracking-wide mb-2">
                  Recently Searched
                </h2>
                <div className="flex flex-wrap gap-2">
                  {recentSearches.map((term) => (
                    <button
                      key={term}
                      onClick={() => handleSearchSelect(term)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#F7F8FA] border border-[#E5E7EB] text-xs font-medium text-[#111827]"
                    >
                      <Clock className="w-3 h-3 text-[#6B7280]" />
                      {term}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div>
              <h2 className="text-xs font-bold text-[#111827] uppercase tracking-wide mb-2">
                Popular Suggestions
              </h2>
              <div className="flex flex-wrap gap-2">
                {SUGGESTIONS.map((s) => (
                  <button
                    key={s}
                    onClick={() => handleSearchSelect(s)}
                    className="px-3 py-1.5 rounded-xl bg-[#E8F7EF] text-xs font-semibold text-[#00A859]"
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        <div className="flex items-center justify-between mb-3">
          <span className="text-xs font-semibold text-[#6B7280]">
            {results.length} {results.length === 1 ? 'product' : 'products'} found
          </span>
          <div className="flex items-center gap-1">
            <ArrowUpDown className="w-3.5 h-3.5 text-[#6B7280]" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="text-xs font-semibold text-[#111827] bg-transparent outline-none"
            >
              <option value="default">Relevance</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>

        {results.length === 0 ? (
          <div className="py-14 text-center">
            <p className="text-sm font-bold text-[#111827]">No matching pearls found</p>
            <p className="text-xs text-[#6B7280] mt-1">Try searching for Balsamic, Olive Oil, Juice, or Caviar.</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3">
            {results.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
