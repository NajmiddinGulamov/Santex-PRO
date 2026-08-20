import React, { useState } from 'react';
import { FAQS } from '../data';

export const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFAQ = (id) => {
    if (activeIndex === id) {
      setActiveIndex(null);
    } else {
      setActiveIndex(id);
    }
  };

  return (
    <section id="faq" className="faq-section">
      <div className="section-header">
        <span className="section-subtitle">Tez-tez so'raladigan savollar</span>
        <h2 className="section-title">Savollaringiz Bormi? Javob Beramiz</h2>
        <div className="section-divider"></div>
        <p className="section-description">
          Santexnika xizmatlarimiz, kafolat shartlari va do'konimiz faoliyatiga oid eng ko'p so'raladigan savollarga javoblar.
        </p>
      </div>

      <div className="faq-container">
        {Object.values(FAQS).map(faq => {
          const isOpen = activeIndex === faq.id;
          return (
            <div key={faq.id} className={`faq-item ${isOpen ? 'open' : ''}`}>
              <button 
                className="faq-question-btn" 
                onClick={() => toggleFAQ(faq.id)}
                aria-expanded={isOpen}
              >
                <span className="faq-question">{faq.question}</span>
                <span className="faq-icon-wrapper">
                  <svg 
                    width="18" 
                    height="18" 
                    viewBox="0 0 24 24" 
                    fill="none" 
                    stroke="currentColor" 
                    strokeWidth="2.5" 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                    className="faq-arrow"
                  >
                    <polyline points="6 9 12 15 18 9"></polyline>
                  </svg>
                </span>
              </button>
              
              <div className="faq-answer-wrapper">
                <div className="faq-answer">
                  <p>{faq.answer}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
