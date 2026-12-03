"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
} from "react";
import { Product, PRODUCTS } from "@/data/products";

export interface CartItem {
  productId: string;
  slug: string;
  name: string;
  subtitle: string;
  image: string;
  variantId: string;
  variantLabel: string;
  price: number;
  quantity: number;
}

interface PersistedState {
  cart: CartItem[];
  wishlist: string[];
  recentlyViewed: string[];
}

interface StoreContextValue {
  cart: CartItem[];
  wishlist: string[];
  recentlyViewed: string[];
  isHydrated: boolean;
  cartCount: number;
  cartSubtotal: number;
  quickViewProduct: Product | null;
  isCartDrawerOpen: boolean;
  isSearchOpen: boolean;
  toastMessage: string | null;
  addToCart: (product: Product, variantId?: string, quantity?: number) => void;
  removeFromCart: (productId: string, variantId: string) => void;
  updateQuantity: (productId: string, variantId: string, quantity: number) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string, productName?: string) => void;
  isWishlisted: (productId: string) => boolean;
  recordView: (productId: string) => void;
  openQuickView: (product: Product) => void;
  closeQuickView: () => void;
  openCartDrawer: () => void;
  closeCartDrawer: () => void;
  openSearch: () => void;
  closeSearch: () => void;
  dismissToast: () => void;
}

const StoreContext = createContext<StoreContextValue | undefined>(undefined);

const CART_KEY = "lowkey_cart_v1";
const WISHLIST_KEY = "lowkey_wishlist_v1";
const RECENT_KEY = "lowkey_recent_v1";

const SERVER_SNAPSHOT: PersistedState = {
  cart: [],
  wishlist: [],
  recentlyViewed: [],
};

let clientCache: PersistedState | null = null;
const listeners = new Set<() => void>();

