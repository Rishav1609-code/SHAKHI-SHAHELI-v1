import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { INITIAL_SAMPLE_BAG, PRODUCTS } from '../data/catalog';
import type { CartItem, OrderRecord, Product, RouteState } from '../types';
import { computeCartSummary, updateCartItemQuantity, upsertCartItem } from '../utils/storeLogic';
import { THEME_STORAGE_KEY, toggleThemeMode, type ThemeMode } from '../utils/theme';

interface ToastMessage {
  id: string;
  message: string;
}

interface AccountProfile {
  name: string;
  email: string;
  phone: string;
  city: string;
  signedIn: boolean;
}

interface StoreContextValue {
  route: RouteState;
  navigate: (next: RouteState) => void;
  theme: ThemeMode;
  toggleTheme: () => void;
  cart: CartItem[];
  cartSummary: ReturnType<typeof computeCartSummary>;
  addToCart: (product: Product, variantId?: string, quantity?: number, openDrawer?: boolean) => void;
  changeCartQty: (productId: string, variantId: string, delta: number) => void;
  removeFromCart: (productId: string, variantId: string) => void;
  clearCart: () => void;
  wishlist: string[];
  toggleWishlist: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;
  isNavDrawerOpen: boolean;
  setNavDrawerOpen: (open: boolean) => void;
  isSearchOpen: boolean;
  setSearchOpen: (open: boolean) => void;
  isCartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  isConciergeOpen: boolean;
  setConciergeOpen: (open: boolean) => void;
  orders: OrderRecord[];
  placeOrder: (order: Omit<OrderRecord, 'id' | 'date' | 'status'>) => OrderRecord;
  account: AccountProfile;
  updateAccount: (patch: Partial<AccountProfile>) => void;
  toasts: ToastMessage[];
  showToast: (message: string) => void;
}

const CART_KEY = 'sakhi_saheli_v2_cart';
const WISHLIST_KEY = 'sakhi_saheli_v2_wishlist';
const ORDERS_KEY = 'sakhi_saheli_v2_orders';
const ACCOUNT_KEY = 'sakhi_saheli_v2_account';

