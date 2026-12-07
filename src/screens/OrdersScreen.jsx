import { useState } from 'react';
import { ArrowLeft, Package, Truck, CheckCircle2, XCircle, ChevronRight } from 'lucide-react';
import { useApp } from '../context/AppContext';

export function OrdersScreen() {
  const { setSubScreen, orders } = useApp();

  return (
    <div className="pb-24 bg-[#F7F8FA] min-h-dvh">
      <header className="px-4 pt-4 pb-3 bg-white border-b border-[#E5E7EB] sticky top-0 z-20 flex items-center gap-3">
        <button
          onClick={() => setSubScreen(null)}
          className="w-9 h-9 rounded-full bg-[#F7F8FA] border border-[#E5E7EB] flex items-center justify-center"
        >
          <ArrowLeft className="w-4 h-4 text-[#111827]" />
        </button>
        <div>
          <h1 className="text-base font-extrabold text-[#111827]">My Orders</h1>
          <p className="text-[11px] text-[#6B7280]">{orders.length} order(s) in history</p>
        </div>
      </header>

      <div className="p-4 space-y-3">
        {orders.map((order) => (
          <button
            key={order.id}
            onClick={() => setSubScreen({ name: 'order-detail', params: { orderId: order.id } })}
            className="w-full text-left bg-white rounded-2xl p-4 border border-[#E5E7EB] shadow-2xs"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-extrabold text-[#111827]">{order.id}</span>
              <span
                className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full ${
                  order.status === 'Cancelled'
                    ? 'bg-[#FEE2E2] text-[#DC2626]'
                    : 'bg-[#E8F7EF] text-[#00A859]'
                }`}
              >
                {order.status}
              </span>
            </div>
            <p className="text-[11px] text-[#6B7280] mt-1">{order.date} • {order.shippingMethod}</p>
            <div className="mt-3 pt-2.5 border-t border-[#F3F4F6] flex items-center justify-between">
              <span className="text-xs text-[#6B7280]">
                {order.items.reduce((s, i) => s + i.quantity, 0)} units •{' '}
                <strong className="text-[#111827]">${order.total.toFixed(2)}</strong>
              </span>
              <span className="text-xs font-semibold text-[#00A859] flex items-center gap-0.5">
                Track & Details <ChevronRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

export function OrderDetailScreen({ orderId }) {
  const { setSubScreen, orders, cancelOrder } = useApp();
  const [confirmCancel, setConfirmCancel] = useState(false);
  const order = orders.find((o) => o.id === orderId) || orders[0];

  if (!order) return null;

  const isCancelled = order.status === 'Cancelled';
  const steps = [
    { label: 'Order Placed', done: true, icon: CheckCircle2 },
    { label: 'Packed in Jupiter, FL', done: !isCancelled, icon: Package },
    { label: 'In Transit', done: order.status === 'In Transit' || order.status === 'Delivered', icon: Truck },
    { label: 'Delivered', done: order.status === 'Delivered', icon: CheckCircle2 },
  ];

  return (
    <div className="pb-24 bg-[#F7F8FA] min-h-dvh">
      <header className="px-4 pt-4 pb-3 bg-white border-b border-[#E5E7EB] sticky top-0 z-20 flex items-center gap-3">
        <button
          onClick={() => setSubScreen({ name: 'orders' })}
          className="w-9 h-9 rounded-full bg-[#F7F8FA] border border-[#E5E7EB] flex items-center justify-center"
        >
          <ArrowLeft className="w-4 h-4 text-[#111827]" />
        </button>
        <div>
          <h1 className="text-base font-extrabold text-[#111827]">Order {order.id}</h1>
          <p className="text-[11px] text-[#6B7280]">{order.date}</p>
        </div>
      </header>

      <div className="p-4 space-y-4">
        {/* Tracking Timeline */}
        <section className="bg-white rounded-2xl p-4 border border-[#E5E7EB]">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-bold text-[#111827]">Order Tracking</h2>
            <span
              className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full ${
                isCancelled ? 'bg-[#FEE2E2] text-[#DC2626]' : 'bg-[#E8F7EF] text-[#00A859]'
              }`}
            >
              {order.status}
            </span>
          </div>

          {isCancelled ? (
            <div className="flex items-center gap-2.5 p-3 rounded-xl bg-[#FEF2F2] text-[#DC2626] text-xs font-semibold">
              <XCircle className="w-4 h-4 shrink-0" />
              This order was cancelled.
            </div>
          ) : (
            <div className="space-y-3">
              {steps.map((s) => {
                const Icon = s.icon;
                return (
                  <div key={s.label} className="flex items-center gap-3">
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                        s.done ? 'bg-[#E8F7EF] text-[#00A859]' : 'bg-[#F7F8FA] text-[#9CA3AF]'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className={`text-xs font-semibold ${s.done ? 'text-[#111827]' : 'text-[#9CA3AF]'}`}>
                      {s.label}
                    </span>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        {/* Items */}
        <section className="bg-white rounded-2xl p-4 border border-[#E5E7EB]">
          <h2 className="text-sm font-bold text-[#111827] mb-3">Items</h2>
          <div className="space-y-2.5">
            {order.items.map((item, idx) => (
              <div key={idx} className="flex justify-between text-xs pb-2 border-b border-[#F3F4F6] last:border-none last:pb-0">
                <div className="pr-2">
                  <p className="font-bold text-[#111827]">{item.name}</p>
                  <p className="text-[11px] text-[#6B7280]">
                    {item.packingLabel} × {item.quantity}
                  </p>
                </div>
                <span className="font-bold text-[#111827]">
                  ${(item.unitPrice * item.quantity).toFixed(2)}
                </span>
              </div>
            ))}
          </div>
          <div className="mt-3 pt-3 border-t border-[#E5E7EB] space-y-1 text-xs">
            <div className="flex justify-between text-[#6B7280]">
              <span>{order.shippingMethod}</span>
              <span>${order.shippingCost.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-sm font-extrabold text-[#111827]">
              <span>Total</span>
              <span className="text-[#00A859]">${order.total.toFixed(2)}</span>
            </div>
          </div>
        </section>

        {/* Delivery Address */}
        <section className="bg-white rounded-2xl p-4 border border-[#E5E7EB]">
          <h2 className="text-sm font-bold text-[#111827] mb-1">Shipping To</h2>
          <p className="text-xs text-[#6B7280]">{order.address}</p>
        </section>

        {!isCancelled && (
          <div>
            {!confirmCancel ? (
              <button
                onClick={() => setConfirmCancel(true)}
                className="w-full h-11 rounded-2xl border border-[#FCA5A5] text-[#DC2626] text-xs font-semibold bg-white"
              >
                Cancel Order
              </button>
            ) : (
              <div className="p-3.5 rounded-2xl bg-white border border-[#FCA5A5] space-y-2.5">
                <p className="text-xs font-semibold text-[#111827]">
                  Are you sure you want to cancel order {order.id}?
                </p>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => setConfirmCancel(false)}
                    className="h-10 rounded-xl border border-[#E5E7EB] text-xs font-semibold"
                  >
                    Keep Order
                  </button>
                  <button
                    onClick={() => {
                      cancelOrder(order.id);
                      setConfirmCancel(false);
                    }}
                    className="h-10 rounded-xl bg-[#DC2626] text-white text-xs font-semibold"
                  >
                    Confirm Cancel
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
