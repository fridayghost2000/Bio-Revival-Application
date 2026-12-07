import { createContext, useContext, useState } from 'react';
import { PRODUCTS } from '../data/bioRevivalData';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  // Flow: 'app' | 'auth'
  const [appFlow, setAppFlow] = useState('app');
  const [authMode, setAuthMode] = useState('login'); // 'login' | 'register' | 'forgot' | 'otp' | 'reset' | 'success'

  // Active bottom tab: 'home' | 'categories' | 'wishlist' | 'cart' | 'account'
  const [activeTab, setActiveTab] = useState('home');

  // Sub-screen overlay stack: { name, params }
  const [subScreen, setSubScreen] = useState(null);
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  // User state
  const [user, setUser] = useState({
    name: 'Guest Gourmet',
    email: 'guest@bio-revival.com',
    phone: '+1 (561) 342-1567',
    isLoggedIn: false,
  });

  // Delivery location
  const [deliveryLocation, setDeliveryLocation] = useState('Jupiter, FL 33458');

  // Addresses
  const [addresses, setAddresses] = useState([
    {
      id: 'addr-1',
      label: 'Home',
      recipient: 'Bio Revival Customer',
      street: '801 Maplewood Dr. Suite 8',
      cityStateZip: 'Jupiter, FL 33458',
      phone: '561-342-1567',
      isDefault: true,
    },
  ]);

  // Payment methods (UI prototype only)
  const [paymentMethods, setPaymentMethods] = useState([
    { id: 'pm-1', brand: 'Visa', last4: '4242', expiry: '08/28', isDefault: true },
    { id: 'pm-2', brand: 'Mastercard', last4: '8819', expiry: '11/27', isDefault: false },
  ]);

  // Cart items: { key, productId, packingLabel, priceDelta, quantity }
  const [cart, setCart] = useState([
    {
      key: '27__100 g',
      productId: '27',
      packingLabel: '100 g',
      priceDelta: 0,
      quantity: 3,
    },
  ]);

  // Wishlist product IDs
  const [wishlist, setWishlist] = useState(['27', '32', '35']);

  // Recently viewed product IDs
  const [recentlyViewed, setRecentlyViewed] = useState(['27', '36', '24', '32']);

  // Recent searches
  const [recentSearches, setRecentSearches] = useState([
    'Balsamic Vinegar Pearls',
    'Truffle Olive Oil',
    'Vegan Caviar',
  ]);

  // Orders
  const [orders, setOrders] = useState([
    {
      id: 'BR-2026-1042',
      date: 'Dec 05, 2026',
      status: 'In Transit',
      shippingMethod: 'Priority Overnight Shipping',
      shippingCost: 25.0,
      address: '801 Maplewood Dr. Suite 8, Jupiter, FL 33458',
      items: [
        { productId: '27', name: 'Balsamic vinegar Pearls- Classic', packingLabel: '100 g', quantity: 3, unitPrice: 22.0 },
        { productId: '32', name: 'Seaweed Vegetarian/Vegan Black Caviar', packingLabel: '100 g', quantity: 3, unitPrice: 30.0 },
      ],
      total: 181.0,
    },
  ]);

  // Toast feedback
  const [toast, setToast] = useState(null);
  const showToast = (message) => {
    setToast(message);
    setTimeout(() => setToast((prev) => (prev === message ? null : prev)), 2500);
  };

  const openProduct = (productId) => {
    setRecentlyViewed((prev) => [productId, ...prev.filter((id) => id !== productId)].slice(0, 8));
    setSubScreen({ name: 'product', params: { productId } });
  };

  const openCategory = (categoryId) => {
    setSubScreen({ name: 'category-products', params: { categoryId } });
  };

  const openSearch = (initialQuery = '') => {
    setSubScreen({ name: 'search', params: { initialQuery } });
  };

  const navigateTab = (tab) => {
    setSubScreen(null);
    setActiveTab(tab);
  };

  const toggleWishlist = (productId) => {
    setWishlist((prev) => {
      const exists = prev.includes(productId);
      showToast(exists ? 'Removed from Wishlist' : 'Added to Wishlist');
      return exists ? prev.filter((id) => id !== productId) : [...prev, productId];
    });
  };

  const addToCart = (product, packingOption = null, qty = null) => {
    const selectedPacking =
      packingOption || (product.packingOptions?.length ? product.packingOptions[0] : { label: 'Standard', priceDelta: 0 });
    const minQty = product.minQty || 1;
    const addQty = qty ? Math.max(qty, minQty) : minQty;
    const key = `${product.id}__${selectedPacking.label}`;

    setCart((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + (qty || 1) } : item
        );
      }
      return [
        ...prev,
        {
          key,
          productId: product.id,
          packingLabel: selectedPacking.label,
          priceDelta: selectedPacking.priceDelta || 0,
          quantity: addQty,
        },
      ];
    });
    showToast(`Added ${addQty}× ${product.name} to Cart`);
  };

  const updateCartQty = (key, delta) => {
    setCart((prev) =>
      prev.map((item) => {
        if (item.key !== key) return item;
        const product = PRODUCTS.find((p) => p.id === item.productId);
        const minQty = product?.minQty || 1;
        const nextQty = item.quantity + delta;
        if (nextQty < minQty) {
          showToast(`Minimum order quantity is ${minQty}`);
          return item;
        }
        return { ...item, quantity: nextQty };
      })
    );
  };

  const removeFromCart = (key) => {
    setCart((prev) => prev.filter((item) => item.key !== key));
    showToast('Item removed from Cart');
  };

  const cartSubtotal = cart.reduce((sum, item) => {
    const product = PRODUCTS.find((p) => p.id === item.productId);
    if (!product) return sum;
    return sum + (product.price + (item.priceDelta || 0)) * item.quantity;
  }, 0);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const placeOrder = ({ shippingMethod, shippingCost, address, paymentMethod }) => {
    const items = cart.map((item) => {
      const product = PRODUCTS.find((p) => p.id === item.productId);
      return {
        productId: item.productId,
        name: product?.name || '',
        packingLabel: item.packingLabel,
        quantity: item.quantity,
        unitPrice: (product?.price || 0) + (item.priceDelta || 0),
      };
    });
    const newOrder = {
      id: `BR-2026-${Math.floor(1000 + Math.random() * 9000)}`,
      date: 'Dec 07, 2026',
      status: 'Order Placed',
      shippingMethod,
      shippingCost,
      address,
      paymentMethod,
      items,
      total: cartSubtotal + shippingCost,
    };
    setOrders((prev) => [newOrder, ...prev]);
    setCart([]);
    setSubScreen({ name: 'order-success', params: { order: newOrder } });
  };

  const cancelOrder = (orderId) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status: 'Cancelled' } : o))
    );
    showToast(`Order ${orderId} cancelled`);
  };

  const addRecentSearch = (term) => {
    const cleaned = term.trim();
    if (!cleaned) return;
    setRecentSearches((prev) => [cleaned, ...prev.filter((t) => t.toLowerCase() !== cleaned.toLowerCase())].slice(0, 6));
  };

  return (
    <AppContext.Provider
      value={{
        appFlow,
        setAppFlow,
        authMode,
        setAuthMode,
        activeTab,
        navigateTab,
        subScreen,
        setSubScreen,
        quickViewProduct,
        setQuickViewProduct,
        user,
        setUser,
        deliveryLocation,
        setDeliveryLocation,
        addresses,
        setAddresses,
        paymentMethods,
        setPaymentMethods,
        cart,
        addToCart,
        updateCartQty,
        removeFromCart,
        cartSubtotal,
        cartCount,
        wishlist,
        toggleWishlist,
        recentlyViewed,
        recentSearches,
        addRecentSearch,
        orders,
        placeOrder,
        cancelOrder,
        openProduct,
        openCategory,
        openSearch,
        toast,
        showToast,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export const useApp = () => useContext(AppContext);
