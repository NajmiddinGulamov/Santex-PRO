import React from 'react';

export const WhyUs = () => {
  const benefits = [
    {
      id: 1,
      title: 'Tajribali Ustalar',
      desc: 'Barcha santexniklarimiz kamida 5 yillik amaliy tajribaga ega va doimiy ravishda malaka oshirib boradilar.',
      icon: (
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
          <circle cx="9" cy="7" r="4"></circle>
          <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
          <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
        </svg>
      )
    },
    {
      id: 2,
      title: 'Rasmiy Kafolat',
      desc: 'Bajarilgan barcha ishlarga va o\'rnatilgan jihozlarga 1 yildan 5 yilgacha rasmiy yozma kafolat beramiz.',
      icon: (
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
        </svg>
      )
    },
    {
      id: 3,
      title: 'Shaffof Narxlar',
      desc: 'Narxlar ish boshlanishidan oldin kelishiladi va smeta tuziladi. Yashirin yoki ortiqcha to\'lovlar mutlaqo yo\'q.',
      icon: (
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="4" width="20" height="16" rx="2" ry="2"></rect>
          <line x1="12" y1="4" x2="12" y2="20"></line>
          <line x1="2" y1="12" x2="22" y2="12"></line>
        </svg>
      )
    },
    {
      id: 4,
      title: 'Tezkor Xizmat',
      desc: 'Toshkent shahri va Toshkent viloyati bo\'ylab buyurtmalar tez fursatda bajariladi. Favqulodda vaziyatlarda 40 daqiqada yetib boramiz.',
      icon: (
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10"></circle>
          <polyline points="12 6 12 12 16 14"></polyline>
        </svg>
      )
    }
  ];

  return (
    <section id="nega-biz" className="why-us-section">
      <div className="why-us-container">
        {/* Left Side: Stats and Info */}
        <div className="why-us-info">
          <span className="section-subtitle">Nega aynan biz?</span>
          <h2 className="section-title">Mijozlarimiz Ishonchini Oqlash Biz Uchun Muhim</h2>
          <div className="section-divider align-left"></div>
          <p className="why-us-intro">
            Biz shunchaki mahsulot sotmaymiz yoki kran o'rnatmaymiz. Biz uyingizda suv va issiqlik tizimining benuqson ishlashini, tinchligingiz va xavfsizligingizni ta'minlaymiz.
          </p>

          <div className="why-us-counters">
            <div className="counter-box">
              <span className="counter-number">98%</span>
              <span className="counter-label">Ijobiy sharhlar</span>
            </div>
            <div className="counter-box">
              <span className="counter-number">10k+</span>
              <span className="counter-label">Bajarilgan ishlar</span>
            </div>
            <div className="counter-box">
              <span className="counter-number">15+</span>
              <span className="counter-label">Professional ustalar</span>
            </div>
          </div>
        </div>

        {/* Right Side: Benefits Grid */}
        <div className="benefits-grid">
          {benefits.map(benefit => (
            <div key={benefit.id} className="benefit-card">
              <div className="benefit-icon-wrapper">
                {benefit.icon}
              </div>
              <h3 className="benefit-title">{benefit.title}</h3>
              <p className="benefit-desc">{benefit.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
