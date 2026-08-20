import React from 'react';

export const Hero = () => {
  const scrollToSection = (e, targetId) => {
    e.preventDefault();
    const targetElement = document.getElementById(targetId);
    if (targetElement) {
      const offset = 80;
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <header id="bosh-sahifa" className="hero-section">
      <div className="hero-overlay"></div>
      <div className="hero-content">
        <span className="hero-subtitle">Professional Santexnika Xizmatlari & Mahsulotlar</span>
        <h1 className="hero-title">
          Uyingiz uchun <span className="text-gradient">Sifatli Santexnika</span> va Ustalar Xizmati
        </h1>
        <p className="hero-desc">
          Eng yaxshi ishlab chiqaruvchilarning kafolatlangan santexnika mahsulotlarini hamyonbop narxlarda xarid qiling hamda professional ustalarimiz tomonidan 1 yillik rasmiy kafolat bilan o'rnating.
        </p>
        
        <div className="hero-ctas">
          <a href="#katalog" onClick={(e) => scrollToSection(e, 'katalog')} className="btn btn-primary btn-lg">
            Katalogni ko'rish
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="btn-icon">
              <line x1="5" y1="12" x2="19" y2="12"></line>
              <polyline points="12 5 19 12 12 19"></polyline>
            </svg>
          </a>
          <a href="#boglanish" onClick={(e) => scrollToSection(e, 'boglanish')} className="btn btn-outline btn-lg">
            Konsultatsiya olish
          </a>
        </div>

        {/* Floating Trust Metrics */}
        <div className="hero-stats">
          <div className="stat-card">
            <div className="stat-icon-wrapper">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                <polyline points="22 4 12 14.01 9 11.01"></polyline>
              </svg>
            </div>
            <div className="stat-info">
              <span className="stat-number">10+ yil</span>
              <span className="stat-label">Ishonchli xizmat</span>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon-wrapper">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                <circle cx="9" cy="7" r="4"></circle>
                <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
              </svg>
            </div>
            <div className="stat-info">
              <span className="stat-number">5,000+</span>
              <span className="stat-label">Mamnun mijozlar</span>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon-wrapper">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
              </svg>
            </div>
            <div className="stat-info">
              <span className="stat-number">100%</span>
              <span className="stat-label">Sifat va kafolat</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
