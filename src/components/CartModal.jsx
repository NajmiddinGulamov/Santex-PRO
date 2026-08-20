import React, { useState } from 'react';
import { ProductImage } from './ProductImage';

export const CartModal = ({ 
  isOpen, 
  onClose, 
  cartItems, 
  onUpdateQty, 
  onRemoveItem, 
  onClearCart,
  showToast
}) => {
  const [userName, setUserName] = useState('');
  const [userPhone, setUserPhone] = useState('');
  const [checkoutSuccess, setCheckoutSuccess] = useState(false);

  if (!isOpen) return null;

  const formatPrice = (price) => {
    return price.toLocaleString('ru-RU') + " UZS";
  };

  const getCartTotal = () => {
    return cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const handleCheckout = (platform) => {
    if (!userName.trim() || !userPhone.trim()) {
      alert("Iltimos, ismingiz va telefon raqamingizni kiriting.");
      return;
    }

    const totalSum = getCartTotal();
    let orderDetailsText = `🛒 *Yangi Buyurtma (SANTEX-PRO)*\n\n`;
    orderDetailsText += `👤 *Mijoz:* ${userName.trim()}\n`;
    orderDetailsText += `📞 *Telefon:* ${userPhone.trim()}\n\n`;
    orderDetailsText += `📦 *Mahsulotlar:* \n`;

    cartItems.forEach((item, index) => {
      orderDetailsText += `${index + 1}. ${item.name} - ${item.quantity} ${item.unit} x ${formatPrice(item.price)} = ${formatPrice(item.price * item.quantity)}\n`;
    });

    orderDetailsText += `\n💰 *Umumiy summa:* ${formatPrice(totalSum)}`;

    const encodedText = encodeURIComponent(orderDetailsText);
    let url = '';

    if (platform === 'telegram') {
      // In a real setup, you could send to a bot or redirect to user's chat.
      // Redirecting to username or direct phone API.
      url = `https://t.me/share/url?url=${encodeURIComponent(window.location.origin)}&text=${encodedText}`;
    } else if (platform === 'whatsapp') {
      url = `https://wa.me/998901234567?text=${encodedText}`;
    }

    window.open(url, '_blank');
    
    if (showToast) {
      showToast("Buyurtmangiz operatorga yo'naltirilmoqda!", "success");
    }
    
    // Simulate successful order submission locally
    setCheckoutSuccess(true);
    setTimeout(() => {
      setCheckoutSuccess(false);
      onClearCart();
      onClose();
      setUserName('');
      setUserPhone('');
    }, 3000);
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="cart-modal" onClick={(e) => e.stopPropagation()}>
        {/* Modal Header */}
        <div className="cart-modal-header">
          <div className="header-title">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2">
              <circle cx="9" cy="21" r="1"></circle>
              <circle cx="20" cy="21" r="1"></circle>
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
            </svg>
            <h2>Savat</h2>
            {cartItems.length > 0 && <span className="cart-count-badge">{cartItems.length} xil</span>}
          </div>
          <button className="close-modal-btn" onClick={onClose} aria-label="Savatni yopish">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>

        {/* Modal Content */}
        {checkoutSuccess ? (
          <div className="checkout-success-state">
            <div className="success-icon-anim">
              <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="3">
                <polyline points="20 6 9 17 4 12"></polyline>
              </svg>
            </div>
            <h3>Rahmat! Buyurtmangiz shakllantirildi.</h3>
            <p>Operatorlarimiz 10 daqiqa ichida siz bilan bog'lanishadi.</p>
          </div>
        ) : cartItems.length === 0 ? (
          <div className="empty-cart-state">
            <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="var(--text)" strokeWidth="1.5">
              <circle cx="9" cy="21" r="1"></circle>
              <circle cx="20" cy="21" r="1"></circle>
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
            </svg>
            <h3>Savatingiz bo'sh</h3>
            <p>Katalog bo'limidan kerakli mahsulotlarni tanlab, ularni savatingizga qo'shing.</p>
            <button className="btn btn-primary btn-md" onClick={onClose}>
              Mahsulotlarni tanlash
            </button>
          </div>
        ) : (
          <div className="cart-content-wrapper">
            {/* Items List */}
            <div className="cart-items-list">
              {cartItems.map(item => (
                <div key={item.id} className="cart-item-row">
                  <div className="cart-item-img">
                    <ProductImage product={item} className="cart-item-image-art" svgClassName="cart-item-svg-art" />
                  </div>
                  <div className="cart-item-details">
                    <h4>{item.name}</h4>
                    <span className="cart-item-unit-price">{formatPrice(item.price)} / {item.unit}</span>
                    
                    <div className="cart-item-actions">
                      <div className="qty-controls">
                        <button 
                          className="qty-btn" 
                          onClick={() => onUpdateQty(item.id, item.quantity - 1)}
                          disabled={item.quantity <= 1}
                        >
                          -
                        </button>
                        <span className="qty-value">{item.quantity}</span>
                        <button 
                          className="qty-btn" 
                          onClick={() => onUpdateQty(item.id, item.quantity + 1)}
                        >
                          +
                        </button>
                      </div>
                      
                      <button className="remove-item-btn" onClick={() => onRemoveItem(item.id)}>
                        O'chirish
                      </button>
                    </div>
                  </div>
                  <div className="cart-item-total">
                    {formatPrice(item.price * item.quantity)}
                  </div>
                </div>
              ))}
            </div>

            {/* Total and Order Form */}
            <div className="cart-summary-section">
              <div className="cart-subtotal-row">
                <span>Jami summa:</span>
                <span className="total-amount">{formatPrice(getCartTotal())}</span>
              </div>

              {/* Checkout Form */}
              <div className="checkout-form-box">
                <h4>Buyurtmani rasmiylashtirish</h4>
                <div className="form-group">
                  <input 
                    type="text" 
                    placeholder="Ismingiz" 
                    value={userName} 
                    onChange={(e) => setUserName(e.target.value)} 
                    required 
                  />
                </div>
                <div className="form-group">
                  <input 
                    type="tel" 
                    placeholder="Telefon raqamingiz" 
                    value={userPhone} 
                    onChange={(e) => setUserPhone(e.target.value)} 
                    required 
                  />
                </div>

                <div className="checkout-buttons">
                  <button 
                    onClick={() => handleCheckout('telegram')} 
                    className="btn telegram-checkout-btn font-bold"
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{marginRight: '6px'}}>
                      <line x1="22" y1="2" x2="11" y2="13"></line>
                      <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
                    </svg>
                    Telegram orqali buyurtma
                  </button>
                  <button 
                    onClick={() => handleCheckout('whatsapp')} 
                    className="btn whatsapp-checkout-btn font-bold"
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{marginRight: '6px'}}>
                      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
                    </svg>
                    WhatsApp orqali buyurtma
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
