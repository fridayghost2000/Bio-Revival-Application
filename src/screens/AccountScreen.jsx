import { useState } from 'react';
import {
  ArrowLeft,
  Bell,
  Pencil,
  TicketPercent,
  Package,
  Heart,
  User,
  RotateCcw,
  MapPin,
  CreditCard,
  Phone,
  MessageSquare,
  ShieldCheck,
  HelpCircle,
  FileText,
  Power,
  ChevronRight,
  Mail,
  Plus,
} from 'lucide-react';
import { BRAND_INFO, FAQS } from '../data/bioRevivalData';
import { useApp } from '../context/AppContext';

export function AccountScreen() {
  const { user, navigateTab, setSubScreen, setAppFlow, setAuthMode, showToast } = useApp();

  const openSub = (page) => setSubScreen({ name: 'account-sub', params: { page } });

  const menuItems = [
    { icon: User, label: 'My Profile', action: () => openSub('edit-profile') },
    { icon: RotateCcw, label: 'Returns & Refunds', action: () => openSub('returns') },
    { icon: MapPin, label: 'Manage Address', action: () => openSub('addresses') },
    { icon: CreditCard, label: 'Payment Methods', action: () => openSub('payments') },
    { icon: Phone, label: 'Contact Us', action: () => openSub('contact') },
    { icon: MessageSquare, label: 'Help Center', action: () => openSub('faqs') },
    { icon: ShieldCheck, label: 'Privacy Policy', action: () => openSub('privacy') },
    { icon: FileText, label: 'Terms & Conditions', action: () => openSub('terms') },
    { icon: HelpCircle, label: 'FAQ', action: () => openSub('faqs') },
  ];

  return (
    <div className="pb-8 min-h-full bg-gradient-to-br from-[#ECFDF3] via-[#F9FAFB] to-[#FEF7E6]">
      {/* Top Header */}
      <header className="px-4 pt-4 pb-3 flex items-center justify-between">
        <button
          onClick={() => navigateTab('home')}
          className="w-8 h-8 rounded-full flex items-center justify-center text-[#111827] hover:bg-white/70"
          aria-label="Back to Home"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <h1 className="text-[17px] font-bold text-[#111827]">My Account</h1>
        <button
          onClick={() => openSub('notifications')}
          className="w-8 h-8 rounded-full flex items-center justify-center text-[#111827] hover:bg-white/70"
          aria-label="Notifications"
        >
          <Bell className="w-5 h-5" />
        </button>
      </header>

      <div className="px-4">
        {/* Profile Card */}
        <div className="bg-white rounded-2xl p-3.5 shadow-[0_2px_12px_rgba(17,24,39,0.04)] flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-12 h-12 rounded-full bg-[#E8F7EF] border border-[#00A859]/20 flex items-center justify-center text-[#00A859] font-extrabold text-lg shrink-0">
              {user.name.charAt(0)}
            </div>
            <div className="min-w-0">
              <h2 className="text-[15px] font-bold text-[#111827] truncate">
                Hello, {user.name}
              </h2>
              <span className="inline-block mt-1 px-2.5 py-0.5 rounded-md bg-[#FACC15] text-[#111827] text-[10px] font-extrabold uppercase tracking-wide">
                {user.isLoggedIn ? 'PRO' : 'GUEST'}
              </span>
            </div>
          </div>

          <button
            onClick={() => openSub('edit-profile')}
            aria-label="Edit Profile"
            className="w-9 h-9 rounded-full flex items-center justify-center text-[#111827] hover:bg-[#F7F8FA] shrink-0"
          >
            <Pencil className="w-4 h-4" />
          </button>
        </div>

        {/* 3 Quick Action Tiles */}
        <div className="grid grid-cols-3 gap-2.5 mt-3.5">
          <button
            onClick={() => openSub('vouchers')}
            className="bg-white rounded-2xl py-3.5 px-2 flex flex-col items-center justify-center shadow-[0_2px_10px_rgba(17,24,39,0.03)] hover:border-[#00A859] border border-transparent transition-colors"
          >
            <TicketPercent className="w-5 h-5 text-[#111827]" strokeWidth={1.8} />
            <span className="text-[12px] font-semibold text-[#111827] mt-1.5">My Voucher</span>
          </button>

          <button
            onClick={() => setSubScreen({ name: 'orders' })}
            className="bg-white rounded-2xl py-3.5 px-2 flex flex-col items-center justify-center shadow-[0_2px_10px_rgba(17,24,39,0.03)] hover:border-[#00A859] border border-transparent transition-colors"
          >
            <Package className="w-5 h-5 text-[#111827]" strokeWidth={1.8} />
            <span className="text-[12px] font-semibold text-[#111827] mt-1.5">My Order</span>
          </button>

          <button
            onClick={() => navigateTab('wishlist')}
            className="bg-white rounded-2xl py-3.5 px-2 flex flex-col items-center justify-center shadow-[0_2px_10px_rgba(17,24,39,0.03)] hover:border-[#00A859] border border-transparent transition-colors"
          >
            <Heart className="w-5 h-5 text-[#111827]" strokeWidth={1.8} />
            <span className="text-[12px] font-semibold text-[#111827] mt-1.5">My Favorite</span>
          </button>
        </div>

        {/* Separated White Rounded Menu Rows */}
        <div className="space-y-2.5 mt-4">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.label}
                onClick={item.action}
                className="w-full bg-white rounded-2xl px-4 py-3.5 flex items-center justify-between shadow-[0_1px_6px_rgba(17,24,39,0.03)] border border-[#F3F4F6] hover:border-[#00A859] transition-colors"
              >
                <div className="flex items-center gap-3">
                  <Icon className="w-5 h-5 text-[#111827]" strokeWidth={1.7} />
                  <span className="text-[14px] font-medium text-[#111827]">{item.label}</span>
                </div>
                <ChevronRight className="w-4 h-4 text-[#6B7280]" />
              </button>
            );
          })}

          <button
            onClick={() => {
              showToast('Signed out');
              setAuthMode('login');
              setAppFlow('auth');
            }}
            className="w-full bg-white rounded-2xl px-4 py-3.5 flex items-center justify-between shadow-[0_1px_6px_rgba(17,24,39,0.03)] border border-[#F3F4F6] hover:border-[#EF4444] transition-colors"
          >
            <div className="flex items-center gap-3">
              <Power className="w-5 h-5 text-[#111827]" strokeWidth={1.7} />
              <span className="text-[14px] font-medium text-[#111827]">Logout</span>
            </div>
            <ChevronRight className="w-4 h-4 text-[#6B7280]" />
          </button>
        </div>
      </div>
    </div>
  );
}