const DEFAULT_ACCOUNT: AccountProfile = {
  name: 'Meera Singhania',
  email: 'meera.singhania@atelier.in',
  phone: '+91 98201 44120',
  city: 'Mumbai',
  signedIn: true,
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

const StoreContext = createContext<StoreContextValue | null>(null);

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [route, setRoute] = useState<RouteState>({ page: 'home' });
  const [theme, setTheme] = useState<ThemeMode>(() => {
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY);
      return saved === 'dark' ? 'dark' : 'light';
    } catch {
      return 'light';
    }
  });

  const [cart, setCart] = useState<CartItem[]>(() => readStorage<CartItem[]>(CART_KEY, INITIAL_SAMPLE_BAG));
  const [wishlist, setWishlist] = useState<string[]>(() =>
    readStorage<string[]>(WISHLIST_KEY, ['prod-jaipur-jadau-choker', 'prod-kashmiri-pashmina'])
  );
  const [orders, setOrders] = useState<OrderRecord[]>(() => readStorage<OrderRecord[]>(ORDERS_KEY, []));
  const [account, setAccount] = useState<AccountProfile>(() =>
    readStorage<AccountProfile>(ACCOUNT_KEY, DEFAULT_ACCOUNT)
  );

  const [isNavDrawerOpen, setNavDrawerOpen] = useState(false);
  const [isSearchOpen, setSearchOpen] = useState(false);
  const [isCartOpen, setCartOpen] = useState(false);
  const [isConciergeOpen, setConciergeOpen] = useState(false);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') root.classList.add('dark');
    else root.classList.remove('dark');
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // ignore storage failure
    }
  }, [theme]);

  useEffect(() => {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch {
      // ignore
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(WISHLIST_KEY, JSON.stringify(wishlist));
    } catch {
      // ignore
    }
  }, [wishlist]);

  useEffect(() => {
    try {
      localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
    } catch {
      // ignore
    }
  }, [orders]);

  useEffect(() => {
    try {
      localStorage.setItem(ACCOUNT_KEY, JSON.stringify(account));
    } catch {
      // ignore
    }
  }, [account]);

  const showToast = useCallback((message: string) => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setToasts((prev) => [...prev.slice(-2), { id, message }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3200);
  }, []);

  const navigate = useCallback((next: RouteState) => {
    setRoute(next);
    setNavDrawerOpen(false);
    setSearchOpen(false);
    setCartOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => toggleThemeMode(prev));
  }, []);

  const addToCart = useCallback(
    (product: Product, variantId?: string, quantity = 1, openDrawer = true) => {
      const chosen = product.variants.find((v) => v.id === variantId) ?? product.variants[0];
      setCart((prev) =>
        upsertCartItem(prev, {
          productId: product.id,
          variantId: chosen.id,
          variantLabel: chosen.label,
          quantity,
        })
      );
      if (openDrawer) {
        setCartOpen(true);
      } else {
        showToast(`Added "${product.name}" to your bag`);
      }
    },
    [showToast]
  );

  const changeCartQty = useCallback((productId: string, variantId: string, delta: number) => {
    setCart((prev) => updateCartItemQuantity(prev, productId, variantId, delta));
  }, []);

  const removeFromCart = useCallback(
    (productId: string, variantId: string) => {
      setCart((prev) => prev.filter((item) => !(item.productId === productId && item.variantId === variantId)));
      showToast('Removed piece from your shopping bag');
    },
    [showToast]
  );

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const toggleWishlist = useCallback(
    (productId: string) => {
      setWishlist((prev) => {
        const exists = prev.includes(productId);
        showToast(exists ? 'Removed from your saved edit' : 'Saved to your personal wishlist');
        return exists ? prev.filter((id) => id !== productId) : [...prev, productId];
      });
    },
    [showToast]
  );

  const isWishlisted = useCallback((productId: string) => wishlist.includes(productId), [wishlist]);

  const placeOrder = useCallback(
    (order: Omit<OrderRecord, 'id' | 'date' | 'status'>): OrderRecord => {
      const created: OrderRecord = {
        ...order,
        id: `SS-${Math.floor(100000 + Math.random() * 900000)}`,
        date: new Date().toLocaleDateString('en-IN', {
          day: 'numeric',
          month: 'long',
          year: 'numeric',
        }),
        status: 'Confirmed — Preparing Atelier Dispatch',
      };
      setOrders((prev) => [created, ...prev]);
      setCart([]);
      showToast(`Order ${created.id} confirmed`);
      return created;
    },
    [showToast]
  );

  const updateAccount = useCallback((patch: Partial<AccountProfile>) => {
    setAccount((prev) => ({ ...prev, ...patch }));
  }, []);

  const cartSummary = useMemo(() => computeCartSummary(cart, PRODUCTS), [cart]);

  const value = useMemo<StoreContextValue>(
    () => ({
      route,
      navigate,
      theme,
      toggleTheme,
      cart,
      cartSummary,
      addToCart,
      changeCartQty,
      removeFromCart,
      clearCart,
      wishlist,
      toggleWishlist,
      isWishlisted,
      isNavDrawerOpen,
      setNavDrawerOpen,
      isSearchOpen,
      setSearchOpen,
      isCartOpen,
      setCartOpen,
      isConciergeOpen,
      setConciergeOpen,
      orders,
      placeOrder,
      account,
      updateAccount,
      toasts,
      showToast,
    }),
    [
      route,
      navigate,
      theme,
      toggleTheme,
      cart,
      cartSummary,
      addToCart,
      changeCartQty,
      removeFromCart,
      clearCart,
      wishlist,
      toggleWishlist,
      isWishlisted,
      isNavDrawerOpen,
      isSearchOpen,
      isCartOpen,
      isConciergeOpen,
      orders,
      placeOrder,
      account,
      updateAccount,
      toasts,
      showToast,
    ]
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
};

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
