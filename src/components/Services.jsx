import React, { useState } from 'react';
import { SERVICES } from '../data';

export const Services = ({ onSelectService }) => {
  const [expandedCard, setExpandedCard] = useState(null);

  const toggleExpand = (id) => {
    if (expandedCard === id) {
      setExpandedCard(null);
    } else {
      setExpandedCard(id);
    }
  };

  const handleOrder = (serviceName) => {
    onSelectService(serviceName);
    const targetElement = document.getElementById('boglanish');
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

  const renderIcon = (iconName, isEmergency) => {
    const color = isEmergency ? 'var(--accent, #f97316)' : 'var(--text-h, #0f172a)';
    switch (iconName) {
      case 'wrench':
        return (
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"></path>
          </svg>
        );
      case 'git-branch': // pipeline representation
        return (
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="6" y1="3" x2="6" y2="15"></line>
            <circle cx="18" cy="6" r="3"></circle>
            <circle cx="6" cy="18" r="3"></circle>
            <path d="M18 9a9 9 0 0 1-9 9"></path>
          </svg>
        );
      case 'thermometer':
        return (
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M14 14.76V3.5a2.5 2.5 0 0 0-5 0v11.26a4.5 4.5 0 1 0 5 0z"></path>
          </svg>
        );
      case 'alert-circle':
        return (
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="red" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10"></circle>
            <line x1="12" y1="8" x2="12" y2="12"></line>
            <line x1="12" y1="16" x2="12.01" y2="16"></line>
          </svg>
        );
      default:
        return (
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10"></circle>
          </svg>
        );
    }
  };

  return (
    <section id="xizmatlar" className="services-section">
      <div className="section-header">
        <span className="section-subtitle">Kafolatlangan xizmatlar</span>
        <h2 className="section-title">Professional Santexnika Xizmatlari</h2>
        <div className="section-divider"></div>
        <p className="section-description">
          Kichik suv sizib chiqishidan tortib, butun boshli uylarning isitish va oqova suv tizimlarini montaj qilishgacha bo'lgan ishlarni professionallarga topshiring.
        </p>
      </div>

      <div className="services-grid">
        {SERVICES.map(service => {
          const isExpanded = expandedCard === service.id;
          return (
            <div 
              key={service.id} 
              className={`service-card ${service.isEmergency ? 'emergency-card' : ''} ${isExpanded ? 'expanded' : ''}`}
            >
              {service.isEmergency && (
                <div className="emergency-badge">
                  <span className="pulse-dot"></span>
                  24/7 Tezkor Yordam
                </div>
              )}
              
              <div className="service-card-header">
                <div className="service-icon-container">
                  {renderIcon(service.icon, service.isEmergency)}
                </div>
                <div className="service-header-text">
                  <h3 className="service-title">{service.name}</h3>
                  <span className="service-price">{service.price}</span>
                </div>
              </div>

              <div className="service-card-body">
                <p className="service-desc">{service.desc}</p>
                
                {/* Accordion expand detail */}
                <div className="service-extra-details">
                  <p>{service.details}</p>
                  <ul className="service-features-list">
                    <li>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12"></polyline>
                      </svg>
                      Bepul maslahat va diagnostika
                    </li>
                    <li>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12"></polyline>
                      </svg>
                      Rasmiy 1 yillik ish kafolati
                    </li>
                    <li>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12"></polyline>
                      </svg>
                      Sertifikatlangan asbob-uskunalar
                    </li>
                  </ul>
                </div>
              </div>

              <div className="service-card-footer">
                <button 
                  className="btn btn-sm btn-text" 
                  onClick={() => toggleExpand(service.id)}
                >
                  {isExpanded ? "Yashirish" : "Batafsil ma'lumot"}
                  <svg 
                    width="16" 
                    height="16" 
                    viewBox="0 0 24 24" 
                    fill="none" 
                    stroke="currentColor" 
                    strokeWidth="2" 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                    className={`dropdown-chevron ${isExpanded ? 'open' : ''}`}
                  >
                    <polyline points="6 9 12 15 18 9"></polyline>
                  </svg>
                </button>
                <button 
                  className={`btn btn-sm ${service.isEmergency ? 'btn-danger' : 'btn-primary'}`}
                  onClick={() => handleOrder(service.name)}
                >
                  {service.isEmergency ? "Tezkor Chaqiruv" : "Buyurtma berish"}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Emergency Alert Banner */}
      <div className="emergency-alert-banner">
        <div className="alert-content">
          <div className="alert-icon-wrapper">
            <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
            </svg>
          </div>
          <div className="alert-text">
            <h4>Favqulodda holatmi? Suv sizib chiqyaptimi?</h4>
            <p>Hech ikkilanmay qo'ng'iroq qiling. Bizning navbatchi santexnik usta 24 soat davomida aloqada.</p>
          </div>
        </div>
        <div className="alert-action">
          <a href="tel:+998901234567" className="btn btn-white btn-lg font-bold">
            +998 (90) 123-45-67
          </a>
        </div>
      </div>
    </section>
  );
};
