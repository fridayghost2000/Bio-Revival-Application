import { useEffect, useRef, useState } from 'react';
import {
  MapPin,
  Bell,
  Search,
  ChevronRight,
  ChevronDown,
  ShoppingCart,
  Heart,
  Minus,
  Plus,
  UtensilsCrossed,
} from 'lucide-react';
import { BRAND_INFO, CATEGORIES, PRODUCTS, PROMO_BANNERS, RECIPES } from '../data/bioRevivalData';
import { useApp } from '../context/AppContext';

const PASTEL_BG = [
  'bg-[#E8F7EF]',
  'bg-[#FFF8E1]',
  'bg-[#FCE7F3]',
  'bg-[#E0F2FE]',
  'bg-[#F3E8FF]',
  'bg-[#ECFDF5]',
  'bg-[#FEF3C7]',
];

function FramlyHomeProductCard({ product, badgeText = null, badgeColor = 'bg-[#00A859]', showAddRow = true }) {
  const { wishlist, toggleWishlist, addToCart, updateCartQty, cart, openProduct } = useApp();
  const isWishlisted = wishlist.includes(product.id);

  // Check if product is in cart (any packing)
  const cartItem = cart.find((c) => c.productId === product.id);

  return (
    <div
      onClick={() => openProduct(product.id)}
      className="w-[162px] shrink-0 bg-white rounded-2xl p-2 border border-[#F1F5F9] shadow-[0_2px_10px_rgba(17,24,39,0.04)] flex flex-col justify-between cursor-pointer"
    >
      <div>
        <div className="relative aspect-square rounded-xl bg-[#F7F8FA] overflow-hidden mb-2">
          <img
            src={product.images[0]}
            alt={product.name}
            className="w-full h-full object-cover"
          />
          {badgeText && (
            <span
              className={`absolute top-2 left-2 text-[9px] font-extrabold uppercase tracking-wide px-2 py-0.5 rounded-md text-white ${badgeColor}`}
            >
              {badgeText}
            </span>
          )}
        </div>

        <p className="text-[10px] font-medium text-[#6B7280] truncate">
          {product.brand} • {product.code}
        </p>
        <h3 className="text-[13px] font-bold text-[#111827] line-clamp-1 mt-0.5">
          {product.name}
        </h3>
        <div className="flex items-center gap-1.5 mt-1">
          <span className="text-[14px] font-extrabold text-[#111827]">
            ${product.price.toFixed(2)}
          </span>
          {product.minQty > 1 && (
            <span className="text-[10px] text-[#6B7280]">Min {product.minQty}</span>
          )}
        </div>
      </div>

      {showAddRow && (
        <div className="flex items-center gap-1.5 mt-2.5">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              toggleWishlist(product.id);
            }}
            aria-label="Toggle wishlist"
            className="w-9 h-9 rounded-xl bg-[#F3F4F6] flex items-center justify-center shrink-0 hover:bg-[#E5E7EB]"
          >
            <Heart
              className={`w-4 h-4 ${isWishlisted ? 'fill-[#EF4444] text-[#EF4444]' : 'text-[#6B7280]'}`}
            />
          </button>

          {cartItem ? (
            <div
              onClick={(e) => e.stopPropagation()}
              className="flex-1 h-9 rounded-xl border border-[#E5E7EB] bg-white flex items-center justify-between px-1.5"
            >
              <button
                type="button"
                onClick={() => updateCartQty(cartItem.key, -1)}
                className="w-6 h-6 rounded-full border border-[#E5E7EB] flex items-center justify-center text-[#111827]"
                aria-label="Decrease"
              >
                <Minus className="w-3 h-3" />
              </button>
              <span className="text-xs font-bold text-[#111827]">{cartItem.quantity}</span>
              <button
                type="button"
                onClick={() => updateCartQty(cartItem.key, 1)}
                className="w-6 h-6 rounded-full border border-[#00A859] text-[#00A859] flex items-center justify-center"
                aria-label="Increase"
              >
                <Plus className="w-3 h-3" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                addToCart(product);
              }}
              className="flex-1 h-9 rounded-xl bg-[#00A859] text-white text-xs font-semibold flex items-center justify-center gap-1 hover:bg-[#008F4B] transition-colors"
            >
              <ShoppingCart className="w-3.5 h-3.5" />
              Add
            </button>
          )}
        </div>
      )}
    </div>
  );
}

