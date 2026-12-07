import { Heart, Plus, Eye } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function ProductCard({ product, layout = 'grid' }) {
  const { wishlist, toggleWishlist, addToCart, openProduct, setQuickViewProduct } = useApp();
  const isWishlisted = wishlist.includes(product.id);

  if (layout === 'list') {
    return (
      <div
        onClick={() => openProduct(product.id)}
        className="flex gap-3 bg-white border border-[#E5E7EB] rounded-2xl p-3 shadow-xs active:scale-[0.99] transition-transform cursor-pointer"
      >
        <div className="relative w-24 h-24 shrink-0 rounded-xl bg-[#F7F8FA] overflow-hidden">
          <img
            src={product.images[0]}
            alt={product.name}
            className="w-full h-full object-cover"
            loading="lazy"
          />
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              toggleWishlist(product.id);
            }}
            aria-label="Toggle wishlist"
            className="absolute top-1.5 right-1.5 w-7 h-7 rounded-full bg-white/90 shadow-xs flex items-center justify-center"
          >
            <Heart
              className={`w-3.5 h-3.5 ${isWishlisted ? 'fill-[#EF4444] text-[#EF4444]' : 'text-[#6B7280]'}`}
            />
          </button>
        </div>

        <div className="flex-1 min-w-0 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-1.5 mb-0.5">
              <span className="text-[10px] text-[#6B7280] font-medium">{product.brand} • {product.code}</span>
            </div>
            <h3 className="text-[13px] font-semibold text-[#111827] line-clamp-2 leading-snug">
              {product.name}
            </h3>
            {product.minQty > 1 && (
              <p className="text-[11px] text-[#6B7280] mt-0.5">Min. order: {product.minQty} units</p>
            )}
          </div>

          <div className="flex items-center justify-between mt-2">
            <span className="text-[15px] font-bold text-[#111827]">${product.price.toFixed(2)}</span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setQuickViewProduct(product);
                }}
                aria-label="Quick view"
                className="w-8 h-8 rounded-xl border border-[#E5E7EB] flex items-center justify-center text-[#6B7280] hover:bg-[#F7F8FA]"
              >
                <Eye className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  addToCart(product);
                }}
                aria-label="Add to cart"
                className="w-8 h-8 rounded-xl bg-[#00A859] text-white flex items-center justify-center hover:bg-[#008F4B]"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      onClick={() => openProduct(product.id)}
      className="bg-white border border-[#E5E7EB] rounded-2xl p-2.5 flex flex-col justify-between shadow-xs active:scale-[0.98] transition-transform cursor-pointer"
    >
      <div>
        <div className="relative aspect-[4/4.3] rounded-xl bg-[#F7F8FA] overflow-hidden mb-2.5">
          <img
            src={product.images[0]}
            alt={product.name}
            className="w-full h-full object-cover"
            loading="lazy"
          />
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              toggleWishlist(product.id);
            }}
            aria-label="Toggle wishlist"
            className="absolute top-2 right-2 w-7 h-7 rounded-full bg-white/95 shadow-xs flex items-center justify-center"
          >
            <Heart
              className={`w-3.5 h-3.5 ${isWishlisted ? 'fill-[#EF4444] text-[#EF4444]' : 'text-[#6B7280]'}`}
            />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setQuickViewProduct(product);
            }}
            aria-label="Quick view"
            className="absolute bottom-2 right-2 w-7 h-7 rounded-full bg-white/95 shadow-xs flex items-center justify-center text-[#6B7280] hover:text-[#111827]"
          >
            <Eye className="w-3.5 h-3.5" />
          </button>
        </div>

        <p className="text-[10px] font-medium text-[#6B7280] uppercase tracking-wide">{product.brand}</p>
        <h3 className="text-[13px] font-semibold text-[#111827] line-clamp-2 leading-snug mt-0.5 min-h-[36px]">
          {product.name}
        </h3>
        {product.minQty > 1 && (
          <p className="text-[11px] text-[#6B7280] mt-0.5">Min qty: {product.minQty}</p>
        )}
      </div>

      <div className="flex items-center justify-between mt-2.5 pt-1">
        <div>
          <span className="text-[15px] font-bold text-[#111827]">${product.price.toFixed(2)}</span>
        </div>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            addToCart(product);
          }}
          aria-label="Add to cart"
          className="w-8 h-8 rounded-xl bg-[#00A859] text-white flex items-center justify-center hover:bg-[#008F4B] transition-colors"
        >
          <Plus className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
