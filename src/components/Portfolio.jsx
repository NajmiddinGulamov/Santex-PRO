import React from 'react';
import { PROJECTS } from '../data';

export const Portfolio = () => {
  const renderProjectArtwork = (id) => {
    const strokeColor = "var(--accent, #f97316)";
    const mainColor = "var(--text-h, #0f172a)";
    const pipeColor = "var(--primary, #2563eb)";
    
    switch(id) {
      case 'pr1': // Yunusobod apartment
        return (
          <svg viewBox="0 0 200 150" fill="none" xmlns="http://www.w3.org/2000/svg" className="portfolio-svg">
            <rect width="200" height="150" rx="10" fill="var(--bg-tertiary)" />
            {/* Apartment layout blueprint */}
            <path d="M20 20 H180 V130 H20 Z" stroke="var(--border-color)" strokeWidth="2" strokeDasharray="4 4" />
            <path d="M100 20 V130 M20 75 H180" stroke="var(--border-color)" strokeWidth="1.5" strokeDasharray="4 4" />
            {/* Toilet & Dush fixtures blueprint */}
            <rect x="35" y="35" width="30" height="30" rx="4" stroke={mainColor} strokeWidth="2" fill="none" />
            <circle cx="50" cy="50" r="10" stroke={mainColor} strokeWidth="1.5" />
            {/* Water lines */}
            <path d="M20 55 H130 V110 H180" stroke={pipeColor} strokeWidth="4" strokeLinecap="round" />
            <path d="M20 62 H122 V118 H180" stroke={strokeColor} strokeWidth="3" strokeLinecap="round" />
            {/* Shower icon outline */}
            <path d="M145 35 H165 V55" stroke={mainColor} strokeWidth="2" />
            <circle cx="145" cy="45" r="4" fill={strokeColor} />
          </svg>
        );
      case 'pr2': // Underfloor heating
        return (
          <svg viewBox="0 0 200 150" fill="none" xmlns="http://www.w3.org/2000/svg" className="portfolio-svg">
            <rect width="200" height="150" rx="10" fill="var(--bg-tertiary)" />
            {/* Heating snake grid pipe */}
            <path d="M30 30 H170 V50 H30 V70 H170 V90 H30 V110 H170 V125" stroke={strokeColor} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" opacity="0.8" />
            {/* Warm water input/output boiler */}
            <rect x="25" y="115" width="20" height="25" rx="2" fill={mainColor} />
            <circle cx="35" cy="127" r="3" fill="#10b981" />
            <line x1="30" y1="120" x2="30" y2="130" stroke="#fff" strokeWidth="2" />
          </svg>
        );
      case 'pr3': // Sewer risers
        return (
          <svg viewBox="0 0 200 150" fill="none" xmlns="http://www.w3.org/2000/svg" className="portfolio-svg">
            <rect width="200" height="150" rx="10" fill="var(--bg-tertiary)" />
            {/* Vertical floor levels */}
            <line x1="15" y1="40" x2="185" y2="40" stroke="var(--border-color)" strokeWidth="1" strokeDasharray="3 3" />
            <line x1="15" y1="100" x2="185" y2="100" stroke="var(--border-color)" strokeWidth="1" strokeDasharray="3 3" />
            <text x="25" y="32" fontSize="10" fill="var(--text-muted)">3-Qavat</text>
            <text x="25" y="92" fontSize="10" fill="var(--text-muted)">2-Qavat</text>
            {/* Thick sewage pipe */}
            <rect x="95" y="10" width="22" height="130" rx="3" fill={mainColor} />
            {/* Brand joint rings */}
            <rect x="92" y="35" width="28" height="6" fill={strokeColor} />
            <rect x="92" y="95" width="28" height="6" fill={strokeColor} />
            {/* Branches */}
            <path d="M117 50 L145 70" stroke={mainColor} strokeWidth="8" strokeLinecap="round" />
            <path d="M95 105 L65 120" stroke={mainColor} strokeWidth="8" strokeLinecap="round" />
          </svg>
        );
      default:
        return null;
    }
  };

  return (
    <section id="portfolio" className="portfolio-section">
      <div className="section-header">
        <span className="section-subtitle">Bizning ishlarimiz</span>
        <h2 className="section-title">Bajarilgan Loyihalardan Namunalar</h2>
        <div className="section-divider"></div>
        <p className="section-description">
          Ustalarimiz tomonidan muvaffaqiyatli topshirilgan so'nggi yirik montaj va ta'mirlash ishlari tafsilotlari.
        </p>
      </div>

      <div className="portfolio-grid">
        {PROJECTS.map(project => (
          <div key={project.id} className="portfolio-card">
            <div className="portfolio-visual-wrapper">
              {renderProjectArtwork(project.id)}
              <span className="portfolio-tag-badge">{project.tag}</span>
            </div>
            
            <div className="portfolio-body">
              <h3 className="portfolio-title">{project.title}</h3>
              <p className="portfolio-desc">{project.desc}</p>
              
              <div className="portfolio-meta-footer">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{marginRight: '6px', flexShrink: 0}}>
                  <circle cx="12" cy="12" r="10"></circle>
                  <polyline points="12 6 12 12 16 14"></polyline>
                </svg>
                <span className="portfolio-specs">{project.specs}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
