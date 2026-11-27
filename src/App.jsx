import { Suspense, lazy, useCallback, useEffect, useMemo, useState } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import CartDrawer from "./components/CartDrawer";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import ProductModal from "./components/ProductModal";
import { CurrencyProvider } from "./context/CurrencyContext";
import { products as initialWatches } from "./data/product";
import HomePage from "./pages/HomePage";
import "./App.css";

const AdminPage = lazy(() => import("./pages/AdminPage"));
const CartPage = lazy(() => import("./pages/CartPage"));
const CatalogPage = lazy(() => import("./pages/CatalogPage"));
const CheckoutPage = lazy(() => import("./pages/CheckoutPage"));
const ContactPage = lazy(() => import("./pages/ContactPage"));
const JournalPage = lazy(() => import("./pages/JournalPage"));
const ProductDetailPage = lazy(() => import("./pages/ProductDetailPage"));

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView();
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
}

function RouteFallback() {
  return (
    <main id="main-content" className="catalog-container">
      <div className="route-fallback shimmer" aria-label="Memuat halaman" />
    </main>
  );
}

const CART_STORAGE_KEY = "igas-store-cart-v1";
const WISHLIST_STORAGE_KEY = "igas-store-wishlist-v1";
const PRODUCTS_STORAGE_KEY = "igas-atelier-products-v3";
const THEME_STORAGE_KEY = "igas-store-theme-v1";

function loadStoredCart() {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter((item) => item && typeof item.id !== "undefined")
      .map((item) => ({
        ...item,
        quantity: Math.max(1, Number(item.quantity ?? item.qty ?? 1)),
      }));
  } catch {
    return [];
  }
}

