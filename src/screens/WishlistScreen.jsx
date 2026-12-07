import { useState } from 'react';
import {
  ArrowLeft,
  ShoppingCart,
  Search,
  ArrowUpDown,
  SlidersHorizontal,
  Heart,
  Minus,
  Plus,
} from 'lucide-react';
import { CATEGORIES, PRODUCTS } from '../data/bioRevivalData';
import { useApp } from '../context/AppContext';

export default function WishlistScreen() {
  const { wishlist, toggleWishlist, addToCart, openProduct, navigateTab, cartCount } = useApp();
  const [query, setQuery] = useState('');
  const [sortBy, setSortBy] = useState('default'); // 'default' | 'price-asc' | 'price-desc'
  const [catFilter, setCatFilter] = useState('all');
  const [quantities, setQuantities] = useState({});

  const allItems = wishlist.map((id) => PRODUCTS.find((p) => p.id === id)).filter(Boolean);

  let items = allItems.filter((p) => {
    const matchesCat = catFilter === 'all' || p.categoryIds.includes(catFilter);
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q || p.name.toLowerCase().includes(q) || p.code.toLowerCase().includes(q);
    return matchesCat && matchesQuery;
  });

  if (sortBy === 'price-asc') items = [...items].sort((a, b) => a.price - b.price);
  if (sortBy === 'price-desc') items = [...items].sort((a, b) => b.price - a.price);

  const getQty = (product) => quantities[product.id] ?? (product.minQty || 1);

  const changeQty = (product, delta) => {
    const minQty = product.minQty || 1;
    const current = getQty(product);
    const next = Math.max(minQty, current + delta);
    setQuantities((prev) => ({ ...prev, [product.id]: next }));
  };

  const cycleSort = () => {
    setSortBy((prev) =>
      prev === 'default' ? 'price-asc' : prev === 'price-asc' ? 'price-desc' : 'default'
    );
  };

  return (
    <div className="pb-6 bg-white min-h-full">
      {/* Top Bar */}
      <header className="px-4 pt-4 pb-3 bg-white sticky top-0 z-20">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <button
              onClick={() => navigateTab('home')}
              className="w-8 h-8 rounded-full flex items-center justify-center text-[#111827] hover:bg-[#F7F8FA]"
              aria-label="Back to Home"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <h1 className="text-[17px] font-bold text-[#111827]">Wishlist</h1>
          </div>

          <button
            onClick={() => navigateTab('cart')}
            aria-label="Go to Cart"
            className="w-9 h-9 rounded-full flex items-center justify-center text-[#111827] relative hover:bg-[#F7F8FA]"
          >
            <ShoppingCart className="w-5 h-5" />
            {cartCount > 0 && (
              <span className="absolute top-0.5 right-0.5 min-w-[16px] h-4 px-1 rounded-full bg-[#00A859] text-white text-[9px] font-bold flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>
        </div>

        {/* Search Input */}
        <div className="mt-3 h-11 px-4 rounded-xl bg-white border border-[#E5E7EB] flex items-center justify-between gap-2 focus-within:border-[#00A859]">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search Product"
            className="w-full bg-transparent text-sm text-[#111827] placeholder-[#9CA3AF] outline-none"
          />
          <Search className="w-4 h-4 text-[#111827] shrink-0" />
        </div>

        {/* Sort & Filter Chips */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar mt-3 pb-1">
          <button
            onClick={cycleSort}
            className={`px-3 py-1.5 rounded-xl border text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap ${
              sortBy !== 'default'
                ? 'bg-[#E8F7EF] border-[#00A859] text-[#00A859]'
                : 'bg-[#F7F8FA] border-[#E5E7EB] text-[#111827]'
            }`}
          >
            {sortBy === 'price-asc'
              ? 'Price: Low'
              : sortBy === 'price-desc'
              ? 'Price: High'
              : 'Sort by'}
            <ArrowUpDown className="w-3.5 h-3.5" />
          </button>

          <button
            onClick={() => setCatFilter('all')}
            className={`px-3 py-1.5 rounded-xl border text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap ${
              catFilter === 'all'
                ? 'bg-[#E8F7EF] border-[#00A859] text-[#00A859]'
                : 'bg-[#F7F8FA] border-[#E5E7EB] text-[#111827]'
            }`}
          >
            Filters
            <SlidersHorizontal className="w-3.5 h-3.5" />
          </button>

          {CATEGORIES.filter((c) => c.productCount > 0).map((c) => (
            <button
              key={c.id}
              onClick={() => setCatFilter(catFilter === c.id ? 'all' : c.id)}
              className={`px-3 py-1.5 rounded-xl border text-xs font-semibold whitespace-nowrap ${
                catFilter === c.id
                  ? 'bg-[#00A859] border-[#00A859] text-white'
                  : 'bg-[#F7F8FA] border-[#E5E7EB] text-[#111827]'
              }`}
            >
              {c.shortName}
            </button>
          ))}
        </div>
      </header>

      {allItems.length === 0 ? (
        <div className="py-20 px-6 text-center">
          <div className="w-16 h-16 rounded-full bg-[#E8F7EF] flex items-center justify-center mx-auto mb-4">
            <Heart className="w-8 h-8 text-[#00A859]" />
          </div>
          <h2 className="text-base font-bold text-[#111827]">Your Wishlist is Empty</h2>
          <p className="text-xs text-[#6B7280] mt-1.5">
            Tap the heart icon on any Bio Revival pearl product to save it here.
          </p>
          <button
            onClick={() => navigateTab('home')}
            className="mt-5 px-6 h-11 rounded-2xl bg-[#00A859] text-white text-xs font-semibold"
          >
            Browse Products
          </button>
        </div>
      ) : items.length === 0 ? (
        <div className="py-16 px-6 text-center">
          <p className="text-sm font-bold text-[#111827]">No matching wishlist items</p>
          <p className="text-xs text-[#6B7280] mt-1">Try clearing your search or category filter.</p>
        </div>
      ) : (
        <div className="px-4 divide-y divide-[#F3F4F6]">
          {items.map((product) => {
            const qty = getQty(product);
            return (
              <div
                key={product.id}
                onClick={() => openProduct(product.id)}
                className="flex gap-3.5 py-3.5 cursor-pointer"
              >
                <div className="w-[104px] h-[104px] rounded-2xl bg-[#F7F8FA] border border-[#F1F5F9] overflow-hidden shrink-0">
                  <img
                    src={product.images[0]}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="flex-1 min-w-0 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-[14px] font-bold text-[#111827] line-clamp-1">
                        {product.name}
                      </h3>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleWishlist(product.id);
                        }}
                        aria-label="Remove from wishlist"
                        className="shrink-0 p-0.5"
                      >
                        <Heart className="w-4 h-4 fill-[#EF4444] text-[#EF4444]" />
                      </button>
                    </div>
                    <p className="text-[12px] text-[#6B7280] mt-0.5">
                      {product.brand} • {product.code}
                    </p>
                    <div className="flex items-baseline gap-2 mt-1">
                      <span className="text-[16px] font-extrabold text-[#111827]">
                        ${product.price.toFixed(2)}
                      </span>
                      {product.minQty > 1 && (
                        <span className="text-[11px] text-[#6B7280]">Min {product.minQty}</span>
                      )}
                    </div>
                  </div>

                  <div
                    onClick={(e) => e.stopPropagation()}
                    className="flex items-center gap-2.5 mt-2"
                  >
                    <div className="h-9 px-2 rounded-xl border border-[#E5E7EB] bg-white flex items-center gap-2.5">
                      <button
                        type="button"
                        onClick={() => changeQty(product, -1)}
                        className="w-5 h-5 rounded-full border border-[#D1D5DB] flex items-center justify-center text-[#6B7280]"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="text-xs font-bold text-[#111827] min-w-[14px] text-center">
                        {qty}
                      </span>
                      <button
                        type="button"
                        onClick={() => changeQty(product, 1)}
                        className="w-5 h-5 rounded-full border border-[#00A859] text-[#00A859] flex items-center justify-center"
                        aria-label="Increase quantity"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => addToCart(product, null, qty)}
                      className="flex-1 h-9 rounded-xl bg-[#00A859] text-white text-xs font-semibold flex items-center justify-center gap-1.5 hover:bg-[#008F4B] transition-colors"
                    >
                      <ShoppingCart className="w-3.5 h-3.5" />
                      Add
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
