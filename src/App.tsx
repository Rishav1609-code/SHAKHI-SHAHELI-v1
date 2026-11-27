import React from 'react';
import { StoreProvider, useStore } from './context/StoreContext';
import { CartDrawer } from './components/CartDrawer';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { SearchOverlay } from './components/SearchOverlay';
import { ToastContainer } from './components/ToastContainer';
import { CartPage, CheckoutPage, WishlistPage } from './pages/CartCheckoutPages';
import { CraftMapPage } from './pages/CraftsPages';
import { AboutPage, BespokePage, CollaborationsPage } from './pages/EditorialPages';
import { HomePage } from './pages/HomePage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { ShopPage } from './pages/ShopPage';
import { AccountPage, CarePolicyPage } from './pages/SupportAccountPages';

const PageRouter: React.FC = () => {
  const { route } = useStore();

  switch (route.page) {
    case 'home':
      return <HomePage />;
    case 'shop':
      return (
        <ShopPage
          key={`${route.category ?? 'all'}-${route.craft ?? 'all'}-${route.query ?? ''}`}
          initialCategory={route.category ?? 'all'}
          initialCraft={route.craft ?? 'all'}
          initialQuery={route.query ?? ''}
        />
      );
    case 'product':
      return <ProductDetailPage key={route.slug} slug={route.slug} />;
    case 'craft-map':
      return <CraftMapPage key={route.craft ?? 'default'} initialCraft={route.craft} />;
    case 'bespoke':
      return <BespokePage />;
    case 'collaborations':
      return <CollaborationsPage />;
    case 'about':
      return <AboutPage />;
    case 'care':
      return <CarePolicyPage key={route.section ?? 'customer-care'} section={route.section} />;
    case 'wishlist':
      return <WishlistPage />;
    case 'account':
      return <AccountPage />;
    case 'cart':
      return <CartPage />;
    case 'checkout':
      return <CheckoutPage />;
    default:
      return <HomePage />;
  }
};

export default function App() {
  return (
    <StoreProvider>
      <div className="min-h-screen flex flex-col bg-[#FAF8F5] dark:bg-[#141210] text-[#1A1816] dark:text-[#FAF8F5] transition-colors duration-300">
        <Navbar />
        <main className="flex-1">
          <PageRouter />
        </main>
        <Footer />
        <SearchOverlay />
        <CartDrawer />
        <ToastContainer />
      </div>
    </StoreProvider>
  );
}
