import { useState } from 'react';
import {
  ArrowLeft,
  ShoppingCart,
  Heart,
  Share2,
  ChevronDown,
  ChevronRight,
  Clock,
  Truck,
  MessageSquare,
  Minus,
  Plus,
  Info,
} from 'lucide-react';
import { PRODUCTS } from '../data/bioRevivalData';
import { useApp } from '../context/AppContext';

export default function ProductDetailScreen({ productId }) {
  const { setSubScreen, wishlist, toggleWishlist, addToCart, showToast, navigateTab, cartCount, openProduct, openCategory } = useApp();
  const product = PRODUCTS.find((p) => p.id === productId) || PRODUCTS[0];

  const [imgIdx, setImgIdx] = useState(0);
  const [packIdx, setPackIdx] = useState(0);
  const minQty = product.minQty || 1;
  const [qty, setQty] = useState(minQty);

  const [detailsOpen, setDetailsOpen] = useState(true);
  const [keyInfoOpen, setKeyInfoOpen] = useState(false);
  const [nutritionOpen, setNutritionOpen] = useState(false);
  const [reviewsOpen, setReviewsOpen] = useState(false);

  const hasPacking = product.packingOptions && product.packingOptions.length > 0;
  const selectedPacking = hasPacking ? product.packingOptions[packIdx] || product.packingOptions[0] : null;
  const unitPrice = product.price + (selectedPacking?.priceDelta || 0);
  const isWishlisted = wishlist.includes(product.id);

  const relatedProducts = PRODUCTS.filter((p) => p.id !== product.id).slice(0, 6);

  return (
    <div className="bg-white min-h-full flex flex-col">
      {/* Top Bar */}
      <header className="px-4 pt-4 pb-3 bg-white sticky top-0 z-20 flex items-center justify-between border-b border-[#F3F4F6]">
        <div className="flex items-center gap-2.5">
          <button
            onClick={() => setSubScreen(null)}
            className="w-8 h-8 rounded-full flex items-center justify-center text-[#111827] hover:bg-[#F7F8FA]"
            aria-label="Back"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="text-[17px] font-bold text-[#111827]">Product Details</h1>
        </div>

        <button
          onClick={() => navigateTab('cart')}
          aria-label="Cart"
          className="w-9 h-9 rounded-full flex items-center justify-center text-[#111827] relative hover:bg-[#F7F8FA]"
        >
          <ShoppingCart className="w-5 h-5" />
          {cartCount > 0 && (
            <span className="absolute top-0.5 right-0.5 min-w-[16px] h-4 px-1 rounded-full bg-[#00A859] text-white text-[9px] font-bold flex items-center justify-center">
              {cartCount}
            </span>
          )}
        </button>
      </header>

      <div className="flex-1 pb-6">
        {/* Main Image + Thumbnails */}
        <div className="px-4 pt-3 bg-gradient-to-b from-[#E5FAEC]/40 via-white to-white">
          <div className="rounded-2xl overflow-hidden bg-white border border-[#E5E7EB] aspect-square">
            <img
              src={product.images[imgIdx] || product.images[0]}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>

          {product.images.length > 1 && (
            <div className="flex gap-2.5 mt-3 overflow-x-auto no-scrollbar pb-1">
              {product.images.map((img, idx) => (
                <button
                  key={img}
                  onClick={() => setImgIdx(idx)}
                  className={`w-14 h-14 rounded-xl overflow-hidden border-2 shrink-0 bg-white transition-colors ${
                    idx === imgIdx ? 'border-[#00A859]' : 'border-[#E5E7EB]'
                  }`}
                >
                  <img src={img} alt={`${product.name} ${idx + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Info Bordered Card */}
        <div className="px-4 mt-3">
          <div className="bg-white border border-[#E5E7EB] rounded-2xl p-4 shadow-[0_2px_10px_rgba(17,24,39,0.03)]">
            <div className="flex items-start justify-between gap-3">
              <h2 className="text-[17px] font-extrabold text-[#111827] leading-snug">
                {product.name}
              </h2>
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  onClick={() => toggleWishlist(product.id)}
                  aria-label="Toggle wishlist"
                  className="w-8 h-8 rounded-full border border-[#E5E7EB] flex items-center justify-center"
                >
                  <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-[#EF4444] text-[#EF4444]' : 'text-[#6B7280]'}`} />
                </button>
                <button
                  onClick={() => showToast('Product link copied')}
                  aria-label="Share"
                  className="w-8 h-8 rounded-full border border-[#E5E7EB] flex items-center justify-center text-[#6B7280]"
                >
                  <Share2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between mt-2">
              <button
                onClick={() => openCategory(product.categoryIds[0])}
                className="text-xs font-semibold text-[#00A859] underline underline-offset-2"
              >
                {product.brand} Store
              </button>
              <span className="text-xs text-[#6B7280] font-medium">
                Code: <strong className="text-[#111827]">{product.code}</strong> • {product.availability}
              </span>
            </div>

            <p className="text-xs text-[#6B7280] leading-relaxed mt-2.5">
              {product.description}
            </p>

            <div className="flex items-center justify-between mt-3 pb-3 border-b border-[#F3F4F6]">
              <div className="flex items-baseline gap-2">
                <span className="text-lg font-extrabold text-[#111827]">${unitPrice.toFixed(2)}</span>
                <span className="text-[11px] text-[#6B7280]">Ex Tax</span>
              </div>
              {minQty > 1 && (
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-1 rounded-full bg-[#FFF8E1] text-[#92400E]">
                  <Info className="w-3 h-3" /> Min qty: {minQty}
                </span>
              )}
            </div>

            {/* Packing Options & Quantity */}
            <div className="mt-3 space-y-3 pb-3 border-b border-[#F3F4F6]">
              {hasPacking && (
                <div>
                  <p className="text-xs font-bold text-[#111827] mb-1.5">Packing Size</p>
                  <div className="flex flex-wrap gap-2">
                    {product.packingOptions.map((opt, idx) => (
                      <button
                        key={opt.label}
                        onClick={() => setPackIdx(idx)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-colors ${
                          packIdx === idx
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

              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#111827]">Quantity</span>
                <div className="flex items-center gap-2 bg-[#F7F8FA] border border-[#E5E7EB] rounded-xl p-1">
                  <button
                    onClick={() => setQty(Math.max(minQty, qty - 1))}
                    className="w-7 h-7 rounded-lg bg-white flex items-center justify-center text-[#111827] shadow-2xs"
                    aria-label="Decrease"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="w-6 text-center text-xs font-bold text-[#111827]">{qty}</span>
                  <button
                    onClick={() => setQty(qty + 1)}
                    className="w-7 h-7 rounded-lg bg-[#00A859] text-white flex items-center justify-center"
                    aria-label="Increase"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>

            {/* View product details Accordion */}
            <button
              onClick={() => setDetailsOpen(!detailsOpen)}
              className="w-full flex items-center justify-between py-3 text-sm font-bold text-[#00A859]"
            >
              <span>View product details</span>
              <ChevronDown className={`w-4 h-4 transition-transform ${detailsOpen ? 'rotate-180' : ''}`} />
            </button>

            {detailsOpen && (
              <div className="space-y-2.5 pb-2">
                {/* 3 Highlight Cards */}
                <div className="grid grid-cols-3 gap-2">
                  <div className="bg-[#F7F8FA] rounded-xl p-2.5 text-center">
                    <div className="w-7 h-7 rounded-full bg-[#E8F7EF] text-[#00A859] flex items-center justify-center mx-auto mb-1">
                      <Clock className="w-3.5 h-3.5" />
                    </div>
                    <p className="text-[11px] font-bold text-[#111827]">
                      {product.shelfLife || '12 months'}
                    </p>
                    <p className="text-[10px] text-[#6B7280]">Shelf Life</p>
                  </div>
                  <div className="bg-[#F7F8FA] rounded-xl p-2.5 text-center">
                    <div className="w-7 h-7 rounded-full bg-[#E8F7EF] text-[#00A859] flex items-center justify-center mx-auto mb-1">
                      <Truck className="w-3.5 h-3.5" />
                    </div>
                    <p className="text-[11px] font-bold text-[#111827]">Fast</p>
                    <p className="text-[10px] text-[#6B7280]">Delivery</p>
                  </div>
                  <div className="bg-[#F7F8FA] rounded-xl p-2.5 text-center">
                    <div className="w-7 h-7 rounded-full bg-[#E8F7EF] text-[#00A859] flex items-center justify-center mx-auto mb-1">
                      <MessageSquare className="w-3.5 h-3.5" />
                    </div>
                    <p className="text-[11px] font-bold text-[#111827]">Direct</p>
                    <p className="text-[10px] text-[#6B7280]">Support</p>
                  </div>
                </div>

                {/* Key Information's */}
                <div className="bg-[#F7F8FA] rounded-xl overflow-hidden">
                  <button
                    onClick={() => setKeyInfoOpen(!keyInfoOpen)}
                    className="w-full flex items-center justify-between px-3.5 py-3 text-xs font-bold text-[#111827]"
                  >
                    <span>Key Information</span>
                    <ChevronRight className={`w-4 h-4 text-[#6B7280] transition-transform ${keyInfoOpen ? 'rotate-90' : ''}`} />
                  </button>
                  {keyInfoOpen && (
                    <div className="px-3.5 pb-3 text-xs text-[#6B7280] space-y-1.5 border-t border-[#E5E7EB]/60 pt-2">
                      {product.origin && <p><strong className="text-[#111827]">Origin:</strong> {product.origin}</p>}
                      {product.color && <p><strong className="text-[#111827]">Colour:</strong> {product.color}</p>}
                      {product.taste && <p><strong className="text-[#111827]">Taste:</strong> {product.taste}</p>}
                      {product.packagingInfo && <p><strong className="text-[#111827]">Packaging &amp; Storage:</strong> {product.packagingInfo}</p>}
                      <p><strong className="text-[#111827]">Quality:</strong> 100% Natural, No GMO, No Preservatives</p>
                    </div>
                  )}
                </div>

                {/* Nutritional Info */}
                <div className="bg-[#F7F8FA] rounded-xl overflow-hidden">
                  <button
                    onClick={() => setNutritionOpen(!nutritionOpen)}
                    className="w-full flex items-center justify-between px-3.5 py-3 text-xs font-bold text-[#111827]"
                  >
                    <span>Nutritional Info</span>
                    <ChevronRight className={`w-4 h-4 text-[#6B7280] transition-transform ${nutritionOpen ? 'rotate-90' : ''}`} />
                  </button>
                  {nutritionOpen && (
                    <div className="px-3.5 pb-3 border-t border-[#E5E7EB]/60 pt-2">
                      {product.nutrition ? (
                        <div className="grid grid-cols-2 gap-1.5 text-xs">
                          <div className="bg-white p-2 rounded-lg border border-[#E5E7EB]">
                            <span className="text-[#6B7280] block text-[10px]">Proteins</span>
                            <strong className="text-[#111827]">{product.nutrition.proteins}</strong>
                          </div>
                          <div className="bg-white p-2 rounded-lg border border-[#E5E7EB]">
                            <span className="text-[#6B7280] block text-[10px]">Carbohydrates</span>
                            <strong className="text-[#111827]">{product.nutrition.carbohydrates}</strong>
                          </div>
                          <div className="bg-white p-2 rounded-lg border border-[#E5E7EB]">
                            <span className="text-[#6B7280] block text-[10px]">Fat</span>
                            <strong className="text-[#111827]">{product.nutrition.fat}</strong>
                          </div>
                          <div className="bg-white p-2 rounded-lg border border-[#E5E7EB]">
                            <span className="text-[#6B7280] block text-[10px]">Energy ({product.nutrition.serving})</span>
                            <strong className="text-[#00A859]">{product.nutrition.energy}</strong>
                          </div>
                        </div>
                      ) : (
                        <p className="text-xs text-[#6B7280]">
                          Detailed nutrition label not published on bio-revival.com for this item.
                        </p>
                      )}
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Green-tinted Review Accordion */}
            <div className="mt-2">
              <button
                onClick={() => setReviewsOpen(!reviewsOpen)}
                className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-[#D1FADF] text-[#059669] text-xs font-bold"
              >
                <span>Review</span>
                <ChevronDown className={`w-4 h-4 transition-transform ${reviewsOpen ? 'rotate-180' : ''}`} />
              </button>
              {reviewsOpen && (
                <div className="mt-2 p-3 rounded-xl bg-[#F7F8FA] text-xs text-[#6B7280]">
                  No verified customer reviews are listed on bio-revival.com for this product yet.
                </div>
              )}
            </div>
          </div>
        </div>

        {/* You May Also Like */}
        <section className="mt-6">
          <div className="px-4 flex items-center justify-between mb-3">
            <h2 className="text-[16px] font-extrabold text-[#111827]">You May Also Like</h2>
            <button
              onClick={() => navigateTab('categories')}
              className="text-xs font-semibold text-[#00A859] flex items-center gap-0.5"
            >
              See All <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="flex gap-3 overflow-x-auto no-scrollbar px-4">
            {relatedProducts.map((item) => (
              <div
                key={item.id}
                onClick={() => openProduct(item.id)}
                className="w-[152px] shrink-0 bg-white rounded-2xl p-2 border border-[#F1F5F9] shadow-2xs cursor-pointer"
              >
                <div className="relative aspect-square rounded-xl bg-[#F7F8FA] overflow-hidden mb-2">
                  <img src={item.images[0]} alt={item.name} className="w-full h-full object-cover" />
                </div>
                <p className="text-[10px] text-[#6B7280]">{item.brand}</p>
                <h3 className="text-xs font-bold text-[#111827] line-clamp-1 mt-0.5">{item.name}</h3>
                <p className="text-sm font-extrabold text-[#111827] mt-1">${item.price.toFixed(2)}</p>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Sticky Bottom Add-to-Cart Bar */}
      <div className="sticky bottom-0 left-0 right-0 w-full bg-white border-t border-[#E5E7EB] px-4 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] flex items-center justify-between gap-4 z-30">
        <div>
          <p className="text-[11px] text-[#6B7280] font-medium">Total ({qty} units)</p>
          <p className="text-lg font-extrabold text-[#111827] leading-tight tabular-nums">
            ${(unitPrice * qty).toFixed(2)}
          </p>
        </div>

        <button
          onClick={() => {
            addToCart(product, selectedPacking, qty);
            navigateTab('cart');
          }}
          className="flex-1 h-12 rounded-2xl bg-[#00A859] text-white font-semibold text-sm flex items-center justify-center hover:bg-[#008F4B] transition-colors"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}
