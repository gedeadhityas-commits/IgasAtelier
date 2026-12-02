import { Suspense, lazy, useCallback, useEffect, useMemo, useState } from "react";
import {
  Link,
  Navigate,
  Outlet,
  Route,
  Routes,
  useLocation,
  useNavigate,
} from "react-router-dom";
import BackToTop from "./components/BackToTop";
import CartDrawer from "./components/CartDrawer";
import CommandPaletteModal from "./components/CommandPaletteModal";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import ProductModal from "./components/ProductModal";
import { CurrencyProvider } from "./context/CurrencyContext";
import { useLanguage } from "./context/LanguageContext";
import { articles as initialArticles } from "./data/articles";
import { products as initialWatches } from "./data/product";
import AdminLayout from "./layouts/AdminLayout";
import HomePage from "./pages/HomePage";
import NotFound from "./pages/NotFound";
import "./App.css";

const AdminNotFound = lazy(() => import("./pages/admin/AdminNotFound"));
const Articles = lazy(() => import("./pages/admin/Articles"));
const Dashboard = lazy(() => import("./pages/admin/Dashboard"));
const Login = lazy(() => import("./pages/admin/Login"));
const ProductDetail = lazy(() => import("./pages/admin/ProductDetail"));
const Products = lazy(() => import("./pages/admin/Products"));
const Reports = lazy(() => import("./pages/admin/Reports"));
const Settings = lazy(() => import("./pages/admin/Settings"));
const CartPage = lazy(() => import("./pages/CartPage"));
const CatalogPage = lazy(() => import("./pages/CatalogPage"));
const CheckoutPage = lazy(() => import("./pages/CheckoutPage"));
const ComparePage = lazy(() => import("./pages/ComparePage"));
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

function StorefrontLayout({
  storeName,
  cartCount,
  wishlistCount,
  openCart,
  theme,
  toggleTheme,
  toastText,
  setToastText,
  setIsCartOpen,
  isCartOpen,
  closeCart,
  cart,
  updateQuantity,
  removeFromCart,
  clearCart,
  promoCode,
  setPromoCode,
  clearPromo,
  quickViewProduct,
  closeQuickView,
  addToCart,
  quickViewCartQty,
  compareWatches,
  compareIds,
  toggleCompare,
  removeCompare,
  clearCompare,
  isCommandOpen,
  openCommand,
  closeCommand,
  products,
  articles,
}) {
  const { t } = useLanguage();

  return (
    <div id="top" className="page-shell">
      <a href="#main-content" className="skip-link">
        {t("Lewati ke konten utama", "跳至主要内容", "Skip to main content")}
      </a>

      <Navbar
        brandName={storeName.toUpperCase()}
        cartCount={cartCount}
        wishlistCount={wishlistCount}
        compareCount={compareWatches.length}
        onCartClick={openCart}
        onOpenCommand={openCommand}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      <Outlet />

      <Footer cartCount={cartCount} />

      <BackToTop />

      {compareWatches.length > 0 && (
        <aside
          className="compare-dock"
          aria-label={t(
            "Daftar perbandingan cepat",
            "快速对比栏",
            "Quick comparison dock"
          )}
        >
          <div className="compare-dock__thumbs">
            {compareWatches.map((w) => (
              <div key={w.id} className="compare-dock__chip">
                <img src={w.thumbnail} alt="" width="28" height="28" />
                <span>{w.brand}</span>
                <button
                  type="button"
                  onClick={() => removeCompare(w.id)}
                  aria-label={t(
                    `Hapus ${w.title} dari perbandingan`,
                    `将 ${w.title} 移出对比`,
                    `Remove ${w.title} from compare`
                  )}
                >
                  ×
                </button>
              </div>
            ))}
          </div>

          <div className="compare-dock__actions">
            <Link to="/compare" className="compare-dock__cta">
              {t(
                `Buka Bandingkan (${compareWatches.length}/3) →`,
                `前往对比页 (${compareWatches.length}/3) →`,
                `Open Compare (${compareWatches.length}/3) →`
              )}
            </Link>
            <button
              type="button"
              className="compare-dock__clear"
              onClick={clearCompare}
              aria-label={t(
                "Kosongkan perbandingan",
                "清空对比",
                "Clear comparison"
              )}
            >
              {t("Bersihkan", "清空", "Clear")}
            </button>
          </div>
        </aside>
      )}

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
            {t("Lihat Keranjang", "查看购物车", "View Cart")}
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
        isCompared={
          quickViewProduct ? compareIds.includes(quickViewProduct.id) : false
        }
        onToggleCompare={toggleCompare}
      />

      <CommandPaletteModal
        isOpen={isCommandOpen}
        onClose={closeCommand}
        products={products}
        articles={articles}
        theme={theme}
        onToggleTheme={toggleTheme}
        onOpenCart={openCart}
        compareCount={compareWatches.length}
      />
    </div>
  );
}

