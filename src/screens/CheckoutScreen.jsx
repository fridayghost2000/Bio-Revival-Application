import { useState } from 'react';
import { ArrowLeft, MapPin, Truck, CreditCard, CheckCircle2, Info } from 'lucide-react';
import { BRAND_INFO, PRODUCTS } from '../data/bioRevivalData';
import { useApp } from '../context/AppContext';

export function CheckoutScreen() {
  const { setSubScreen, addresses, paymentMethods, cart, cartSubtotal, placeOrder } = useApp();
  const hasPerishable = cart.some((item) => PRODUCTS.find((p) => p.id === item.productId)?.perishable);

  const [selectedAddressId, setSelectedAddressId] = useState(addresses[0]?.id || 'addr-1');
  const [shippingId, setShippingId] = useState(hasPerishable ? 'overnight' : 'ground');
  const [selectedPmId, setSelectedPmId] = useState(paymentMethods[0]?.id || 'pm-1');

  const selectedAddress = addresses.find((a) => a.id === selectedAddressId) || addresses[0];
  const shippingMethod =
    BRAND_INFO.deliveryPolicy.methods.find((m) => m.id === shippingId) ||
    BRAND_INFO.deliveryPolicy.methods[0];
  const selectedPm = paymentMethods.find((p) => p.id === selectedPmId) || paymentMethods[0];
  const total = cartSubtotal + shippingMethod.price;

  return (
    <div className="pb-28 bg-[#F7F8FA] min-h-dvh">
      <header className="px-4 pt-4 pb-3 bg-white border-b border-[#E5E7EB] sticky top-0 z-20 flex items-center gap-3">
        <button
          onClick={() => setSubScreen(null)}
          className="w-9 h-9 rounded-full bg-[#F7F8FA] border border-[#E5E7EB] flex items-center justify-center"
        >
          <ArrowLeft className="w-4 h-4 text-[#111827]" />
        </button>
        <div>
          <h1 className="text-base font-extrabold text-[#111827]">Checkout</h1>
          <p className="text-[11px] text-[#6B7280]">UI Prototype • No live payment charged</p>
        </div>
      </header>

      <div className="p-4 space-y-4">
        {/* Notice */}
        <div className="p-3 rounded-2xl bg-[#E8F7EF] border border-[#00A859]/25 flex gap-2 text-xs text-[#065F46]">
          <Info className="w-4 h-4 shrink-0 mt-0.5 text-[#00A859]" />
          <span>{BRAND_INFO.deliveryPolicy.notice}</span>
        </div>

        {/* Shipping Address */}
        <section className="bg-white rounded-2xl p-4 border border-[#E5E7EB]">
          <div className="flex items-center gap-2 mb-3">
            <MapPin className="w-4 h-4 text-[#00A859]" />
            <h2 className="text-sm font-bold text-[#111827]">Shipping Address</h2>
          </div>
          <div className="space-y-2">
            {addresses.map((addr) => (
              <button
                key={addr.id}
                onClick={() => setSelectedAddressId(addr.id)}
                className={`w-full text-left p-3 rounded-xl border transition-colors ${
                  selectedAddressId === addr.id
                    ? 'border-[#00A859] bg-[#E8F7EF]/40'
                    : 'border-[#E5E7EB] bg-white'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#111827]">{addr.label} • {addr.recipient}</span>
                  {selectedAddressId === addr.id && (
                    <span className="text-[10px] font-bold text-[#00A859]">Selected</span>
                  )}
                </div>
                <p className="text-xs text-[#6B7280] mt-0.5">{addr.street}, {addr.cityStateZip}</p>
                <p className="text-[11px] text-[#6B7280] mt-0.5">Tel: {addr.phone}</p>
              </button>
            ))}
          </div>
        </section>

        {/* Delivery Method */}
        <section className="bg-white rounded-2xl p-4 border border-[#E5E7EB]">
          <div className="flex items-center gap-2 mb-3">
            <Truck className="w-4 h-4 text-[#00A859]" />
            <h2 className="text-sm font-bold text-[#111827]">Delivery Method</h2>
          </div>
          <div className="space-y-2">
            {BRAND_INFO.deliveryPolicy.methods.map((m) => {
              const disabled = hasPerishable && m.id === 'ground';
              return (
                <button
                  key={m.id}
                  disabled={disabled}
                  onClick={() => setShippingId(m.id)}
                  className={`w-full text-left p-3 rounded-xl border transition-colors ${
                    disabled
                      ? 'opacity-50 bg-[#F7F8FA] border-[#E5E7EB] cursor-not-allowed'
                      : shippingId === m.id
                      ? 'border-[#00A859] bg-[#E8F7EF]/40'
                      : 'border-[#E5E7EB] bg-white'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-[#111827]">{m.name}</span>
                    <span className="text-xs font-extrabold text-[#00A859]">${m.price.toFixed(2)}</span>
                  </div>
                  <p className="text-[11px] text-[#6B7280] mt-0.5">{m.eta} • {m.description}</p>
                </button>
              );
            })}
          </div>
        </section>

        {/* Payment Method */}
        <section className="bg-white rounded-2xl p-4 border border-[#E5E7EB]">
          <div className="flex items-center gap-2 mb-3">
            <CreditCard className="w-4 h-4 text-[#00A859]" />
            <h2 className="text-sm font-bold text-[#111827]">Payment Method</h2>
          </div>
          <div className="space-y-2">
            {paymentMethods.map((pm) => (
              <button
                key={pm.id}
                onClick={() => setSelectedPmId(pm.id)}
                className={`w-full flex items-center justify-between p-3 rounded-xl border ${
                  selectedPmId === pm.id ? 'border-[#00A859] bg-[#E8F7EF]/40' : 'border-[#E5E7EB]'
                }`}
              >
                <span className="text-xs font-bold text-[#111827]">
                  {pm.brand} •••• {pm.last4}
                </span>
                <span className="text-[11px] text-[#6B7280]">Exp {pm.expiry}</span>
              </button>
            ))}
          </div>
        </section>

        {/* Order Summary */}
        <section className="bg-white rounded-2xl p-4 border border-[#E5E7EB] space-y-2">
          <h2 className="text-sm font-bold text-[#111827] mb-2">Order Summary</h2>
          <div className="flex justify-between text-xs text-[#6B7280]">
            <span>Items Subtotal ({cart.reduce((s, i) => s + i.quantity, 0)} units)</span>
            <span className="font-semibold text-[#111827]">${cartSubtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-xs text-[#6B7280]">
            <span>{shippingMethod.name}</span>
            <span className="font-semibold text-[#111827]">${shippingMethod.price.toFixed(2)}</span>
          </div>
          <div className="pt-2 border-t border-[#E5E7EB] flex justify-between text-base font-extrabold text-[#111827]">
            <span>Total</span>
            <span className="text-[#00A859]">${total.toFixed(2)}</span>
          </div>
        </section>
      </div>

      <div className="sticky bottom-0 left-0 right-0 w-full bg-white border-t border-[#E5E7EB] p-4 pb-[max(1rem,env(safe-area-inset-bottom))] z-30">
        <button
          onClick={() =>
            placeOrder({
              shippingMethod: shippingMethod.name,
              shippingCost: shippingMethod.price,
              address: `${selectedAddress.street}, ${selectedAddress.cityStateZip}`,
              paymentMethod: `${selectedPm.brand} •••• ${selectedPm.last4}`,
            })
          }
          className="w-full h-12 rounded-2xl bg-[#00A859] text-white font-semibold text-sm hover:bg-[#008F4B]"
        >
          Confirm Order (Prototype) • ${total.toFixed(2)}
        </button>
      </div>
    </div>
  );
}

export function OrderSuccessScreen({ order }) {
  const { setSubScreen, navigateTab } = useApp();

  return (
    <div className="min-h-full bg-white flex flex-col items-center justify-between px-6 py-12 text-center">
      <div />
      <div className="flex flex-col items-center">
        <div className="w-20 h-20 rounded-full bg-[#E8F7EF] flex items-center justify-center mb-5">
          <CheckCircle2 className="w-11 h-11 text-[#00A859]" />
        </div>
        <span className="text-xs font-bold text-[#00A859] bg-[#E8F7EF] px-3 py-1 rounded-full mb-3">
          Order #{order?.id}
        </span>
        <h1 className="text-2xl font-extrabold text-[#111827]">Order Confirmed!</h1>
        <p className="text-xs text-[#6B7280] mt-2 max-w-[290px] leading-relaxed">
          Your prototype Bio Revival order has been recorded. For live wholesale orders, contact{' '}
          <strong className="text-[#111827]">burstactive@gmail.com</strong>.
        </p>
      </div>

      <div className="w-full space-y-2.5">
        <button
          onClick={() => setSubScreen({ name: 'orders' })}
          className="w-full h-12 rounded-2xl bg-[#00A859] text-white font-semibold text-sm"
        >
          Track My Order
        </button>
        <button
          onClick={() => navigateTab('home')}
          className="w-full h-11 rounded-2xl border border-[#E5E7EB] text-[#111827] font-semibold text-xs"
        >
          Back to Home
        </button>
      </div>
    </div>
  );
}
