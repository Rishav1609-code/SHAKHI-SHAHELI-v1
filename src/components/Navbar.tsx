import React, { useEffect, useState } from 'react';
import {
  ChevronRight,
  Heart,
  Menu,
  Moon,
  Search,
  ShoppingBag,
  Sun,
  User,
  X,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import type { RouteState } from '../types';
import { SakhiEmblem } from './CraftMotifs';

const DRAWER_PRIMARY_ITEMS: Array<{ label: string; subtitle: string; route: RouteState }> = [
  {
    label: 'Sarees',
    subtitle: 'Banarasi Kadhua, Kanjeevaram & heirloom handlooms',
    route: { page: 'shop', category: 'sarees' },
  },
  {
    label: 'Apparel & Accessories',
    subtitle: 'Kashmiri Pashmina, Tussar tailoring & drapes',
    route: { page: 'shop', category: 'apparel-accessories' },
  },
  {
    label: 'Jewellery',
    subtitle: 'Jaipur Jadau Polki, Kundan & Meenakari',
    route: { page: 'shop', category: 'jewellery' },
  },
  {
    label: 'Home Linen',
    subtitle: 'Jamdani sheers & organic handloom sanctuaries',
    route: { page: 'shop', category: 'home-linen' },
  },
  {
    label: 'Festive Edits',
    subtitle: 'Chanderi couture & bridal trousseau silhouettes',
    route: { page: 'shop', category: 'bridal-festive' },
  },
  {
    label: 'Bespoke',
    subtitle: 'Private loom commissions & custom measurements',
    route: { page: 'bespoke' },
  },
];

const DRAWER_SECONDARY_ITEMS: Array<{ label: string; route: RouteState }> = [
  { label: 'Art & Decor', route: { page: 'shop', category: 'art-decor' } },
  { label: 'Craft Map of India', route: { page: 'craft-map' } },
  { label: 'Artisan & Designer Collaborations', route: { page: 'collaborations' } },
  { label: 'About Us', route: { page: 'about' } },
  { label: 'Customer Care', route: { page: 'care', section: 'customer-care' } },
];

export const Navbar: React.FC = () => {
  const {
    route,
    navigate,
    theme,
    toggleTheme,
    cartSummary,
    wishlist,
    isNavDrawerOpen,
    setNavDrawerOpen,
    setSearchOpen,
    setCartOpen,
  } = useStore();

  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!isNavDrawerOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setNavDrawerOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isNavDrawerOpen, setNavDrawerOpen]);

  const overHero = route.page === 'home' && !scrolled;

  const headerTone = overHero
    ? 'bg-[#1A1816]/42 backdrop-blur-md border-white/15 text-[#FAF8F5]'
    : 'bg-[#FAF8F5]/95 dark:bg-[#141210]/95 backdrop-blur-md border-[#E8E2D9] dark:border-[#2E2924] text-[#1A1816] dark:text-[#FAF8F5]';

  const brandGoldTone = overHero
    ? 'text-[#E6C55A]'
    : 'text-[#C59B27] dark:text-[#D4AF37]';

  const subtleHover = overHero
    ? 'hover:text-[#E6C55A]'
    : 'hover:text-[#9E7B1E] dark:hover:text-[#D4AF37]';

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 h-16 lg:h-20 border-b transition-all duration-500 ease-luxury ${headerTone}`}
      >
        <div className="max-w-[1440px] mx-auto h-full px-4 sm:px-6 lg:px-10 grid grid-cols-[1fr_auto_1fr] items-center gap-2">
          {/* Left Zone */}
          <div className="flex items-center gap-3 sm:gap-5 lg:gap-7 min-w-0">
            <button
              type="button"
              onClick={() => setNavDrawerOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={isNavDrawerOpen}
              className={`p-1.5 -ml-1.5 transition-colors duration-200 cursor-pointer shrink-0 ${subtleHover}`}
            >
              <Menu className="w-5 h-5" strokeWidth={1.5} />
            </button>

            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Open search"
              className={`p-1.5 transition-colors duration-200 cursor-pointer shrink-0 lg:hidden ${subtleHover}`}
            >
              <Search className="w-[18px] h-[18px]" strokeWidth={1.5} />
            </button>

            <nav
              aria-label="Primary categories"
              className="hidden lg:flex items-center gap-7 whitespace-nowrap"
            >
              <button
                type="button"
                onClick={() => navigate({ page: 'shop', category: 'sarees' })}
                className={`font-eyebrow uppercase text-[11px] cursor-pointer transition-colors duration-200 whitespace-nowrap shrink-0 ${subtleHover}`}
              >
                Sarees
              </button>
              <button
                type="button"
                onClick={() => navigate({ page: 'shop', category: 'bridal-festive' })}
                className={`font-eyebrow uppercase text-[11px] cursor-pointer transition-colors duration-200 whitespace-nowrap shrink-0 ${subtleHover}`}
              >
                Festive Edits
              </button>
              <button
                type="button"
                onClick={() => navigate({ page: 'craft-map' })}
                className={`font-eyebrow uppercase text-[11px] cursor-pointer transition-colors duration-200 whitespace-nowrap shrink-0 ${subtleHover}`}
              >
                Craft Map
              </button>
            </nav>
          </div>

          {/* Center Zone: Geometric Lotus Emblem + SAKHI SAHELI in Burnished Antique Gold */}
          <button
            type="button"
            onClick={() => navigate({ page: 'home' })}
            aria-label="Sakhi Saheli home"
            className={`flex items-center justify-center gap-2 sm:gap-2.5 ${brandGoldTone} cursor-pointer whitespace-nowrap shrink-0 group transition-colors duration-300`}
          >
            <SakhiEmblem className="w-6 h-6 sm:w-7 sm:h-7 shrink-0 transition-transform duration-500 ease-luxury group-hover:scale-105" />
            <span className="font-display text-[17px] sm:text-[21px] lg:text-[23px] font-medium tracking-[0.2em] sm:tracking-[0.24em] uppercase leading-none">
              SAKHI SAHELI
            </span>
          </button>

          {/* Right Zone */}
          <div className="flex items-center justify-end gap-2.5 sm:gap-4 lg:gap-5 min-w-0">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search collections"
              className={`hidden lg:inline-flex items-center gap-2 text-[11px] font-eyebrow transition-colors duration-200 cursor-pointer whitespace-nowrap shrink-0 ${subtleHover}`}
            >
              <Search className="w-4 h-4" strokeWidth={1.5} />
              <span className="hidden xl:inline">Search</span>
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className={`hidden sm:inline-flex p-1.5 transition-colors duration-200 cursor-pointer shrink-0 ${subtleHover}`}
            >
              {theme === 'dark' ? (
                <Sun className="w-[18px] h-[18px]" strokeWidth={1.5} />
              ) : (
                <Moon className="w-[18px] h-[18px]" strokeWidth={1.5} />
              )}
            </button>

            <button
              type="button"
              onClick={() => navigate({ page: 'wishlist' })}
              aria-label={`Wishlist (${wishlist.length} saved)`}
              className={`relative hidden lg:inline-flex p-1.5 transition-colors duration-200 cursor-pointer shrink-0 ${subtleHover}`}
            >
              <Heart className="w-[18px] h-[18px]" strokeWidth={1.5} />
              {wishlist.length > 0 && (
                <span className="absolute -top-0.5 -right-0.5 text-[9px] font-medium tabular-nums text-[#C59B27]">
                  {wishlist.length}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => navigate({ page: 'account' })}
              aria-label="Account"
              className={`p-1.5 transition-colors duration-200 cursor-pointer shrink-0 ${subtleHover}`}
            >
              <User className="w-[18px] h-[18px]" strokeWidth={1.5} />
            </button>

            <button
              type="button"
              onClick={() => setCartOpen(true)}
              aria-label={`Open shopping bag (${cartSummary.itemCount} items)`}
              className={`relative inline-flex items-center gap-1.5 p-1.5 -mr-1.5 transition-colors duration-200 cursor-pointer shrink-0 ${subtleHover}`}
            >
              <ShoppingBag className="w-[18px] h-[18px]" strokeWidth={1.5} />
              <span className="text-[11px] font-medium tabular-nums min-w-[14px] text-center">
                {cartSummary.itemCount}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Slide-Out Navigation Drawer */}
      <div
        aria-hidden={!isNavDrawerOpen}
        className={`fixed inset-0 z-50 transition-opacity duration-500 ease-luxury ${
          isNavDrawerOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div
          onClick={() => setNavDrawerOpen(false)}
          className="absolute inset-0 bg-[#1A1816]/50 backdrop-blur-[2px]"
        />

        <aside
          aria-label="Atelier Navigation"
          className={`relative h-full w-[88vw] max-w-[420px] bg-[#FAF8F5] dark:bg-[#141210] text-[#1A1816] dark:text-[#FAF8F5] border-r border-[#E8E2D9] dark:border-[#2E2924] flex flex-col transition-transform duration-500 ease-luxury ${
            isNavDrawerOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
        >
          <div className="h-16 lg:h-20 px-6 sm:px-8 border-b border-[#E8E2D9] dark:border-[#2E2924] flex items-center justify-between">
            <div className="flex items-center gap-2.5 text-[#C59B27] dark:text-[#D4AF37]">
              <SakhiEmblem className="w-6 h-6" />
              <span className="font-display text-lg tracking-[0.22em] uppercase">SAKHI SAHELI</span>
            </div>
            <button
              type="button"
              onClick={() => setNavDrawerOpen(false)}
              aria-label="Close navigation menu"
              className="p-2 -mr-2 text-[#6B645C] dark:text-[#B3AAA0] hover:text-[#1A1816] dark:hover:text-[#FAF8F5] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" strokeWidth={1.5} />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-6 sm:px-8 py-8">
            <p className="font-eyebrow text-[11px] text-[#C59B27] mb-5">COLLECTIONS</p>
            <nav aria-label="Drawer collections" className="divide-y divide-[#E8E2D9] dark:divide-[#2E2924]">
              {DRAWER_PRIMARY_ITEMS.map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => navigate(item.route)}
                  className="w-full py-4 flex items-center justify-between gap-4 text-left group cursor-pointer"
                >
                  <div>
                    <span className="block font-display text-2xl text-[#1A1816] dark:text-[#FAF8F5] group-hover:text-[#9E7B1E] dark:group-hover:text-[#D4AF37] transition-colors">
                      {item.label}
                    </span>
                    <span className="block text-xs text-[#6B645C] dark:text-[#B3AAA0] mt-0.5">
                      {item.subtitle}
                    </span>
                  </div>
                  <ChevronRight
                    className="w-4 h-4 text-[#6B645C] dark:text-[#B3AAA0] group-hover:text-[#C59B27] group-hover:translate-x-1 transition-all shrink-0"
                    strokeWidth={1.5}
                  />
                </button>
              ))}
            </nav>

            <div className="mt-8 pt-6 border-t border-[#E8E2D9] dark:border-[#2E2924]">
              <p className="font-eyebrow text-[11px] text-[#C59B27] mb-4">HOUSE OF SAKHI SAHELI</p>
              <div className="flex flex-col gap-3">
                {DRAWER_SECONDARY_ITEMS.map((item) => (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => navigate(item.route)}
                    className="text-left text-sm text-[#6B645C] dark:text-[#B3AAA0] hover:text-[#1A1816] dark:hover:text-[#FAF8F5] transition-colors cursor-pointer py-1"
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="px-6 sm:px-8 py-5 border-t border-[#E8E2D9] dark:border-[#2E2924] flex items-center justify-between gap-4 bg-[#FFFFFF] dark:bg-[#1C1917]">
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={() => navigate({ page: 'wishlist' })}
                className="inline-flex items-center gap-1.5 text-xs font-eyebrow text-[#1A1816] dark:text-[#FAF8F5] hover:text-[#C59B27] cursor-pointer"
              >
                <Heart className="w-3.5 h-3.5" strokeWidth={1.5} />
                <span>Saved ({wishlist.length})</span>
              </button>
              <button
                type="button"
                onClick={() => navigate({ page: 'account' })}
                className="inline-flex items-center gap-1.5 text-xs font-eyebrow text-[#1A1816] dark:text-[#FAF8F5] hover:text-[#C59B27] cursor-pointer"
              >
                <User className="w-3.5 h-3.5" strokeWidth={1.5} />
                <span>Account</span>
              </button>
            </div>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light appearance' : 'Switch to dark appearance'}
              className="inline-flex items-center gap-1.5 text-[11px] font-eyebrow text-[#6B645C] dark:text-[#B3AAA0] hover:text-[#C59B27] cursor-pointer"
            >
              {theme === 'dark' ? (
                <>
                  <Sun className="w-3.5 h-3.5" strokeWidth={1.5} />
                  <span>Light</span>
                </>
              ) : (
                <>
                  <Moon className="w-3.5 h-3.5" strokeWidth={1.5} />
                  <span>Dark</span>
                </>
              )}
            </button>
          </div>
        </aside>
      </div>
    </>
  );
};