export function AccountSubScreen({ page }) {
  const { setSubScreen, user, setUser, addresses, setAddresses, setDeliveryLocation, paymentMethods, showToast } = useApp();
  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);
  const [phone, setPhone] = useState(user.phone);
  const [newStreet, setNewStreet] = useState('');
  const [newCityZip, setNewCityZip] = useState('');

  const titles = {
    'edit-profile': 'My Profile',
    vouchers: 'My Voucher',
    returns: 'Returns & Refunds',
    addresses: 'Manage Address',
    payments: 'Payment Methods',
    notifications: 'Notifications',
    faqs: 'Help Center & FAQs',
    contact: 'Contact Bio Revival',
    privacy: 'Privacy Policy',
    terms: 'Terms & Conditions',
  };

  return (
    <div className="pb-8 bg-[#F7F8FA] min-h-full">
      <header className="px-4 pt-4 pb-3 bg-white border-b border-[#E5E7EB] sticky top-0 z-20 flex items-center gap-3">
        <button
          onClick={() => setSubScreen(null)}
          className="w-8 h-8 rounded-full flex items-center justify-center text-[#111827] hover:bg-[#F7F8FA]"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <h1 className="text-base font-bold text-[#111827]">{titles[page] || 'Account'}</h1>
      </header>

      <div className="p-4 space-y-3">
        {page === 'edit-profile' && (
          <div className="bg-white rounded-2xl p-4 border border-[#E5E7EB] space-y-3.5">
            <div>
              <label className="text-xs font-semibold text-[#111827] block mb-1">Full Name</label>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full h-11 px-3 rounded-xl bg-[#F7F8FA] border border-[#E5E7EB] text-sm outline-none"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-[#111827] block mb-1">Email</label>
              <input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full h-11 px-3 rounded-xl bg-[#F7F8FA] border border-[#E5E7EB] text-sm outline-none"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-[#111827] block mb-1">Phone</label>
              <input
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full h-11 px-3 rounded-xl bg-[#F7F8FA] border border-[#E5E7EB] text-sm outline-none"
              />
            </div>
            <button
              onClick={() => {
                setUser({ ...user, name, email, phone });
                showToast('Profile updated');
                setSubScreen(null);
              }}
              className="w-full h-11 rounded-xl bg-[#00A859] text-white text-xs font-semibold"
            >
              Save Changes
            </button>
          </div>
        )}

        {page === 'vouchers' && (
          <div className="bg-white rounded-2xl p-5 border border-[#E5E7EB] text-center">
            <TicketPercent className="w-9 h-9 text-[#00A859] mx-auto mb-2" />
            <h2 className="text-sm font-bold text-[#111827]">No Active Vouchers</h2>
            <p className="text-xs text-[#6B7280] mt-1">
              For wholesale volume pricing on Burst Active products, contact {BRAND_INFO.wholesaleEmail}.
            </p>
          </div>
        )}

        {page === 'returns' && (
          <div className="bg-white rounded-2xl p-4 border border-[#E5E7EB] space-y-2 text-xs text-[#6B7280] leading-relaxed">
            <h2 className="text-sm font-bold text-[#111827]">Shipping &amp; Return Policy</h2>
            <p>{BRAND_INFO.deliveryPolicy.notice}</p>
            <p>
              Ground shipping is not guaranteed for a specific date; therefore there are no refunds for early or late arrivals. Perishable items ship via Priority Overnight Shipping (1 day, $25 flat rate).
            </p>
          </div>
        )}

        {page === 'addresses' && (
          <div className="space-y-3">
            {addresses.map((a) => (
              <div
                key={a.id}
                onClick={() => {
                  setDeliveryLocation(a.cityStateZip);
                  showToast(`Delivery location set to ${a.cityStateZip}`);
                }}
                className="bg-white rounded-2xl p-4 border border-[#E5E7EB] cursor-pointer"
              >
                <p className="text-xs font-bold text-[#111827]">{a.label} • {a.recipient}</p>
                <p className="text-xs text-[#6B7280] mt-1">{a.street}, {a.cityStateZip}</p>
                <p className="text-[11px] text-[#00A859] font-semibold mt-1.5">Tap to use as delivery location</p>
              </div>
            ))}

            <div className="bg-white rounded-2xl p-4 border border-[#E5E7EB] space-y-2.5">
              <p className="text-xs font-bold text-[#111827]">Add New Address</p>
              <input
                value={newStreet}
                onChange={(e) => setNewStreet(e.target.value)}
                placeholder="Street address"
                className="w-full h-10 px-3 rounded-xl bg-[#F7F8FA] border border-[#E5E7EB] text-xs outline-none"
              />
              <input
                value={newCityZip}
                onChange={(e) => setNewCityZip(e.target.value)}
                placeholder="City, State ZIP"
                className="w-full h-10 px-3 rounded-xl bg-[#F7F8FA] border border-[#E5E7EB] text-xs outline-none"
              />
              <button
                onClick={() => {
                  if (!newStreet || !newCityZip) return;
                  setAddresses([
                    ...addresses,
                    {
                      id: `addr-${Date.now()}`,
                      label: 'Saved',
                      recipient: user.name,
                      street: newStreet,
                      cityStateZip: newCityZip,
                      phone: user.phone,
                    },
                  ]);
                  setDeliveryLocation(newCityZip);
                  setNewStreet('');
                  setNewCityZip('');
                  showToast('Address added');
                }}
                className="w-full h-10 rounded-xl bg-[#00A859] text-white text-xs font-semibold flex items-center justify-center gap-1"
              >
                <Plus className="w-3.5 h-3.5" /> Save Address
              </button>
            </div>
          </div>
        )}

        {page === 'payments' && (
          <div className="space-y-3">
            {paymentMethods.map((pm) => (
              <div key={pm.id} className="bg-white rounded-2xl p-4 border border-[#E5E7EB] flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold text-[#111827]">{pm.brand} •••• {pm.last4}</p>
                  <p className="text-[11px] text-[#6B7280]">Expires {pm.expiry}</p>
                </div>
                {pm.isDefault && (
                  <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-[#E8F7EF] text-[#00A859]">
                    Default
                  </span>
                )}
              </div>
            ))}
          </div>
        )}

        {page === 'notifications' && (
          <div className="space-y-2.5">
            <div className="bg-white rounded-2xl p-4 border border-[#E5E7EB]">
              <p className="text-xs font-bold text-[#111827]">Order BR-2026-1042 In Transit</p>
              <p className="text-xs text-[#6B7280] mt-1">Priority Overnight shipment departed Jupiter, FL.</p>
            </div>
            <div className="bg-white rounded-2xl p-4 border border-[#E5E7EB]">
              <p className="text-xs font-bold text-[#111827]">Wholesale Inquiries Open</p>
              <p className="text-xs text-[#6B7280] mt-1">Contact burstactive@gmail.com for bulk gourmet pearl orders.</p>
            </div>
          </div>
        )}

        {page === 'faqs' && (
          <div className="space-y-2.5">
            {FAQS.map((f) => (
              <div key={f.q} className="bg-white rounded-2xl p-4 border border-[#E5E7EB]">
                <h3 className="text-xs font-bold text-[#111827]">{f.q}</h3>
                <p className="text-xs text-[#6B7280] mt-1.5 leading-relaxed">{f.a}</p>
              </div>
            ))}
          </div>
        )}

        {page === 'contact' && (
          <div className="bg-white rounded-2xl p-4 border border-[#E5E7EB] space-y-3">
            <img src={BRAND_INFO.logo} alt="Bio Revival" className="h-9 object-contain" />
            <p className="text-xs text-[#6B7280] leading-relaxed">{BRAND_INFO.about}</p>
            <div className="pt-2 border-t border-[#F3F4F6] space-y-2 text-xs">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#00A859] shrink-0 mt-0.5" />
                <span className="text-[#111827] font-medium">{BRAND_INFO.address}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#00A859] shrink-0" />
                <span className="text-[#111827] font-medium">Tel: {BRAND_INFO.telephone} • Cell: {BRAND_INFO.cell}</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#00A859] shrink-0" />
                <span className="text-[#111827] font-medium">Wholesale: {BRAND_INFO.wholesaleEmail}</span>
              </div>
            </div>
          </div>
        )}

        {page === 'privacy' && (
          <div className="bg-white rounded-2xl p-4 border border-[#E5E7EB]">
            <p className="text-xs text-[#6B7280] leading-relaxed">{BRAND_INFO.privacySummary}</p>
          </div>
        )}

        {page === 'terms' && (
          <div className="bg-white rounded-2xl p-4 border border-[#E5E7EB]">
            <p className="text-xs text-[#6B7280] leading-relaxed">{BRAND_INFO.termsSummary}</p>
          </div>
        )}
      </div>
    </div>
  );
}