function readStorageArray<T>(key: string): T[] {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function getClientSnapshot(): PersistedState {
  if (typeof window === "undefined") return SERVER_SNAPSHOT;
  if (!clientCache) {
    clientCache = {
      cart: readStorageArray<CartItem>(CART_KEY),
      wishlist: readStorageArray<string>(WISHLIST_KEY),
      recentlyViewed: readStorageArray<string>(RECENT_KEY),
    };
  }
  return clientCache;
}

function getServerSnapshot(): PersistedState {
  return SERVER_SNAPSHOT;
}

function subscribePersisted(callback: () => void): () => void {
  listeners.add(callback);
  return () => listeners.delete(callback);
}

function updatePersistedState(
  updater: (prev: PersistedState) => PersistedState
) {
  const next = updater(getClientSnapshot());
  clientCache = next;
  try {
    window.localStorage.setItem(CART_KEY, JSON.stringify(next.cart));
    window.localStorage.setItem(WISHLIST_KEY, JSON.stringify(next.wishlist));
    window.localStorage.setItem(RECENT_KEY, JSON.stringify(next.recentlyViewed));
  } catch {
    // Ignore storage quota errors
  }
  listeners.forEach((listener) => listener());
}

const emptySubscribe = () => () => {};

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const persisted = useSyncExternalStore(
    subscribePersisted,
    getClientSnapshot,
    getServerSnapshot
  );
  const isHydrated = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [isCartDrawerOpen, setIsCartDrawerOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = setTimeout(() => setToastMessage(null), 3200);
    return () => clearTimeout(timer);
  }, [toastMessage]);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
  }, []);

  const addToCart = useCallback(
    (product: Product, variantId?: string, quantity = 1) => {
      const variant =
        product.variants.find((v) => v.id === variantId) ?? product.variants[0];
      if (!variant) return;

      updatePersistedState((prev) => {
        const existingIndex = prev.cart.findIndex(
          (item) =>
            item.productId === product.id && item.variantId === variant.id
        );
        if (existingIndex > -1) {
          const updated = [...prev.cart];
          updated[existingIndex] = {
            ...updated[existingIndex],
            quantity: updated[existingIndex].quantity + quantity,
          };
          return { ...prev, cart: updated };
        }
        return {
          ...prev,
          cart: [
            ...prev.cart,
            {
              productId: product.id,
              slug: product.slug,
              name: product.name,
              subtitle: product.subtitle,
              image: product.images[0],
              variantId: variant.id,
              variantLabel: variant.label,
              price: variant.price,
              quantity,
            },
          ],
        };
      });

      showToast(`${product.name} added to your Atelier Bag`);
    },
    [showToast]
  );

  const removeFromCart = useCallback((productId: string, variantId: string) => {
    updatePersistedState((prev) => ({
      ...prev,
      cart: prev.cart.filter(
        (item) => !(item.productId === productId && item.variantId === variantId)
      ),
    }));
  }, []);

  const updateQuantity = useCallback(
    (productId: string, variantId: string, quantity: number) => {
      if (quantity <= 0) {
        removeFromCart(productId, variantId);
        return;
      }
      updatePersistedState((prev) => ({
        ...prev,
        cart: prev.cart.map((item) =>
          item.productId === productId && item.variantId === variantId
            ? { ...item, quantity }
            : item
        ),
      }));
    },
    [removeFromCart]
  );

  const clearCart = useCallback(() => {
    updatePersistedState((prev) => ({ ...prev, cart: [] }));
  }, []);

  const toggleWishlist = useCallback(
    (productId: string, productName?: string) => {
      const exists = getClientSnapshot().wishlist.includes(productId);
      const label =
        productName ??
        PRODUCTS.find((p) => p.id === productId)?.name ??
        "Formulation";

      updatePersistedState((prev) => ({
        ...prev,
        wishlist: exists
          ? prev.wishlist.filter((id) => id !== productId)
          : [productId, ...prev.wishlist],
      }));

      showToast(
        exists
          ? `${label} removed from Saved Rituals`
          : `${label} saved to Wishlist`
      );
    },
    [showToast]
  );

  const isWishlisted = useCallback(
    (productId: string) => persisted.wishlist.includes(productId),
    [persisted.wishlist]
  );

  const recordView = useCallback((productId: string) => {
    updatePersistedState((prev) => {
      if (prev.recentlyViewed[0] === productId) return prev;
      const filtered = prev.recentlyViewed.filter((id) => id !== productId);
      return {
        ...prev,
        recentlyViewed: [productId, ...filtered].slice(0, 6),
      };
    });
  }, []);

  const openQuickView = useCallback(
    (product: Product) => {
      setQuickViewProduct(product);
      recordView(product.id);
    },
    [recordView]
  );

  const closeQuickView = useCallback(() => setQuickViewProduct(null), []);
  const openCartDrawer = useCallback(() => setIsCartDrawerOpen(true), []);
  const closeCartDrawer = useCallback(() => setIsCartDrawerOpen(false), []);
  const openSearch = useCallback(() => setIsSearchOpen(true), []);
  const closeSearch = useCallback(() => setIsSearchOpen(false), []);
  const dismissToast = useCallback(() => setToastMessage(null), []);

  const cartCount = useMemo(
    () => persisted.cart.reduce((sum, item) => sum + item.quantity, 0),
    [persisted.cart]
  );

  const cartSubtotal = useMemo(
    () =>
      persisted.cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [persisted.cart]
  );

  const value = useMemo<StoreContextValue>(
    () => ({
      cart: persisted.cart,
      wishlist: persisted.wishlist,
      recentlyViewed: persisted.recentlyViewed,
      isHydrated,
      cartCount,
      cartSubtotal,
      quickViewProduct,
      isCartDrawerOpen,
      isSearchOpen,
      toastMessage,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      toggleWishlist,
      isWishlisted,
      recordView,
      openQuickView,
      closeQuickView,
      openCartDrawer,
      closeCartDrawer,
      openSearch,
      closeSearch,
      dismissToast,
    }),
    [
      persisted.cart,
      persisted.wishlist,
      persisted.recentlyViewed,
      isHydrated,
      cartCount,
      cartSubtotal,
      quickViewProduct,
      isCartDrawerOpen,
      isSearchOpen,
      toastMessage,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      toggleWishlist,
      isWishlisted,
      recordView,
      openQuickView,
      closeQuickView,
      openCartDrawer,
      closeCartDrawer,
      openSearch,
      closeSearch,
      dismissToast,
    ]
  );

  return (
    <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error("useStore must be used inside StoreProvider");
  }
  return ctx;
}
