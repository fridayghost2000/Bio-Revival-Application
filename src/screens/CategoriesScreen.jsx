import { useState } from 'react';
import { ArrowLeft, Search, LayoutGrid, List, ArrowUpDown, PackageOpen } from 'lucide-react';
import { CATEGORIES, PRODUCTS } from '../data/bioRevivalData';
import { useApp } from '../context/AppContext';
import ProductCard from '../components/ProductCard';

const CATEGORY_TINTS = [
  'bg-[#FEF3C7]',
  'bg-[#FFE4E6]',
  'bg-[#E0F2FE]',
  'bg-[#E8F7EF]',
  'bg-[#E0E7FF]',
  'bg-[#F3E8FF]',
  'bg-[#ECFDF5]',
];

export function CategoriesScreen() {
  const { openCategory, navigateTab } = useApp();

  return (
    <div className="pb-8 bg-gradient-to-b from-[#E5FAEC]/60 via-[#F5FDF8]/40 to-[#F9FAFB] min-h-full">
      <header className="px-4 pt-4 pb-3 bg-white border-b border-[#F3F4F6] sticky top-0 z-20 flex items-center gap-3">
        <button
          onClick={() => navigateTab('home')}
          className="w-8 h-8 rounded-full flex items-center justify-center text-[#111827] hover:bg-[#F7F8FA]"
          aria-label="Back to Home"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <h1 className="text-[17px] font-bold text-[#111827]">Categories</h1>
      </header>

      <div className="p-4 grid grid-cols-2 gap-3.5">
        {CATEGORIES.map((cat, idx) => (
          <button
            key={cat.id}
            onClick={() => openCategory(cat.id)}
            className="bg-white rounded-2xl py-5 px-3 flex flex-col items-center text-center shadow-[0_2px_12px_rgba(17,24,39,0.04)] border border-[#F1F5F9] hover:border-[#00A859] active:scale-[0.98] transition-all"
          >
            <div
              className={`w-[76px] h-[76px] rounded-full ${CATEGORY_TINTS[idx % CATEGORY_TINTS.length]} p-1.5 flex items-center justify-center overflow-hidden`}
            >
              <img
                src={cat.image}
                alt={cat.name}
                className="w-full h-full object-cover rounded-full"
              />
            </div>
            <h2 className="text-[13px] font-bold text-[#111827] mt-3.5 leading-snug line-clamp-2">
              {cat.name}
            </h2>
            <span className="text-[12px] font-medium text-[#6B7280] mt-1">
              {cat.productCount} {cat.productCount === 1 ? 'item' : 'items'}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}

export function CategoryProductsScreen({ categoryId }) {
  const { setSubScreen, openCategory, openSearch } = useApp();
  const [layout, setLayout] = useState('grid');
  const [sortBy, setSortBy] = useState('default'); // 'default' | 'price-asc' | 'price-desc' | 'name'

  const category = CATEGORIES.find((c) => c.id === categoryId) || CATEGORIES[0];
  let items = PRODUCTS.filter((p) => p.categoryIds.includes(category.id));

  if (sortBy === 'price-asc') items = [...items].sort((a, b) => a.price - b.price);
  if (sortBy === 'price-desc') items = [...items].sort((a, b) => b.price - a.price);
  if (sortBy === 'name') items = [...items].sort((a, b) => a.name.localeCompare(b.name));

  return (
    <div className="pb-24 bg-white min-h-dvh">
      <header className="px-4 pt-4 pb-3 border-b border-[#E5E7EB] sticky top-0 bg-white z-20">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setSubScreen(null)}
            className="w-9 h-9 rounded-full bg-[#F7F8FA] border border-[#E5E7EB] flex items-center justify-center shrink-0"
          >
            <ArrowLeft className="w-4 h-4 text-[#111827]" />
          </button>
          <div className="flex-1 min-w-0">
            <h1 className="text-base font-extrabold text-[#111827] truncate">{category.name}</h1>
            <p className="text-[11px] text-[#6B7280]">{items.length} products available</p>
          </div>
          <button
            onClick={() => openSearch('')}
            className="w-9 h-9 rounded-full bg-[#F7F8FA] border border-[#E5E7EB] flex items-center justify-center shrink-0"
          >
            <Search className="w-4 h-4 text-[#111827]" />
          </button>
        </div>

        {/* Category Pills */}
        <div className="flex gap-2 overflow-x-auto no-scrollbar mt-3 pb-1">
          {CATEGORIES.map((c) => (
            <button
              key={c.id}
              onClick={() => openCategory(c.id)}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap border transition-colors ${
                c.id === category.id
                  ? 'bg-[#00A859] text-white border-[#00A859]'
                  : 'bg-[#F7F8FA] text-[#6B7280] border-[#E5E7EB]'
              }`}
            >
              {c.shortName}
            </button>
          ))}
        </div>

        {/* Sort & View Controls */}
        <div className="flex items-center justify-between mt-3 pt-2 border-t border-[#F3F4F6]">
          <div className="flex items-center gap-1.5">
            <ArrowUpDown className="w-3.5 h-3.5 text-[#6B7280]" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="text-xs font-semibold text-[#111827] bg-transparent outline-none"
            >
              <option value="default">Sort: Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="name">Name: A to Z</option>
            </select>
          </div>

          <div className="flex items-center gap-1 bg-[#F7F8FA] p-1 rounded-xl border border-[#E5E7EB]">
            <button
              onClick={() => setLayout('grid')}
              className={`p-1.5 rounded-lg ${layout === 'grid' ? 'bg-white text-[#00A859] shadow-2xs' : 'text-[#6B7280]'}`}
              aria-label="Grid view"
            >
              <LayoutGrid className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => setLayout('list')}
              className={`p-1.5 rounded-lg ${layout === 'list' ? 'bg-white text-[#00A859] shadow-2xs' : 'text-[#6B7280]'}`}
              aria-label="List view"
            >
              <List className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </header>

      <div className="p-4">
        {items.length === 0 ? (
          <div className="py-16 text-center px-6">
            <div className="w-16 h-16 rounded-full bg-[#E8F7EF] flex items-center justify-center mx-auto mb-4">
              <PackageOpen className="w-8 h-8 text-[#00A859]" />
            </div>
            <h3 className="text-base font-bold text-[#111827]">No Products Listed Yet</h3>
            <p className="text-xs text-[#6B7280] mt-1.5 leading-relaxed">
              {category.name} currently has no active items listed on bio-revival.com. For wholesale inquiries, contact{' '}
              <span className="font-semibold text-[#00A859]">burstactive@gmail.com</span>.
            </p>
          </div>
        ) : layout === 'grid' ? (
          <div className="grid grid-cols-2 gap-3">
            {items.map((product) => (
              <ProductCard key={product.id} product={product} layout="grid" />
            ))}
          </div>
        ) : (
          <div className="space-y-3">
            {items.map((product) => (
              <ProductCard key={product.id} product={product} layout="list" />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