export default function HomeScreen() {
  const {
    deliveryLocation,
    openSearch,
    openCategory,
    navigateTab,
    openProduct,
    setSubScreen,
    cartCount,
  } = useApp();
  const [bannerIdx, setBannerIdx] = useState(0);
  const dragStartX = useRef(null);
  const didSwipe = useRef(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setBannerIdx((prev) => (prev + 1) % PROMO_BANNERS.length);
    }, 3500);
    return () => clearInterval(interval);
  }, [bannerIdx]);

  const handlePointerDown = (e) => {
    dragStartX.current = e.clientX;
    didSwipe.current = false;
  };

  const handlePointerUp = (e) => {
    if (dragStartX.current === null) return;
    const diff = e.clientX - dragStartX.current;
    dragStartX.current = null;
    if (Math.abs(diff) > 35) {
      didSwipe.current = true;
      if (diff < 0) {
        setBannerIdx((prev) => (prev + 1) % PROMO_BANNERS.length);
      } else {
        setBannerIdx((prev) => (prev - 1 + PROMO_BANNERS.length) % PROMO_BANNERS.length);
      }
    }
  };

  const activeBanner = PROMO_BANNERS[bannerIdx];
  const featuredProducts = PRODUCTS.filter((p) => p.featured);
  const popularProducts = PRODUCTS.filter((p) =>
    ['olive-oil', 'juices'].some((cat) => p.categoryIds.includes(cat))
  );
  const newArrivals = PRODUCTS.filter((p) => ['36', '24', '35', '34'].includes(p.id));

  return (
    <div className="pb-6 bg-white">
      {/* Framly Top Mint Gradient Header */}
      <div className="bg-gradient-to-b from-[#DFF7E8] via-[#F2FBF6] to-white px-4 pt-3 pb-4">
        {/* Mobile & Tablet Top Logo (visible on phone & tablet) */}
        <div className="flex min-[1440px]:hidden items-center justify-center mb-3">
          <img src={BRAND_INFO.logo} alt="Bio Revival" className="h-6 object-contain" />
        </div>

        {/* Desktop Mockup Status Bar (matches Framly mockup) */}
        <div className="hidden min-[1440px]:flex items-center justify-between text-[11px] font-bold text-[#111827] mb-3 px-1">
          <span>9:41</span>
          <div className="flex items-center gap-1.5">
            <img src={BRAND_INFO.logo} alt="Bio Revival" className="h-4 object-contain" />
          </div>
          <div className="flex items-center gap-1">
            <span className="inline-block w-3 h-2.5 rounded-xs border border-[#111827] relative">
              <span className="absolute inset-0.5 bg-[#111827]" />
            </span>
          </div>
        </div>

        {/* Delivery To + Bell + Cart */}
        <div className="flex items-center justify-between gap-2">
          <button
            onClick={() => setSubScreen({ name: 'account-sub', params: { page: 'addresses' } })}
            className="text-left min-w-0"
          >
            <p className="text-[11px] text-[#6B7280] font-medium leading-none">Delivery To</p>
            <div className="flex items-center gap-1 mt-1">
              <MapPin className="w-3.5 h-3.5 text-[#111827] shrink-0" />
              <span className="text-[13px] font-bold text-[#111827] truncate">{deliveryLocation}</span>
              <ChevronDown className="w-3.5 h-3.5 text-[#6B7280] shrink-0" />
            </div>
          </button>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => setSubScreen({ name: 'account-sub', params: { page: 'notifications' } })}
              aria-label="Notifications"
              className="w-10 h-10 rounded-full bg-white shadow-xs border border-[#F3F4F6] flex items-center justify-center text-[#111827] relative"
            >
              <Bell className="w-4 h-4" />
              <span className="w-2 h-2 rounded-full bg-[#00A859] absolute top-2.5 right-2.5" />
            </button>
            <button
              onClick={() => navigateTab('cart')}
              aria-label="Cart"
              className="w-10 h-10 rounded-full bg-white shadow-xs border border-[#F3F4F6] flex items-center justify-center text-[#111827] relative"
            >
              <ShoppingCart className="w-4 h-4" />
              {cartCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 min-w-[16px] h-4 px-1 rounded-full bg-[#00A859] text-white text-[9px] font-bold flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Search Input Pill (Icon on right like Framly) */}
        <button
          onClick={() => openSearch('')}
          className="mt-3 w-full h-11 px-4 rounded-full bg-white border border-[#E5E7EB] shadow-2xs flex items-center justify-between text-[#9CA3AF] text-sm"
        >
          <span>Search Product</span>
          <Search className="w-4 h-4 text-[#111827]" />
        </button>

        {/* Hero Promo Banner (Auto-sliding + Manual Swipe/Drag) */}
        <div className="mt-4">
          <div
            onPointerDown={handlePointerDown}
            onPointerUp={handlePointerUp}
            onClick={() => {
              if (!didSwipe.current) openCategory(activeBanner.categoryId);
              didSwipe.current = false;
            }}
            className="relative rounded-2xl overflow-hidden aspect-[16/8.6] md:aspect-[16/5.5] min-[1440px]:aspect-[16/8.6] bg-[#111827] shadow-xs cursor-grab active:cursor-grabbing select-none touch-pan-y"
          >
            <div
              className="flex h-full transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${bannerIdx * 100}%)` }}
            >
              {PROMO_BANNERS.map((banner) => (
                <div key={banner.id} className="w-full h-full shrink-0 relative">
                  <img
                    src={banner.image}
                    alt={banner.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/35 to-transparent p-4 flex flex-col justify-center">
                    <h2 className="text-[14px] font-bold text-white leading-snug max-w-[70%]">
                      {banner.title}
                    </h2>
                    <p className="text-[10px] text-white/85 mt-0.5 max-w-[70%] line-clamp-1">
                      {banner.subtitle}
                    </p>
                    <span className="mt-2 self-start px-2.5 py-1 rounded-md bg-[#00A859] text-white text-[10px] font-bold">
                      Shop Now
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Carousel Dots */}
            <div className="absolute bottom-2.5 left-1/2 -translate-x-1/2 flex gap-1.5 z-10">
              {PROMO_BANNERS.map((b, idx) => (
                <button
                  key={b.id}
                  onClick={(e) => {
                    e.stopPropagation();
                    setBannerIdx(idx);
                  }}
                  className={`h-1.5 rounded-full transition-all ${
                    idx === bannerIdx ? 'w-5 bg-white' : 'w-1.5 bg-white/50'
                  }`}
                  aria-label={`Banner ${idx + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Categories (Circular pastel tiles like Framly) */}
      <section className="mt-2">
        <div className="px-4 flex items-center justify-between mb-3">
          <h2 className="text-[16px] font-extrabold text-[#111827]">Categories</h2>
          <button
            onClick={() => navigateTab('categories')}
            className="text-xs font-semibold text-[#00A859] flex items-center gap-0.5"
          >
            See All <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="flex gap-3.5 overflow-x-auto no-scrollbar px-4">
          {CATEGORIES.map((cat, idx) => (
            <button
              key={cat.id}
              onClick={() => openCategory(cat.id)}
              className="w-[72px] shrink-0 flex flex-col items-center text-center"
            >
              <div
                className={`w-16 h-16 rounded-full ${PASTEL_BG[idx % PASTEL_BG.length]} p-1.5 flex items-center justify-center overflow-hidden border border-black/5`}
              >
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-full object-cover rounded-full"
                />
              </div>
              <span className="text-[11px] font-semibold text-[#111827] mt-1.5 line-clamp-2 leading-tight">
                {cat.shortName}
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* Featured Products (Horizontal scroll with Heart + Add row like Framly) */}
      <section className="mt-6">
        <div className="px-4 flex items-center justify-between mb-3">
          <h2 className="text-[16px] font-extrabold text-[#111827]">Featured Products</h2>
          <button
            onClick={() => openCategory('balsamic-vinegar')}
            className="text-xs font-semibold text-[#00A859] flex items-center gap-0.5"
          >
            See All <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="flex gap-3 overflow-x-auto no-scrollbar px-4 pb-1">
          {featuredProducts.map((product) => (
            <FramlyHomeProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Dark Gourmet Promo Banner (Matches Framly #FIRSTBUY dark card) */}
      <section className="px-4 mt-6">
        <div
          onClick={() => openProduct('36')}
          className="relative rounded-2xl overflow-hidden bg-[#1F2428] h-[136px] flex items-center cursor-pointer"
        >
          <img
            src="https://bio-revival.com/image/catalog/IMG_5152.JPG-RRR.JPG"
            alt="Burst Active Gourmet Pearls"
            className="absolute right-0 top-0 h-full w-1/2 object-cover opacity-85"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#181C20] via-[#181C20]/90 to-transparent" />
          <div className="relative z-10 p-4 max-w-[65%]">
            <p className="text-[11px] font-bold tracking-wide text-[#FFC107]">
              Burst Active
            </p>
            <h3 className="text-[15px] font-bold text-white leading-snug mt-0.5">
              100% Natural Gourmet Pearls
            </h3>
            <span className="inline-block mt-2.5 px-3 py-1 rounded-lg bg-[#00A859] text-white text-[11px] font-semibold">
              Shop Now
            </span>
          </div>
        </div>
      </section>

      {/* Popular Products (Olive Oil & Juice Pearls) */}
      <section className="mt-6">
        <div className="px-4 flex items-center justify-between mb-3">
          <h2 className="text-[16px] font-extrabold text-[#111827]">Popular Pearls</h2>
          <button
            onClick={() => openCategory('olive-oil')}
            className="text-xs font-semibold text-[#00A859] flex items-center gap-0.5"
          >
            See All <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="flex gap-3 overflow-x-auto no-scrollbar px-4 pb-1">
          {popularProducts.map((product) => (
            <FramlyHomeProductCard
              key={product.id}
              product={product}
              showAddRow={false}
            />
          ))}
        </div>
      </section>

      {/* Mid Banner 2 (Seaweed Vegan Caviar) */}
      <section className="px-4 mt-6">
        <div
          onClick={() => openCategory('caviar')}
          className="relative rounded-2xl overflow-hidden bg-[#5B8FA3] h-[132px] flex items-center cursor-pointer"
        >
          <img
            src="https://bio-revival.com/image/catalog/articles/caviar%20-%207-800x462.jpg"
            alt="Seaweed Vegan Caviar"
            className="absolute right-0 top-0 h-full w-1/2 object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#4B7E91] via-[#4B7E91]/90 to-transparent" />
          <div className="relative z-10 p-4 max-w-[65%]">
            <span className="inline-block text-[10px] font-semibold bg-white/20 text-white px-2.5 py-0.5 rounded-md">
              Vegan &amp; Paleo
            </span>
            <h3 className="text-[15px] font-bold text-white leading-tight mt-1.5">
              Seaweed Vegan Caviar
            </h3>
            <p className="text-[11px] text-white/85 mt-0.5">Cholesterol-free delicacy</p>
            <span className="inline-block mt-2 px-3 py-1 rounded-lg bg-white text-[#111827] text-[11px] font-semibold">
              Shop Now
            </span>
          </div>
        </div>
      </section>

      {/* Newly Launched / Special Selections */}
      <section className="mt-6">
        <div className="px-4 flex items-center justify-between mb-3">
          <h2 className="text-[16px] font-extrabold text-[#111827]">Special Selections</h2>
          <button
            onClick={() => openCategory('special-products')}
            className="text-xs font-semibold text-[#00A859] flex items-center gap-0.5"
          >
            See All <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="flex gap-3 overflow-x-auto no-scrollbar px-4 pb-1">
          {newArrivals.map((product) => (
            <FramlyHomeProductCard
              key={product.id}
              product={product}
              showAddRow={false}
            />
          ))}
        </div>
      </section>

      {/* Gourmet Recipes (Tall visual cards matching Framly Recent Watched) */}
      <section className="mt-6">
        <div className="px-4 flex items-center justify-between mb-3">
          <h2 className="text-[16px] font-extrabold text-[#111827]">Gourmet Recipes</h2>
          <span className="text-xs font-semibold text-[#00A859] flex items-center gap-1">
            <UtensilsCrossed className="w-3.5 h-3.5" /> Bio Revival
          </span>
        </div>

        <div className="flex gap-3 overflow-x-auto no-scrollbar px-4">
          {RECIPES.map((recipe) => (
            <div
              key={recipe.id}
              onClick={() => openProduct(recipe.productId)}
              className="relative w-[154px] h-[205px] shrink-0 rounded-2xl overflow-hidden bg-[#F7F8FA] cursor-pointer"
            >
              <img
                src={recipe.image}
                alt={recipe.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-2.5 left-2.5 right-2.5 text-white">
                <p className="text-xs font-bold leading-snug line-clamp-2">{recipe.title}</p>
                <p className="text-[10px] text-white/80 mt-1">Burst Active Kitchen</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Lime Gift Set Banner (Matches Framly Black Friday lime banner) */}
      <section className="px-4 mt-6">
        <div
          onClick={() => openProduct('35')}
          className="relative rounded-2xl overflow-hidden bg-[#B8E356] h-[126px] flex items-center cursor-pointer"
        >
          <img
            src="https://bio-revival.com/image/catalog/products/gift-700x850.jpg"
            alt="Luxury Gift Set"
            className="absolute right-3 top-2 bottom-2 h-[110px] w-[110px] rounded-2xl object-cover shadow-md"
          />
          <div className="relative z-10 p-4 max-w-[62%]">
            <span className="inline-block text-[10px] font-semibold bg-[#84AD28]/35 text-[#111827] px-2.5 py-0.5 rounded-md">
              3 Jars • 4 oz Each
            </span>
            <h3 className="text-[15px] font-bold text-[#111827] leading-tight mt-1.5">
              Luxury Gift Set
            </h3>
            <div className="flex items-center gap-1.5 mt-1">
              <span className="text-xs font-bold text-[#111827] tabular-nums">$65.00</span>
              <span className="w-5 h-5 rounded-full bg-white flex items-center justify-center text-[#111827]">
                <ChevronRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
