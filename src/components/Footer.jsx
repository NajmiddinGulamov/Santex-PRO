import React from 'react';

export const Footer = () => {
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
    <footer className="footer-section">
      <div className="footer-container">
        {/* Brand column */}
        <div className="footer-col brand-col">
          <a href="#bosh-sahifa" onClick={(e) => scrollToSection(e, 'bosh-sahifa')} className="logo">
            <svg width="32" height="32" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="50" cy="50" r="45" fill="var(--accent-bg)" stroke="var(--accent)" strokeWidth="4" />
              <path d="M50 25 C50 25 35 48 35 58 C35 67 41.7 73 50 73 C58.3 73 65 67 65 58 C65 48 50 25 50 25 Z" fill="var(--accent)" />
              <path d="M40 70 L60 50 M55 45 L65 55" stroke="var(--bg)" strokeWidth="6" strokeLinecap="round" />
            </svg>
            <span className="logo-text">SANTEX<span className="logo-accent">-PRO</span></span>
          </a>
          <p className="footer-desc">
            Sizning xonadoningizdagi barcha santexnika ehtiyojlari uchun ishonchli hamkor. Mahsulotlarni sotish va ularni yuqori sifat bilan o'rnatish.
          </p>
          <div className="social-links">
            <a href="https://t.me/username" target="_blank" rel="noreferrer" aria-label="Telegram">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="22" y1="2" x2="11" y2="13"></line>
                <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
              </svg>
            </a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
              </svg>
            </a>
            <a href="https://facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
              </svg>
            </a>
            <a href="https://youtube.com" target="_blank" rel="noreferrer" aria-label="YouTube">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"></path>
                <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon>
              </svg>
            </a>
          </div>
        </div>

        {/* Links column */}
        <div className="footer-col links-col">
          <h4>Tezkor Havolalar</h4>
          <ul>
            <li><a href="#bosh-sahifa" onClick={(e) => scrollToSection(e, 'bosh-sahifa')}>Bosh sahifa</a></li>
            <li><a href="#katalog" onClick={(e) => scrollToSection(e, 'katalog')}>Mahsulotlar katalogi</a></li>
            <li><a href="#xizmatlar" onClick={(e) => scrollToSection(e, 'xizmatlar')}>Xizmatlarimiz</a></li>
            <li><a href="#nega-biz" onClick={(e) => scrollToSection(e, 'nega-biz')}>Nega aynan biz?</a></li>
            <li><a href="#sharhlar" onClick={(e) => scrollToSection(e, 'sharhlar')}>Mijozlar fikrlari</a></li>
          </ul>
        </div>

        {/* Working Hours column */}
        <div className="footer-col hours-col">
          <h4>Ish Tartibi</h4>
          <p>Biz haftada 7 kun, dam olish kunlarisiz xizmat ko'rsatamiz.</p>
          <div className="hours-list">
            <div className="hours-row">
              <span className="days">Dushanba - Juma</span>
              <span className="time">08:00 - 20:00</span>
            </div>
            <div className="hours-row">
              <span className="days">Shanba - Yakshanba</span>
              <span className="time">09:00 - 18:00</span>
            </div>
            <div className="hours-row avariya">
              <span className="days font-bold text-gradient">Avariya xizmati</span>
              <span className="time font-bold">24 / 7</span>
            </div>
          </div>
        </div>

        {/* Support column */}
        <div className="footer-col support-col">
          <h4>Yordam va Aloqa</h4>
          <p>Har qanday savol yoki yordam bo'yicha biz bilan bog'laning:</p>
          <a href="tel:+998901234567" className="footer-phone">+998 (90) 123-45-67</a>
          <a href="mailto:info@santexpro.uz" className="footer-email">info@santexpro.uz</a>
          <p className="footer-addr">Toshkent sh., Yunusobod t., Amir Temur ko'chasi, 45-uy</p>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="footer-bottom-container">
          <p>&copy; {new Date().getFullYear()} SANTEX-PRO. Barcha huquqlar himoyalangan.</p>
          <p className="footer-author">Design and Dev with ❤️ by Antigravity</p>
        </div>
      </div>
    </footer>
  );
};
