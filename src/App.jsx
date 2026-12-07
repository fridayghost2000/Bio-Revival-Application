import { AppProvider, useApp } from './context/AppContext';
import BottomNav from './components/BottomNav';
import QuickViewModal from './components/QuickViewModal';
import AuthScreen from './screens/AuthScreen';
import HomeScreen from './screens/HomeScreen';
import { CategoriesScreen, CategoryProductsScreen } from './screens/CategoriesScreen';
import ProductDetailScreen from './screens/ProductDetailScreen';
import SearchScreen from './screens/SearchScreen';
import WishlistScreen from './screens/WishlistScreen';
import CartScreen from './screens/CartScreen';
import { CheckoutScreen, OrderSuccessScreen } from './screens/CheckoutScreen';
import { OrdersScreen, OrderDetailScreen } from './screens/OrdersScreen';
import { AccountScreen, AccountSubScreen } from './screens/AccountScreen';

function MobileAppShell() {
  const { appFlow, activeTab, subScreen, toast } = useApp();

  const renderContent = () => {
    if (appFlow === 'auth') return <AuthScreen />;

    if (subScreen) {
      switch (subScreen.name) {
        case 'product':
          return <ProductDetailScreen key={subScreen.params?.productId} productId={subScreen.params?.productId} />;
        case 'category-products':
          return <CategoryProductsScreen categoryId={subScreen.params?.categoryId} />;
        case 'search':
          return <SearchScreen initialQuery={subScreen.params?.initialQuery} />;
        case 'checkout':
          return <CheckoutScreen />;
        case 'order-success':
          return <OrderSuccessScreen order={subScreen.params?.order} />;
        case 'orders':
          return <OrdersScreen />;
        case 'order-detail':
          return <OrderDetailScreen orderId={subScreen.params?.orderId} />;
        case 'account-sub':
          return <AccountSubScreen page={subScreen.params?.page} />;
        default:
          return <HomeScreen />;
      }
    }

    switch (activeTab) {
      case 'home':
        return <HomeScreen />;
      case 'categories':
        return <CategoriesScreen />;
      case 'wishlist':
        return <WishlistScreen />;
      case 'cart':
        return <CartScreen />;
      case 'account':
        return <AccountScreen />;
      default:
        return <HomeScreen />;
    }
  };

  const showBottomNav =
    appFlow === 'app' &&
    (!subScreen || ['category-products', 'search', 'orders', 'order-detail', 'account-sub'].includes(subScreen.name));

  return (
    <div className="min-h-[100dvh] w-full bg-[#EEF2F6] flex flex-col items-center justify-center min-[1440px]:py-6 min-[1440px]:px-4">
      <div className="relative w-full h-[100dvh] min-[1440px]:w-[402px] min-[1440px]:h-[836px] min-[1440px]:max-h-[92vh] min-[1440px]:rounded-[48px] bg-white min-[1440px]:border-[10px] min-[1440px]:border-[#18181B] min-[1440px]:ring-1 min-[1440px]:ring-black/20 min-[1440px]:shadow-[0_30px_90px_-15px_rgba(17,24,39,0.28)] overflow-hidden flex flex-col">
        <div className="flex-1 overflow-y-auto overflow-x-hidden no-scrollbar relative">
          {renderContent()}
        </div>

        {showBottomNav && <BottomNav />}
        <QuickViewModal />

        {toast && (
          <div className="absolute bottom-20 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-full bg-[#111827] text-white text-xs font-semibold shadow-lg whitespace-nowrap">
            {toast}
          </div>
        )}
      </div>
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <MobileAppShell />
    </AppProvider>
  );
}
