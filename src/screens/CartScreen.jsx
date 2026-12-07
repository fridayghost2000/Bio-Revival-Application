import { ShoppingBag, Trash2, Minus, Plus, ArrowRight, Info } from 'lucide-react';
import { PRODUCTS } from '../data/bioRevivalData';
import { useApp } from '../context/AppContext';

export default function CartScreen() {
  const { cart, updateCartQty, removeFromCart, cartSubtotal, openProduct, navigateTab, setSubScreen } = useApp();

  const hasPerishable = cart.some((item) => {
    const p = PRODUCTS.find((prod) => prod.id === item.productId);
    return p?.perishable;
  });
  const estimatedShipping = cart.length === 0 ? 0 : hasPerishable ? 25.0 : 10.0;
  const total = cartSubtotal + estimatedShipping;

  return (
    <div className="pb-28 bg-white min-h-dvh flex flex-col">
      <header className="px-4 pt-4 pb-3 border-b border-[#F3F4F6] sticky top-0 bg-white z-20">
        <h1 className="text-lg font-extrabold text-[#111827]">Shopping Cart</h1>
        <p className="text-xs text-[#6B7280]">{cart.length} line {cart.length === 1 ? 'item' : 'items'}</p>
      </header>

      {cart.length === 0 ? (
        <div className="flex-1 flex flex-col items-center justify-center px-6 py-16 text-center">
          <div className="w-16 h-16 rounded-full bg-[#E8F7EF] flex items-center justify-center mb-4">
            <ShoppingBag className="w-8 h-8 text-[#00A859]" />
          </div>
          <h2 className="text-base font-bold text-[#111827]">Your Cart is Empty</h2>
          <p className="text-xs text-[#6B7280] mt-1.5 max-w-[260px]">
            Add Bio Revival balsamic, olive oil, juice pearls, or vegan caviar to get started.
          </p>
          <button
            onClick={() => navigateTab('home')}
            className="mt-5 px-6 h-11 rounded-2xl bg-[#00A859] text-white text-xs font-semibold"
          >
            Continue Shopping
          </button>
        </div>
      ) : (
        <div className="p-4 space-y-3 flex-1">
          {cart.map((item) => {
            const product = PRODUCTS.find((p) => p.id === item.productId);
            if (!product) return null;
            const unitPrice = product.price + (item.priceDelta || 0);
            const lineTotal = unitPrice * item.quantity;

            return (
              <div
                key={item.key}
                className="flex gap-3 p-3 rounded-2xl bg-white border border-[#E5E7EB] shadow-2xs"
              >
                <img
                  src={product.images[0]}
                  alt={product.name}
                  onClick={() => openProduct(product.id)}
                  className="w-20 h-22 rounded-xl object-cover bg-[#F7F8FA] shrink-0 cursor-pointer"
                />
                <div className="flex-1 min-w-0 flex flex-col justify-between">
                  <div className="flex items-start justify-between gap-2">
                    <div onClick={() => openProduct(product.id)} className="cursor-pointer min-w-0">
                      <h3 className="text-xs font-bold text-[#111827] line-clamp-2 leading-snug">
                        {product.name}
                      </h3>
                      <p className="text-[11px] text-[#6B7280] mt-0.5">
                        Packing: <span className="font-medium text-[#111827]">{item.packingLabel}</span>
                      </p>
                    </div>
                    <button
                      onClick={() => removeFromCart(item.key)}
                      aria-label="Remove item"
                      className="text-[#9CA3AF] hover:text-[#EF4444] p-1"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="flex items-center justify-between mt-2.5">
                    <div>
                      <span className="text-sm font-extrabold text-[#111827]">${lineTotal.toFixed(2)}</span>
                      <span className="text-[10px] text-[#6B7280] ml-1">(${unitPrice.toFixed(2)} ea)</span>
                    </div>

                    <div className="flex items-center gap-1.5 bg-[#F7F8FA] border border-[#E5E7EB] rounded-xl p-0.5">
                      <button
                        onClick={() => updateCartQty(item.key, -1)}
                        className="w-7 h-7 rounded-lg bg-white flex items-center justify-center text-[#111827] shadow-2xs"
                        aria-label="Decrease"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="w-6 text-center text-xs font-bold text-[#111827]">{item.quantity}</span>
                      <button
                        onClick={() => updateCartQty(item.key, 1)}
                        className="w-7 h-7 rounded-lg bg-[#00A859] text-white flex items-center justify-center"
                        aria-label="Increase"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}

          {hasPerishable && (
            <div className="p-3 rounded-2xl bg-[#FFF8E1] border border-[#FDE68A] flex gap-2 text-xs text-[#92400E]">
              <Info className="w-4 h-4 shrink-0 mt-0.5" />
              <span>
                Your cart includes perishable items (Seaweed Caviar). Per Bio Revival policy, Priority Overnight Shipping ($25.00) applies.
              </span>
            </div>
          )}

          {/* Summary Card */}
          <div className="mt-4 p-4 rounded-2xl bg-[#F7F8FA] border border-[#E5E7EB] space-y-2">
            <div className="flex justify-between text-xs text-[#6B7280]">
              <span>Subtotal</span>
              <span className="font-semibold text-[#111827]">${cartSubtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-xs text-[#6B7280]">
              <span>{hasPerishable ? 'Priority Overnight Shipping' : 'Ground Delivery'}</span>
              <span className="font-semibold text-[#111827]">${estimatedShipping.toFixed(2)}</span>
            </div>
            <div className="pt-2 border-t border-[#E5E7EB] flex justify-between text-sm font-extrabold text-[#111827]">
              <span>Total</span>
              <span className="text-[#00A859]">${total.toFixed(2)}</span>
            </div>
          </div>

          <div className="pt-2 space-y-2.5">
            <button
              onClick={() => setSubScreen({ name: 'checkout' })}
              className="w-full h-12 rounded-2xl bg-[#00A859] text-white font-semibold text-sm flex items-center justify-center gap-2 hover:bg-[#008F4B]"
            >
              Proceed to Checkout <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => navigateTab('home')}
              className="w-full h-11 rounded-2xl border border-[#E5E7EB] text-xs font-semibold text-[#111827]"
            >
              Continue Shopping
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
