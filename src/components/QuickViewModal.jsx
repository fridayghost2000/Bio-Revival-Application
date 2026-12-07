import { useState } from 'react';
import { X, Minus, Plus, Heart, ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function QuickViewModal() {
  const { quickViewProduct, setQuickViewProduct, addToCart, wishlist, toggleWishlist, openProduct } = useApp();
  const [selectedPackIdx, setSelectedPackIdx] = useState(0);
  const [qty, setQty] = useState(null);

  if (!quickViewProduct) return null;

  const product = quickViewProduct;
  const minQty = product.minQty || 1;
  const currentQty = qty ?? minQty;
  const hasPacking = product.packingOptions && product.packingOptions.length > 0;
  const selectedPacking = hasPacking ? product.packingOptions[selectedPackIdx] || product.packingOptions[0] : null;
  const unitPrice = product.price + (selectedPacking?.priceDelta || 0);
  const isWishlisted = wishlist.includes(product.id);

  const close = () => {
    setQty(null);
    setSelectedPackIdx(0);
    setQuickViewProduct(null);
  };

  return (
    <div className="absolute inset-0 z-50 bg-black/45 flex items-end justify-center" onClick={close}>
      <div
        className="w-full bg-white rounded-t-3xl p-5 pb-7 max-h-[85%] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs font-semibold text-[#00A859] bg-[#E8F7EF] px-2.5 py-1 rounded-full">
            Quick View • {product.code}
          </span>
          <button onClick={close} className="w-8 h-8 rounded-full bg-[#F7F8FA] flex items-center justify-center text-[#6B7280]">
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex gap-3.5">
          <img
            src={product.images[0]}
            alt={product.name}
            className="w-24 h-28 rounded-2xl object-cover bg-[#F7F8FA] shrink-0 border border-[#E5E7EB]"
          />
          <div className="flex-1 min-w-0">
            <p className="text-[11px] text-[#6B7280] font-medium">{product.brand}</p>
            <h3 className="text-[15px] font-bold text-[#111827] leading-snug mt-0.5">{product.name}</h3>
            <div className="flex items-center gap-2 mt-1.5">
              <span className="text-lg font-extrabold text-[#00A859]">${unitPrice.toFixed(2)}</span>
            </div>
            {minQty > 1 && (
              <p className="text-[11px] text-[#6B7280] mt-1">Minimum order quantity: {minQty}</p>
            )}
          </div>
        </div>

        <p className="text-xs text-[#6B7280] leading-relaxed mt-3 line-clamp-3">{product.description}</p>

        {hasPacking && (
          <div className="mt-4">
            <p className="text-xs font-semibold text-[#111827] mb-2">Packing Size</p>
            <div className="flex flex-wrap gap-2">
              {product.packingOptions.map((opt, idx) => (
                <button
                  key={opt.label}
                  onClick={() => setSelectedPackIdx(idx)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-colors ${
                    selectedPackIdx === idx
                      ? 'bg-[#E8F7EF] border-[#00A859] text-[#00A859]'
                      : 'bg-white border-[#E5E7EB] text-[#111827]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="flex items-center justify-between mt-5 pt-4 border-t border-[#E5E7EB]">
          <div className="flex items-center gap-2 bg-[#F7F8FA] rounded-xl p-1 border border-[#E5E7EB]">
            <button
              onClick={() => setQty(Math.max(minQty, currentQty - 1))}
              className="w-8 h-8 rounded-lg bg-white flex items-center justify-center text-[#111827] shadow-2xs"
            >
              <Minus className="w-3.5 h-3.5" />
            </button>
            <span className="w-7 text-center text-sm font-bold text-[#111827]">{currentQty}</span>
            <button
              onClick={() => setQty(currentQty + 1)}
              className="w-8 h-8 rounded-lg bg-[#00A859] text-white flex items-center justify-center"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => toggleWishlist(product.id)}
              className="w-11 h-11 rounded-xl border border-[#E5E7EB] flex items-center justify-center"
            >
              <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-[#EF4444] text-[#EF4444]' : 'text-[#6B7280]'}`} />
            </button>
            <button
              onClick={() => {
                addToCart(product, selectedPacking, currentQty);
                close();
              }}
              className="px-5 h-11 rounded-xl bg-[#00A859] text-white text-sm font-semibold hover:bg-[#008F4B]"
            >
              Add • ${(unitPrice * currentQty).toFixed(2)}
            </button>
          </div>
        </div>

        <button
          onClick={() => {
            const id = product.id;
            close();
            openProduct(id);
          }}
          className="w-full mt-3 py-2.5 text-xs font-semibold text-[#00A859] flex items-center justify-center gap-1"
        >
          View Full Product Details <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