const CART_STORAGE_KEY = "igas-store-cart-v1";
const WISHLIST_STORAGE_KEY = "igas-store-wishlist-v1";
const COMPARE_STORAGE_KEY = "igas-store-compare-v1";
const RECENT_STORAGE_KEY = "igas-store-recent-v1";
const PRODUCTS_STORAGE_KEY = "igas-atelier-products-v3";
const ARTICLES_STORAGE_KEY = "igas-atelier-articles-v1";
const SETTINGS_STORAGE_KEY = "igas-admin-settings-v1";
const THEME_STORAGE_KEY = "igas-store-theme-v1";
const ADMIN_AUTH_KEY = "igas-admin-auth";

const DEFAULT_SETTINGS = {
  storeName: "Igas Atelier",
  lowStockLimit: 5,
  conciergeEmail: "concierge@igasatelier.id",
};

function loadStoredArticles() {
  try {
    const raw = localStorage.getItem(ARTICLES_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : null;
  } catch {
    return null;
  }
}

function loadStoredSettings() {
  try {
    const raw = localStorage.getItem(SETTINGS_STORAGE_KEY);
    if (!raw) return DEFAULT_SETTINGS;
    const parsed = JSON.parse(raw);
    return {
      ...DEFAULT_SETTINGS,
      ...parsed,
      lowStockLimit: Math.max(1, Number(parsed?.lowStockLimit) || 5),
    };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

function loadAdminAuth() {
  try {
    return localStorage.getItem(ADMIN_AUTH_KEY) === "true";
  } catch {
    return false;
  }
}

function RequireAdminAuth({ isAllowed, children }) {
  const location = useLocation();
  if (!isAllowed) {
    return <Navigate to="/login" state={{ from: location.pathname }} replace />;
  }
  return children;
}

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

function loadStoredIdList(storageKey) {
  try {
    const raw = localStorage.getItem(storageKey);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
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
  const navigate = useNavigate();
  const { lang, isZh } = useLanguage();
  const [initialStoredProducts] = useState(loadStoredProducts);
  const [products, setProducts] = useState(
    initialStoredProducts || initialWatches
  );
  const [articles, setArticles] = useState(
    () => loadStoredArticles() || initialArticles
  );
  const [adminSettings, setAdminSettings] = useState(loadStoredSettings);
  const [cart, setCart] = useState(loadStoredCart);
  const [wishlistIds, setWishlistIds] = useState(loadStoredWishlist);
  const [compareIds, setCompareIds] = useState(() =>
    loadStoredIdList(COMPARE_STORAGE_KEY).slice(0, 3)
  );
  const [recentIds, setRecentIds] = useState(() =>
    loadStoredIdList(RECENT_STORAGE_KEY).slice(0, 4)
  );
  const [promoCode, setPromoCode] = useState("");
  const [theme, setTheme] = useState(loadStoredTheme);
  const [isAdminAuth, setIsAdminAuth] = useState(loadAdminAuth);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCommandOpen, setIsCommandOpen] = useState(false);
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
    if (articles.length > 0) {
      try {
        localStorage.setItem(ARTICLES_STORAGE_KEY, JSON.stringify(articles));
      } catch {
        // Abaikan
      }
    }
  }, [articles]);

  useEffect(() => {
    try {
      localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(adminSettings));
    } catch {
      // Abaikan
    }
  }, [adminSettings]);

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
    try {
      localStorage.setItem(COMPARE_STORAGE_KEY, JSON.stringify(compareIds));
    } catch {
      // Abaikan
    }
  }, [compareIds]);

  useEffect(() => {
    try {
      localStorage.setItem(RECENT_STORAGE_KEY, JSON.stringify(recentIds));
    } catch {
      // Abaikan
    }
  }, [recentIds]);

  useEffect(() => {
    function handleCommandKey(event) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setIsCommandOpen((prev) => !prev);
      }
    }
    window.addEventListener("keydown", handleCommandKey);
    return () => window.removeEventListener("keydown", handleCommandKey);
  }, []);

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
          100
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

  const addArticle = useCallback((newArticle) => {
    setArticles((prev) => [newArticle, ...prev]);
  }, []);

  const deleteArticle = useCallback((slug) => {
    setArticles((prev) => prev.filter((item) => item.slug !== slug));
  }, []);

  const resetArticles = useCallback(() => {
    try {
      localStorage.removeItem(ARTICLES_STORAGE_KEY);
    } catch {
      // Abaikan
    }
    setArticles(initialArticles);
  }, []);

  const lowStockCount = useMemo(
    () =>
      products.filter(
        (item) => Number(item.stock || 0) <= adminSettings.lowStockLimit
      ).length,
    [products, adminSettings.lowStockLimit]
  );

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
        isZh
          ? addQty > 1
            ? `已将 ${addQty} 枚 ${product.title} 加入购物车。`
            : `已将 ${product.title} 加入购物车。`
          : lang === "en"
          ? addQty > 1
            ? `${addQty}x ${product.title} added to cart.`
            : `${product.title} added to cart.`
          : addQty > 1
          ? `${addQty}x ${product.title} berhasil ditambahkan ke keranjang.`
          : `${product.title} berhasil ditambahkan ke keranjang.`
      );
    }
  }, [isZh, lang]);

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

  const toggleCompare = useCallback(
    (productId) => {
      setCompareIds((prev) => {
        if (prev.includes(productId)) {
          return prev.filter((id) => id !== productId);
        }
        if (prev.length >= 3) {
          setToastText(
            isZh
              ? "最多可同时对比 3 枚腕表。"
              : lang === "en"
              ? "You can compare up to 3 watches at once."
              : "Maksimal 3 jam tangan dapat dibandingkan sekaligus."
          );
          return [...prev.slice(1), productId];
        }
        return [...prev, productId];
      });
    },
    [isZh, lang]
  );

  const removeCompare = useCallback((productId) => {
    setCompareIds((prev) => prev.filter((id) => id !== productId));
  }, []);

  const selectCompareSlotWatch = useCallback((newId, oldId) => {
    setCompareIds((prev) => {
      const cleaned = prev.filter((id) => id !== newId);
      if (oldId !== undefined && oldId !== null) {
        return cleaned.map((id) => (id === oldId ? newId : id)).slice(0, 3);
      }
      return [...cleaned, newId].slice(0, 3);
    });
  }, []);

  const clearCompare = useCallback(() => {
    setCompareIds([]);
  }, []);

  const recordViewedWatch = useCallback((productId) => {
    if (productId === undefined || productId === null) return;
    setRecentIds((prev) =>
      [productId, ...prev.filter((id) => String(id) !== String(productId))].slice(
        0,
        4
      )
    );
  }, []);

  const compareWatches = useMemo(
    () =>
      compareIds
        .map((cid) => products.find((p) => String(p.id) === String(cid)))
        .filter(Boolean),
    [compareIds, products]
  );

  const recentWatches = useMemo(
    () =>
      recentIds
        .map((rid) => products.find((p) => String(p.id) === String(rid)))
        .filter(Boolean),
    [recentIds, products]
  );

  const openCommand = useCallback(() => setIsCommandOpen(true), []);
  const closeCommand = useCallback(() => setIsCommandOpen(false), []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  }, []);

  const handleAdminLogin = useCallback(() => {
    try {
      localStorage.setItem(ADMIN_AUTH_KEY, "true");
    } catch {
      // Abaikan
    }
    setIsAdminAuth(true);
  }, []);

  const handleAdminLogout = useCallback(() => {
    try {
      localStorage.removeItem(ADMIN_AUTH_KEY);
    } catch {
      // Abaikan
    }
    setIsAdminAuth(false);
    navigate("/login", { replace: true });
  }, [navigate]);

  const openCart = useCallback(() => setIsCartOpen(true), []);
  const closeCart = useCallback(() => setIsCartOpen(false), []);
  const closeQuickView = useCallback(() => setQuickViewProduct(null), []);
  const clearPromo = useCallback(() => setPromoCode(""), []);

  return (
    <CurrencyProvider>
      <ScrollToTop />
      <Suspense fallback={<RouteFallback />}>
        <Routes>
          <Route
            element={
              <StorefrontLayout
                storeName={adminSettings.storeName}
                cartCount={cartCount}
                wishlistCount={wishlistIds.length}
                openCart={openCart}
                theme={theme}
                toggleTheme={toggleTheme}
                toastText={toastText}
                setToastText={setToastText}
                setIsCartOpen={setIsCartOpen}
                isCartOpen={isCartOpen}
                closeCart={closeCart}
                cart={cart}
                updateQuantity={updateQuantity}
                removeFromCart={removeFromCart}
                clearCart={clearCart}
                promoCode={promoCode}
                setPromoCode={setPromoCode}
                clearPromo={clearPromo}
                quickViewProduct={quickViewProduct}
                closeQuickView={closeQuickView}
                addToCart={addToCart}
                quickViewCartQty={quickViewCartQty}
                compareWatches={compareWatches}
                compareIds={compareIds}
                toggleCompare={toggleCompare}
                removeCompare={removeCompare}
                clearCompare={clearCompare}
                isCommandOpen={isCommandOpen}
                openCommand={openCommand}
                closeCommand={closeCommand}
                products={products}
                articles={articles}
              />
            }
          >
            <Route
              path="/"
              element={
                <HomePage
                  products={products}
                  articles={articles}
                  isLoading={isLoadingProducts}
                  error={productsError}
                  onAddToCart={addToCart}
                  cartItems={cart}
                  wishlistIds={wishlistIds}
                  onToggleWishlist={toggleWishlist}
                  compareIds={compareIds}
                  onToggleCompare={toggleCompare}
                  recentWatches={recentWatches}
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
                  compareIds={compareIds}
                  onToggleCompare={toggleCompare}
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
                  compareIds={compareIds}
                  onToggleCompare={toggleCompare}
                  recentWatches={recentWatches}
                  onRecordView={recordViewedWatch}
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
              path="/compare"
              element={
                <ComparePage
                  products={products}
                  compareWatches={compareWatches}
                  onSelectSlotWatch={selectCompareSlotWatch}
                  onRemoveWatch={removeCompare}
                  onClearAll={clearCompare}
                  onAddToCart={addToCart}
                />
              }
            />
            <Route
              path="/journal"
              element={<JournalPage products={products} articles={articles} />}
            />
            <Route
              path="/journal/:slug"
              element={<JournalPage products={products} articles={articles} />}
            />
            <Route path="*" element={<NotFound />} />
          </Route>

          <Route
            path="/login"
            element={
              isAdminAuth ? (
                <Navigate to="/admin" replace />
              ) : (
                <Login onLogin={handleAdminLogin} />
              )
            }
          />

          <Route
            path="/admin"
            element={
              <RequireAdminAuth isAllowed={isAdminAuth}>
                <AdminLayout
                  storeName={adminSettings.storeName}
                  lowStockCount={lowStockCount}
                  theme={theme}
                  onToggleTheme={toggleTheme}
                  onLogout={handleAdminLogout}
                />
              </RequireAdminAuth>
            }
          >
            <Route
              index
              element={
                <Dashboard
                  products={products}
                  articles={articles}
                  lowStockLimit={adminSettings.lowStockLimit}
                />
              }
            />
            <Route
              path="products"
              element={
                <Products
                  products={products}
                  lowStockLimit={adminSettings.lowStockLimit}
                  onAddProduct={addProduct}
                  onUpdateProduct={updateProduct}
                  onDeleteProduct={deleteProduct}
                  onResetProducts={resetProducts}
                />
              }
            />
            <Route
              path="products/:id"
              element={
                <ProductDetail
                  products={products}
                  lowStockLimit={adminSettings.lowStockLimit}
                  onUpdateProduct={updateProduct}
                  onDeleteProduct={deleteProduct}
                />
              }
            />
            <Route
              path="articles"
              element={
                <Articles
                  articles={articles}
                  onAddArticle={addArticle}
                  onDeleteArticle={deleteArticle}
                  onResetArticles={resetArticles}
                />
              }
            />
            <Route
              path="reports"
              element={
                <Reports
                  products={products}
                  lowStockLimit={adminSettings.lowStockLimit}
                />
              }
            />
            <Route
              path="settings"
              element={
                <Settings
                  settings={adminSettings}
                  onUpdateSettings={setAdminSettings}
                />
              }
            />
            <Route path="*" element={<AdminNotFound />} />
          </Route>
        </Routes>
      </Suspense>
    </CurrencyProvider>
  );
}