function loadStoredWishlist() {
  try {
    const raw = localStorage.getItem(WISHLIST_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function loadStoredProducts() {
  try {
    const raw = localStorage.getItem(PRODUCTS_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : null;
  } catch {
    return null;
  }
}

function loadStoredTheme() {
  try {
    const raw = localStorage.getItem(THEME_STORAGE_KEY);
    return raw === "dark" ? "dark" : "light";
  } catch {
    return "light";
  }
}

export default function App() {
  const [initialStoredProducts] = useState(loadStoredProducts);
  const [products, setProducts] = useState(
    initialStoredProducts || initialWatches
  );
  const [cart, setCart] = useState(loadStoredCart);
  const [wishlistIds, setWishlistIds] = useState(loadStoredWishlist);
  const [promoCode, setPromoCode] = useState("");
  const [theme, setTheme] = useState(loadStoredTheme);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [toastText, setToastText] = useState("");
  const totalProducts = products.length;
  const isLoadingProducts = false;
  const isLoadingMore = false;
  const productsError = "";

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Abaikan
    }
  }, [theme]);

  useEffect(() => {
    if (products.length > 0) {
      try {
        localStorage.setItem(PRODUCTS_STORAGE_KEY, JSON.stringify(products));
      } catch {
        // Abaikan
      }
    }
  }, [products]);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Abaikan
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlistIds));
    } catch {
      // Abaikan
    }
  }, [wishlistIds]);

  useEffect(() => {
    if (!toastText) return;
    const timer = setTimeout(() => setToastText(""), 3200);
    return () => clearTimeout(timer);
  }, [toastText]);

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const quickViewCartQty = useMemo(() => {
    if (!quickViewProduct) return 0;
    const found = cart.find((item) => item.id === quickViewProduct.id);
    return found ? found.quantity : 0;
  }, [cart, quickViewProduct]);

  const handleLoadMoreProducts = useCallback(() => {}, []);

  const addProduct = useCallback((newProduct) => {
    setProducts((prev) => {
      const nextId =
        prev.reduce(
          (maxId, item) => Math.max(maxId, Number(item.id) || 0),
          1000
        ) + 1;
      return [{ ...newProduct, id: nextId }, ...prev];
    });
  }, []);

  const updateProduct = useCallback((productId, updates) => {
    setProducts((prev) =>
      prev.map((item) =>
        item.id === productId ? { ...item, ...updates } : item
      )
    );
  }, []);

  const deleteProduct = useCallback((productId) => {
    setProducts((prev) => prev.filter((item) => item.id !== productId));
  }, []);

  const resetProducts = useCallback(() => {
    try {
      localStorage.removeItem(PRODUCTS_STORAGE_KEY);
    } catch {
      // Abaikan
    }
    setProducts(initialWatches);
  }, []);

  const addToCart = useCallback((product, quantity = 1) => {
    if (!product || product.stock === 0) return;

    const addQty = Math.max(1, Number(quantity) || 1);
    let added = false;

    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        if (existing.quantity >= product.stock) return prev;
        added = true;
        const nextQty = Math.min(product.stock, existing.quantity + addQty);
        return prev.map((item) =>
          item.id === product.id ? { ...item, quantity: nextQty } : item
        );
      }
      added = true;
      return [
        ...prev,
        {
          ...product,
          quantity: Math.min(product.stock, addQty),
        },
      ];
    });

    if (added) {
      setToastText(
        addQty > 1
          ? `${addQty}x ${product.title} berhasil ditambahkan ke keranjang.`
          : `${product.title} berhasil ditambahkan ke keranjang.`
      );
    }
  }, []);

  const removeFromCart = useCallback((productId) => {
    setCart((prev) => prev.filter((item) => item.id !== productId));
  }, []);

  const updateQuantity = useCallback(
    (productId, newQty) => {
      if (newQty <= 0) {
        removeFromCart(productId);
        return;
      }

      setCart((prev) =>
        prev.map((item) => {
          if (item.id !== productId) return item;
          const clampedQty =
            typeof item.stock === "number"
              ? Math.min(item.stock, newQty)
              : newQty;
          return { ...item, quantity: clampedQty };
        })
      );
    },
    [removeFromCart]
  );

  const clearCart = useCallback(() => {
    setCart([]);
    setPromoCode("");
  }, []);

  const toggleWishlist = useCallback((productId) => {
    setWishlistIds((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  }, []);

  const openCart = useCallback(() => setIsCartOpen(true), []);
  const closeCart = useCallback(() => setIsCartOpen(false), []);
  const closeQuickView = useCallback(() => setQuickViewProduct(null), []);
  const clearPromo = useCallback(() => setPromoCode(""), []);

  return (
    <CurrencyProvider>
      <BrowserRouter>
        <ScrollToTop />
        <div id="top" className="page-shell">
          <a href="#main-content" className="skip-link">
            Lewati ke konten utama
          </a>

          <Navbar
            brandName="IGAS ATELIER"
            cartCount={cartCount}
            onCartClick={openCart}
            theme={theme}
            onToggleTheme={toggleTheme}
          />

          <Suspense fallback={<RouteFallback />}>
            <Routes>
              <Route
                path="/"
                element={
                  <HomePage
                    products={products}
                    isLoading={isLoadingProducts}
                    error={productsError}
                    onAddToCart={addToCart}
                    cartItems={cart}
                    wishlistIds={wishlistIds}
                    onToggleWishlist={toggleWishlist}
                    onQuickView={setQuickViewProduct}
                  />
                }
              />
              <Route
                path="/catalog"
                element={
                  <CatalogPage
                    products={products}
                    totalProducts={totalProducts}
                    isLoading={isLoadingProducts}
                    isLoadingMore={isLoadingMore}
                    error={productsError}
                    onLoadMore={handleLoadMoreProducts}
                    onAddToCart={addToCart}
                    cartItems={cart}
                    wishlistIds={wishlistIds}
                    onToggleWishlist={toggleWishlist}
                    onQuickView={setQuickViewProduct}
                  />
                }
              />
              <Route
                path="/product/:id"
                element={
                  <ProductDetailPage
                    products={products}
                    onAddToCart={addToCart}
                    wishlistIds={wishlistIds}
                    onToggleWishlist={toggleWishlist}
                    onQuickView={setQuickViewProduct}
                  />
                }
              />
              <Route
                path="/cart"
                element={
                  <CartPage
                    cart={cart}
                    onUpdateQty={updateQuantity}
                    onRemove={removeFromCart}
                    promoCode={promoCode}
                    onApplyPromo={setPromoCode}
                    onRemovePromo={clearPromo}
                  />
                }
              />
              <Route
                path="/checkout"
                element={
                  <CheckoutPage
                    cart={cart}
                    onClearCart={clearCart}
                    promoCode={promoCode}
                  />
                }
              />
              <Route path="/contact" element={<ContactPage />} />
              <Route
                path="/journal"
                element={<JournalPage products={products} />}
              />
              <Route
                path="/journal/:slug"
                element={<JournalPage products={products} />}
              />
              <Route
                path="/admin"
                element={
                  <AdminPage
                    products={products}
                    onAddProduct={addProduct}
                    onUpdateProduct={updateProduct}
                    onDeleteProduct={deleteProduct}
                    onResetProducts={resetProducts}
                  />
                }
              />
              <Route
                path="*"
                element={
                  <HomePage
                    products={products}
                    totalProducts={totalProducts}
                    isLoading={isLoadingProducts}
                    isLoadingMore={isLoadingMore}
                    error={productsError}
                    onLoadMore={handleLoadMoreProducts}
                    onAddToCart={addToCart}
                    cartItems={cart}
                    wishlistIds={wishlistIds}
                    onToggleWishlist={toggleWishlist}
                    onQuickView={setQuickViewProduct}
                  />
                }
              />
            </Routes>
          </Suspense>

          <Footer cartCount={cartCount} />

          {toastText && (
            <div className="cart-toast" role="status" aria-live="polite">
              <span>{toastText}</span>
              <button
                type="button"
                onClick={() => {
                  setToastText("");
                  setIsCartOpen(true);
                }}
              >
                Lihat Keranjang
              </button>
            </div>
          )}

          <CartDrawer
            isOpen={isCartOpen}
            onClose={closeCart}
            items={cart}
            onUpdateQty={updateQuantity}
            onRemoveItem={removeFromCart}
            onClearCart={clearCart}
            promoCode={promoCode}
            onApplyPromo={setPromoCode}
            onRemovePromo={clearPromo}
          />

          <ProductModal
            product={quickViewProduct}
            onClose={closeQuickView}
            onAddToCart={addToCart}
            cartQuantity={quickViewCartQty}
          />
        </div>
      </BrowserRouter>
    </CurrencyProvider>
  );
}
