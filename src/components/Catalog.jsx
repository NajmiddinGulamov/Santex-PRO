import React, { useState } from 'react';
import { CATEGORIES, PRODUCTS } from '../data';
import { ProductImage } from './ProductImage';

export const Catalog = ({ 
  searchQuery, 
  setSearchQuery, 
  activeCategory,
  setActiveCategory,
  onAddToCart, 
  onProductDetails, 
  cartItems,
  favorites = [],
  onToggleFavorite,
  showToast 
}) => {
  const [sortOrder, setSortOrder] = useState('default');
  const [maxPrice, setMaxPrice] = useState(6000000);
  const [onlyInStock, setOnlyInStock] = useState(false);

  const formatPrice = (price) => {
    return price.toLocaleString('ru-RU') + " UZS";
  };

  const isItemInCart = (productId) => {
    return cartItems.some(item => item.id === productId);
  };

  const handleAddToCartWithToast = (product) => {
    onAddToCart(product);
    if (!isItemInCart(product.id)) {
      showToast(`"${product.name}" savatga muvaffaqiyatli qo'shildi!`, 'success');
    } else {
      showToast(`"${product.name}" savatga qo'shilgan, savat ochildi.`, 'info');
    }
  };

  // Build categories including Favorites if there are any liked items
  const allCategories = [
    ...CATEGORIES,
    ...(favorites.length > 0 ? [{ id: 'favorites', name: 'Sevimlilar ❤️' }] : [])
  ];

  // Filter products by active category AND search query AND price range AND stock
  const filteredProducts = PRODUCTS.filter(product => {
    const matchesCategory = activeCategory === 'all' || 
                            (activeCategory === 'favorites' 
                              ? favorites.some(fav => fav.id === product.id) 
                              : product.category === activeCategory);
    
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          product.desc.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          (product.specs && Object.values(product.specs).some(val => 
                            val.toLowerCase().includes(searchQuery.toLowerCase())
                          ));
    const matchesPrice = product.price <= maxPrice;
    const matchesStock = !onlyInStock || product.inStock;

    return matchesCategory && matchesSearch && matchesPrice && matchesStock;
  });

  // Sort products
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortOrder === 'price-asc') {
      return a.price - b.price;
    } else if (sortOrder === 'price-desc') {
      return b.price - a.price;
    } else if (sortOrder === 'rating') {
      return b.rating - a.rating;
    }
    return 0; // default order
  });

  const renderRatingStars = (num) => {
    return Array.from({ length: 5 }, (_, i) => (
      <svg 
        key={i} 
        width="14" 
        height="14" 
        viewBox="0 0 24 24" 
        fill={i < Math.floor(num) ? "#fbbf24" : "none"} 
        stroke={i < Math.floor(num) ? "#fbbf24" : "var(--text-muted, #94a3b8)"}
        strokeWidth="1.5"
        style={{ marginRight: '1px' }}
      >
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
      </svg>
    ));
  };

  return (
    <section id="katalog" className="catalog-section">
      <div className="section-header">
        <span className="section-subtitle">Keng assortiment</span>
        <h2 className="section-title">Mahsulotlar Katalogi</h2>
        <div className="section-divider"></div>
        <p className="section-description">
          Sifatli materiallardan tayyorlangan santexnika jihozlarimiz bilan uyingiz uzoq yillar davomida xavfsiz va shinam bo'ladi.
        </p>
      </div>

      {/* Category Tabs */}
      <div className="category-tabs-container">
        <div className="category-tabs">
          {allCategories.map(category => (
            <button
              key={category.id}
              className={`category-tab-btn ${activeCategory === category.id ? 'active' : ''}`}
              onClick={() => setActiveCategory(category.id)}
            >
              {category.name}
            </button>
          ))}
        </div>
      </div>

      {/* Advanced Filters & Sorting Controls */}
      <div className="catalog-controls-container">
        {/* Sync Search Bar */}
        <div className="catalog-search-bar-inline">
          <div className="search-input-wrapper">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
            <input 
              type="text" 
              placeholder="Qidirish (nomi, xususiyati, brendi...)" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            {searchQuery && (
              <button className="clear-search-btn" onClick={() => setSearchQuery('')} aria-label="Qidiruvni tozalash">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="18" y1="6" x2="6" y2="18"></line>
                  <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
              </button>
            )}
          </div>
        </div>

        {/* Sort & Range Filters */}
        <div className="filter-controls-row">
          {/* Price Range Slider */}
          <div className="filter-item-slider">
            <label className="filter-label">Maksimal Narx: <span className="highlight-price">{formatPrice(maxPrice)}</span></label>
            <input 
              type="range" 
              min="10000" 
              max="6000000" 
              step="10000"
              value={maxPrice} 
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="price-slider-input"
            />
          </div>

          {/* Sort Selector */}
          <div className="filter-item-select">
            <label htmlFor="sort-select" className="filter-label">Saralash:</label>
            <select 
              id="sort-select"
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value)}
              className="sort-dropdown-select"
            >
              <option value="default">Odatiy tartib</option>
              <option value="price-asc">Narx: arzonidan qimmatiga</option>
              <option value="price-desc">Narx: qimmatidan arzoniga</option>
              <option value="rating">Reyting bo'yicha</option>
            </select>
          </div>

          {/* Stock Filter Checkbox */}
          <div className="filter-item-checkbox">
            <label className="checkbox-label-wrapper">
              <input 
                type="checkbox" 
                checked={onlyInStock} 
                onChange={(e) => setOnlyInStock(e.target.checked)} 
              />
              <span className="checkbox-custom-text">Faqat omborda borlar</span>
            </label>
          </div>
        </div>
      </div>

      {/* Products Grid */}
      {sortedProducts.length > 0 ? (
        <div className="products-grid">
          {sortedProducts.map(product => {
            const inCart = isItemInCart(product.id);
            const isFavorite = favorites.some(fav => fav.id === product.id);

            return (
              <div key={product.id} className="product-card">
                {/* Product Image Container with hover scale and SVG fallback */}
                <div className="product-image-container">
                  <div className="product-svg-click-wrapper" onClick={() => onProductDetails(product)}>
                    <ProductImage product={product} className="product-image-art" svgClassName="product-svg-art" />
                  </div>
                  
                  {/* Like/Heart Wishlist Overlay Button */}
                  <button 
                    className={`wishlist-btn ${isFavorite ? 'active' : ''}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleFavorite(product);
                    }}
                    aria-label={isFavorite ? "Sevimlilardan o'chirish" : "Sevimlilarga qo'shish"}
                  >
                    <svg 
                      width="18" 
                      height="18" 
                      viewBox="0 0 24 24" 
                      fill={isFavorite ? "var(--danger, #ef4444)" : "none"} 
                      stroke={isFavorite ? "var(--danger, #ef4444)" : "currentColor"} 
                      strokeWidth="2.5" 
                      strokeLinecap="round" 
                      strokeLinejoin="round"
                    >
                      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                    </svg>
                  </button>

                  <span className="product-tag">{product.specs.kafolat ? `${product.specs.kafolat} kafolat` : 'Top sifat'}</span>
                </div>

                {/* Product Content */}
                <div className="product-info">
                  <div className="product-card-top-meta">
                    <span className="product-cat-label">
                      {CATEGORIES.find(c => c.id === product.category)?.name}
                    </span>
                    <span className={`stock-status-badge ${product.inStock ? 'in-stock' : 'out-of-stock'}`}>
                      {product.inStock ? 'Omborda bor' : 'Buyurtma berishga'}
                    </span>
                  </div>

                  <h3 className="product-card-title" onClick={() => onProductDetails(product)}>
                    {product.name}
                  </h3>
                  
                  {/* Rating Stars */}
                  <div className="product-rating-row">
                    <div className="rating-stars">
                      {renderRatingStars(product.rating)}
                    </div>
                    <span className="rating-score font-bold">{product.rating}</span>
                    <span className="rating-reviews-count">({product.reviewsCount} ta izoh)</span>
                  </div>

                  <p className="product-card-desc">
                    {product.desc.length > 85 ? `${product.desc.slice(0, 82)}...` : product.desc}
                  </p>

                  <div className="product-card-footer">
                    <div className="product-price-wrapper">
                      <span className="price-label">Narxi:</span>
                      <span className="product-price">{formatPrice(product.price)}</span>
                      {product.unit !== 'dona' && <span className="price-unit"> / {product.unit}</span>}
                    </div>

                    <div className="product-actions">
                      <button 
                        className="btn btn-sm btn-outline" 
                        onClick={() => onProductDetails(product)}
                      >
                        Batafsil
                      </button>
                      <button 
                        className={`btn btn-sm ${inCart ? 'btn-success' : 'btn-primary'}`} 
                        onClick={() => handleAddToCartWithToast(product)}
                      >
                        {inCart ? (
                          <>
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" style={{marginRight: '4px'}}>
                              <polyline points="20 6 9 17 4 12"></polyline>
                            </svg>
                            Savatda
                          </>
                        ) : (
                          <>
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{marginRight: '4px'}}>
                              <circle cx="9" cy="21" r="1"></circle>
                              <circle cx="20" cy="21" r="1"></circle>
                              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
                            </svg>
                            Savatga
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="no-products-found">
          <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="var(--text)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8"></circle>
            <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
          </svg>
          {activeCategory === 'favorites' ? (
            <>
              <h3>Sevimlilar ro'yxatingiz bo'sh</h3>
              <p>Mahsulotlar kartochkasidagi ❤️ belgisini bosib, ularni sevimlilarga qo'shishingiz mumkin.</p>
              <button className="btn btn-primary btn-sm" onClick={() => setActiveCategory('all')}>
                Katalogni ko'rish
              </button>
            </>
          ) : (
            <>
              <h3>Mahsulot topilmadi</h3>
              <p>Qidiruv shartlarini o'zgartirib, narx oralig'ini kengaytirib yoki boshqa kategoriyani tanlab ko'ring.</p>
              <button 
                className="btn btn-primary btn-sm" 
                onClick={() => { 
                  setActiveCategory('all'); 
                  setSearchQuery(''); 
                  setMaxPrice(6000000);
                  setOnlyInStock(false);
                  setSortOrder('default');
                }}
              >
                Barchasini tozalash
              </button>
            </>
          )}
        </div>
      )}
    </section>
  );
};
