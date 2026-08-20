import { useState, useEffect } from "react";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { Catalog } from "./components/Catalog";
import { Services } from "./components/Services";
import { Portfolio } from "./components/Portfolio";
import { WhyUs } from "./components/WhyUs";
import { Reviews } from "./components/Reviews";
import { FAQ } from "./components/FAQ";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { CartModal } from "./components/CartModal";
import { ProductDetailModal } from "./components/ProductDetailModal";
import "./App.css";

function App() {
  const [cartItems, setCartItems] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");
  const [darkMode, setDarkMode] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [serviceSelected, setServiceSelected] = useState("");
  const [toasts, setToasts] = useState([]);
  const [isBadgeBouncing, setIsBadgeBouncing] = useState(false);

  // Initial theme and favorites setup on mount
  useEffect(() => {
    // Theme setup
    const savedTheme = localStorage.getItem("theme");
    const prefersDark = window.matchMedia(
      "(prefers-color-scheme: dark)",
    ).matches;
    if (savedTheme === "dark" || (!savedTheme && prefersDark)) {
      setDarkMode(true);
      document.documentElement.classList.add("dark");
    } else {
      setDarkMode(false);
      document.documentElement.classList.remove("dark");
    }

    // Favorites setup
    const savedFavorites = localStorage.getItem("favorites");
    if (savedFavorites) {
      try {
        setFavorites(JSON.parse(savedFavorites));
      } catch (e) {
        console.error("Failed to parse favorites from localStorage", e);
      }
    }
  }, []);

  // Sync state to DOM and local storage
  const toggleDarkMode = () => {
    const newDarkMode = !darkMode;
    setDarkMode(newDarkMode);
    if (newDarkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  };

  // Toast System manager
  const showToast = (message, type = "success") => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  };

  // Add item to cart
  const handleAddToCart = (product) => {
    setCartItems((prevItems) => {
      const exists = prevItems.find((item) => item.id === product.id);
      if (exists) {
        setIsCartOpen(true);
        return prevItems;
      }

      // Trigger cart badge bounce animation
      setIsBadgeBouncing(true);
      setTimeout(() => setIsBadgeBouncing(false), 800);

      return [...prevItems, { ...product, quantity: 1 }];
    });
  };

  // Toggle favorite / like
  const handleToggleFavorite = (product) => {
    setFavorites((prevFavorites) => {
      const exists = prevFavorites.find((item) => item.id === product.id);
      let updated;
      if (exists) {
        updated = prevFavorites.filter((item) => item.id !== product.id);
        showToast(`"${product.name}" sevimlilardan olib tashlandi.`, "info");
      } else {
        updated = [...prevFavorites, product];
        showToast(`"${product.name}" sevimlilarga qo'shildi!`, "success");
      }
      localStorage.setItem("favorites", JSON.stringify(updated));
      return updated;
    });
  };

  // View favorites category and scroll to catalog
  const handleViewFavorites = () => {
    setActiveCategory("favorites");
    const catalogEl = document.getElementById("katalog");
    if (catalogEl) {
      const offset = 80;
      const elementPosition = catalogEl.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  // Update item quantity in cart
  const handleUpdateQty = (productId, newQty) => {
    if (newQty < 1) return;
    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item.id === productId ? { ...item, quantity: newQty } : item,
      ),
    );
  };

  // Remove item from cart
  const handleRemoveItem = (productId) => {
    const item = cartItems.find((i) => i.id === productId);
    setCartItems((prevItems) =>
      prevItems.filter((item) => item.id !== productId),
    );
    if (item) {
      showToast(`"${item.name}" savatdan o'chirildi.`, "info");
    }
  };

  // Clear cart
  const handleClearCart = () => {
    setCartItems([]);
  };

  // Handle service ordering prefill
  const handleSelectService = (serviceName) => {
    setServiceSelected(serviceName);
    showToast(`"${serviceName}" tanlandi, buyurtma shakliga o'tildi.`, "info");
  };

  const handleClearServiceSelected = () => {
    setServiceSelected("");
  };

  // Count items
  const cartItemsCount = cartItems.reduce(
    (acc, item) => acc + item.quantity,
    0,
  );

  return (
    <>
      <Navbar
        cartItemsCount={cartItemsCount}
        onCartClick={() => setIsCartOpen(true)}
        favoritesCount={favorites.length}
        onFavoritesClick={handleViewFavorites}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        darkMode={darkMode}
        toggleDarkMode={toggleDarkMode}
        isBadgeBouncing={isBadgeBouncing}
      />

      <main>
        <Hero />

        <Catalog
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          activeCategory={activeCategory}
          setActiveCategory={setActiveCategory}
          onAddToCart={handleAddToCart}
          onProductDetails={(product) => setSelectedProduct(product)}
          cartItems={cartItems}
          favorites={favorites}
          onToggleFavorite={handleToggleFavorite}
          showToast={showToast}
        />

        <Services onSelectService={handleSelectService} />

        <Portfolio />

        <WhyUs />

        <Reviews showToast={showToast} />

        <FAQ />

        <Contact
          serviceSelected={serviceSelected}
          clearServiceSelected={handleClearServiceSelected}
          showToast={showToast}
        />
      </main>

      <Footer />

      {/* Cart Modal */}
      <CartModal
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
        showToast={showToast}
      />

      {/* Product Detail Modal */}
      <ProductDetailModal
        product={selectedProduct}
        isOpen={!!selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
        inCart={
          selectedProduct
            ? cartItems.some((item) => item.id === selectedProduct.id)
            : false
        }
      />

      {/* Toast Notifications Overlay */}
      <div className="toast-container">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={`toast toast-${toast.type}`}
            onClick={() =>
              setToasts((prev) => prev.filter((t) => t.id !== toast.id))
            }
          >
            {toast.type === "success" ? (
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                style={{ marginRight: "8px", flexShrink: 0 }}
              >
                <polyline points="20 6 9 17 4 12"></polyline>
              </svg>
            ) : (
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                style={{ marginRight: "8px", flexShrink: 0 }}
              >
                <circle cx="12" cy="12" r="10"></circle>
                <line x1="12" y1="16" x2="12" y2="12"></line>
                <line x1="12" y1="8" x2="12.01" y2="8"></line>
              </svg>
            )}
            <span className="toast-message-text">{toast.message}</span>
            <button className="toast-close-btn">&times;</button>
          </div>
        ))}
      </div>
    </>
  );
}

export default App;
