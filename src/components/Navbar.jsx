import React, { useState, useEffect } from 'react';

export const Navbar = ({ 
  cartItemsCount, 
  onCartClick, 
  favoritesCount,
  onFavoritesClick,
  searchQuery, 
  setSearchQuery, 
  darkMode, 
  toggleDarkMode,
  isBadgeBouncing 
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e, targetId) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const targetElement = document.getElementById(targetId);
    if (targetElement) {
      const offset = 80; // height of sticky navbar
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearchQuery(value);
    // If user starts typing, automatically scroll to catalog
    if (value && window.scrollY < 300) {
      const catalogEl = document.getElementById('katalog');
      if (catalogEl) {
        const offset = 80;
        const elementPosition = catalogEl.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - offset;
        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    }
  };

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="navbar-top">
        <div className="navbar-container">
          {/* Logo */}
          <a href="#bosh-sahifa" onClick={(e) => handleNavClick(e, 'bosh-sahifa')} className="logo">
            <svg width="40" height="40" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="50" cy="50" r="45" fill="var(--accent-bg)" stroke="var(--accent)" strokeWidth="4" />
              {/* Water Drop */}
              <path d="M50 25 C50 25 35 48 35 58 C35 67 41.7 73 50 73 C58.3 73 65 67 65 58 C65 48 50 25 50 25 Z" fill="var(--accent)" />
              {/* Wrench Overlay */}
              <path d="M40 70 L60 50 M55 45 L65 55" stroke="var(--bg)" strokeWidth="6" strokeLinecap="round" />
              <path d="M40 70 L60 50 M55 45 L65 55" stroke="var(--text-h)" strokeWidth="2" strokeLinecap="round" />
            </svg>
            <span className="logo-text">SANTEX<span className="logo-accent">-PRO</span></span>
          </a>

          {/* Search bar */}
          <div className="navbar-search">
            <svg className="search-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
            <input 
              type="text" 
              placeholder="Qidirish..." 
              value={searchQuery}
              onChange={handleSearchChange}
              aria-label="Mahsulotlarni qidirish"
            />
          </div>

          {/* Controls */}
          <div className="nav-controls">
            {/* Theme Switcher */}
            <button onClick={toggleDarkMode} className="theme-toggle-btn" aria-label="Mavzuni almashtirish">
              {darkMode ? (
                // Sun Icon
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="5"></circle>
                  <line x1="12" y1="1" x2="12" y2="3"></line>
                  <line x1="12" y1="21" x2="12" y2="23"></line>
                  <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
                  <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
                  <line x1="1" y1="12" x2="3" y2="12"></line>
                  <line x1="21" y1="12" x2="23" y2="12"></line>
                  <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
                  <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
                </svg>
              ) : (
                // Moon Icon
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
                </svg>
              )}
            </button>

            {/* Favorites Icon */}
            <button 
              onClick={onFavoritesClick} 
              className="favorites-toggle-btn" 
              aria-label="Sevimlilarni ko'rish"
            >
              <svg 
                width="22" 
                height="22" 
                viewBox="0 0 24 24" 
                fill={favoritesCount > 0 ? "var(--danger)" : "none"} 
                stroke={favoritesCount > 0 ? "var(--danger)" : "currentColor"} 
                strokeWidth="2" 
                strokeLinecap="round" 
                strokeLinejoin="round"
              >
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
              </svg>
              {favoritesCount > 0 && (
                <span className="favorites-badge">{favoritesCount}</span>
              )}
            </button>

            {/* Cart Icon */}
            <button 
              onClick={onCartClick} 
              className={`cart-toggle-btn ${isBadgeBouncing ? 'bounce-active' : ''}`} 
              aria-label="Savatni ochish"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="9" cy="21" r="1"></circle>
                <circle cx="20" cy="21" r="1"></circle>
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
              </svg>
              {cartItemsCount > 0 && (
                <span className="cart-badge">{cartItemsCount}</span>
              )}
            </button>

            {/* Mobile Menu Hamburger */}
            <button 
              className={`mobile-menu-btn ${mobileMenuOpen ? 'open' : ''}`} 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Menyuni ochish/yopish"
            >
              <span></span>
              <span></span>
              <span></span>
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Nav Links Row (Desktop Only) */}
      <div className="navbar-bottom">
        <div className="navbar-container">
          {/* Desktop Nav Links */}
          <ul className="nav-links">
            <li><a href="#bosh-sahifa" onClick={(e) => handleNavClick(e, 'bosh-sahifa')}>Bosh sahifa</a></li>
            <li><a href="#katalog" onClick={(e) => handleNavClick(e, 'katalog')}>Katalog</a></li>
            <li><a href="#xizmatlar" onClick={(e) => handleNavClick(e, 'xizmatlar')}>Xizmatlar</a></li>
            <li><a href="#portfolio" onClick={(e) => handleNavClick(e, 'portfolio')}>Loyihalar</a></li>
            <li><a href="#nega-biz" onClick={(e) => handleNavClick(e, 'nega-biz')}>Nega biz</a></li>
            <li><a href="#sharhlar" onClick={(e) => handleNavClick(e, 'sharhlar')}>Sharhlar</a></li>
            <li><a href="#boglanish" onClick={(e) => handleNavClick(e, 'boglanish')}>Bog'lanish</a></li>
          </ul>
        </div>
      </div>

      {/* Mobile Nav Drawer */}
      <div className={`mobile-nav ${mobileMenuOpen ? 'active' : ''}`}>
        <ul className="mobile-nav-links">
          <li><a href="#bosh-sahifa" onClick={(e) => handleNavClick(e, 'bosh-sahifa')}>Bosh sahifa</a></li>
          <li><a href="#katalog" onClick={(e) => handleNavClick(e, 'katalog')}>Katalog</a></li>
          <li><a href="#xizmatlar" onClick={(e) => handleNavClick(e, 'xizmatlar')}>Xizmatlar</a></li>
          <li><a href="#portfolio" onClick={(e) => handleNavClick(e, 'portfolio')}>Loyihalar</a></li>
          <li><a href="#nega-biz" onClick={(e) => handleNavClick(e, 'nega-biz')}>Nega biz</a></li>
          <li><a href="#sharhlar" onClick={(e) => handleNavClick(e, 'sharhlar')}>Sharhlar</a></li>
          <li><a href="#boglanish" onClick={(e) => handleNavClick(e, 'boglanish')}>Bog'lanish</a></li>
        </ul>
        <div className="mobile-search-wrapper">
          <input 
            type="text" 
            placeholder="Katalogdan qidirish..." 
            value={searchQuery}
            onChange={handleSearchChange}
          />
        </div>
      </div>
    </nav>
  );
};
