import React from 'react';
import { ProductImage } from './ProductImage';

export const ProductDetailModal = ({ product, isOpen, onClose, onAddToCart, inCart }) => {
  if (!isOpen || !product) return null;

  const formatPrice = (price) => {
    return price.toLocaleString('ru-RU') + " UZS";
  };

  const getSpecNameUz = (key) => {
    const specNames = {
      material: 'Material',
      rang: 'Rang / Qoplama',
      kafolat: 'Kafolat muddati',
      ishlab_chiqaruvchi: 'Ishlab chiqaruvchi',
      turi: 'Turi',
      yuklama: 'Maksimal yuklama',
      o_lchami: 'O\'lchamlari',
      o_rnatish: 'O\'rnatish turi',
      balandligi: 'Balandligi',
      displey: 'Displey displeyi',
      oyna_qalinligi: 'Oyna qalinligi',
      profil: 'Profil turi',
      poddon_balandligi: 'Poddon balandligi',
      diametri: 'Quvur diametri',
      bosim: 'Ishchi bosim',
      harorat: 'Maksimal harorat',
      quvvati: 'Qozon quvvati',
      isitish_maydoni: 'Isitish maydoni',
      seksiyalar: 'Seksiyalar soni',
      issiq_tarqatish: 'Issiqlik tarqatish koeffitsiyenti',
      maks_bosim: 'Maksimal bosim'
    };
    return specNames[key] || key;
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="detail-modal" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="detail-modal-header">
          <h3>Mahsulot Tafsilotlari</h3>
          <button className="close-modal-btn" onClick={onClose} aria-label="Yopish">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>

        {/* Content */}
        <div className="detail-modal-content">
          {/* Visual Artwork */}
          <div className="detail-image-box">
            <ProductImage product={product} className="detail-image-art" svgClassName="detail-svg-art" />
          </div>

          {/* Details */}
          <div className="detail-info-box">
            <span className="detail-cat-badge">{product.category.toUpperCase()}</span>
            <h2 className="detail-title">{product.name}</h2>
            <p className="detail-desc">{product.desc}</p>

            {/* Specifications */}
            {product.specs && (
              <div className="specs-container">
                <h4>Texnik Xususiyatlari:</h4>
                <div className="specs-table">
                  {Object.entries(product.specs).map(([key, value]) => (
                    <div key={key} className="spec-row">
                      <span className="spec-name">{getSpecNameUz(key)}</span>
                      <span className="spec-value">{value}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Pricing and Action */}
            <div className="detail-price-box">
              <div className="price-details">
                <span className="price-label">Narxi:</span>
                <span className="detail-price">{formatPrice(product.price)}</span>
                {product.unit !== 'dona' && <span className="price-unit"> / {product.unit}</span>}
              </div>

              <div className="detail-actions">
                <button 
                  className={`btn ${inCart ? 'btn-success' : 'btn-primary'} btn-lg`} 
                  onClick={() => onAddToCart(product)}
                >
                  {inCart ? (
                    <>
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" style={{marginRight: '8px'}}>
                        <polyline points="20 6 9 17 4 12"></polyline>
                      </svg>
                      Savatga qo'shilgan
                    </>
                  ) : (
                    <>
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{marginRight: '8px'}}>
                        <circle cx="9" cy="21" r="1"></circle>
                        <circle cx="20" cy="21" r="1"></circle>
                        <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
                      </svg>
                      Savatga qo'shish
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
