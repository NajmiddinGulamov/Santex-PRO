import React, { useState, useEffect } from 'react';

export const Contact = ({ serviceSelected, clearServiceSelected, showToast }) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  // Automatically update message field when a service is selected
  useEffect(() => {
    if (serviceSelected) {
      setName('');
      setPhone('');
      setMessage(`Assalomu alaykum! Men "${serviceSelected}" xizmati bo'yicha buyurtma bermoqchi edim. Iltimos, men bilan bog'laning.`);
    }
  }, [serviceSelected]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;

    // In a real application, you would send this to a backend or Telegram bot API.
    // For now, we simulate a successful submission.
    setName('');
    setPhone('');
    setMessage('');
    if (clearServiceSelected) clearServiceSelected();

    if (showToast) {
      showToast("Murojaatingiz qabul qilindi. Tez orada bog'lanamiz!", "success");
    } else {
      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
      }, 4000);
    }
  };

  return (
    <section id="boglanish" className="contact-section">
      <div className="section-header">
        <span className="section-subtitle">Aloqada bo'ling</span>
        <h2 className="section-title">Bog'lanish va Murojaat</h2>
        <div className="section-divider"></div>
        <p className="section-description">
          Savollaringiz bormi? Yoki usta chaqirmoqchisiz? Quyidagi shaklni to'ldiring, mutaxassislarimiz tez orada siz bilan bog'lanishadi.
        </p>
      </div>

      <div className="contact-container">
        {/* Contact info card & Quick links */}
        <div className="contact-info-wrapper">
          <div className="contact-details">
            <h3>Bizning Kontaktlar</h3>
            
            <div className="contact-item">
              <div className="contact-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                </svg>
              </div>
              <div className="contact-text">
                <span>Telefon raqam:</span>
                <a href="tel:+998901234567" className="contact-link">+998 (90) 123-45-67</a>
                <a href="tel:+998977654321" className="contact-link">+998 (97) 765-43-21</a>
              </div>
            </div>

            <div className="contact-item">
              <div className="contact-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                  <circle cx="12" cy="10" r="3"></circle>
                </svg>
              </div>
              <div className="contact-text">
                <span>Manzil:</span>
                <p>Toshkent shahri, Yunusobod tumani, Amir Temur ko'chasi, 45-uy</p>
              </div>
            </div>

            <div className="contact-item">
              <div className="contact-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10"></circle>
                  <polyline points="12 6 12 12 16 14"></polyline>
                </svg>
              </div>
              <div className="contact-text">
                <span>Ish vaqti:</span>
                <p>Dushanba - Yakshanba: 08:00 - 20:00</p>
                <p className="highlight-text">Avariya xizmati: 24/7 ishlaydi</p>
              </div>
            </div>
          </div>

          {/* Quick Chat Buttons */}
          <div className="quick-chat-container">
            <h3>Tezkor bog'lanish</h3>
            <p>Ijtimoiy tarmoqlar orqali operatorimiz bilan darhol bog'laning:</p>
            <div className="quick-chat-buttons">
              <a 
                href="https://t.me/username" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="chat-btn telegram-btn"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{marginRight: '8px'}}>
                  <line x1="22" y1="2" x2="11" y2="13"></line>
                  <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
                </svg>
                Telegram Chat
              </a>
              
              <a 
                href="https://wa.me/998901234567" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="chat-btn whatsapp-btn"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{marginRight: '8px'}}>
                  <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
                </svg>
                WhatsApp Chat
              </a>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="contact-form-wrapper">
          <div className="contact-form-box">
            <h3>Murojaat qoldiring</h3>
            
            {submitted && (
              <div className="success-toast">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" style={{marginRight: '8px'}}>
                  <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
                Murojaatingiz qabul qilindi. Tez orada bog'lanamiz!
              </div>
            )}

            <form onSubmit={handleSubmit} className="contact-form">
              <div className="form-group">
                <label htmlFor="user-name">Ismingiz</label>
                <input 
                  type="text" 
                  id="user-name" 
                  placeholder="Masalan: Jamshid" 
                  value={name} 
                  onChange={(e) => setName(e.target.value)} 
                  required 
                />
              </div>

              <div className="form-group">
                <label htmlFor="user-phone">Telefon raqamingiz</label>
                <input 
                  type="tel" 
                  id="user-phone" 
                  placeholder="+998 (90) 123-45-67" 
                  value={phone} 
                  onChange={(e) => setPhone(e.target.value)} 
                  required 
                />
              </div>

              <div className="form-group">
                <label htmlFor="user-message">Xabar yoki Buyurtma tavsifi</label>
                <textarea 
                  id="user-message" 
                  rows="4" 
                  placeholder="Muammo yoki kerakli mahsulot haqida yozing..." 
                  value={message} 
                  onChange={(e) => setMessage(e.target.value)}
                ></textarea>
              </div>

              <button type="submit" className="btn btn-primary btn-lg btn-block">
                Yuborish
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Map display */}
      <div className="map-wrapper">
        <h3 className="map-title">Xaritada Joylashuvimiz</h3>
        <div className="map-container">
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2996.1837699763785!2d69.27787387654763!3d41.32658149911979!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1m3!1d11985.340056157143!2d69.28!3d41.33!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1suz!2s!4v1717800000000!5m2!1suz!2s" 
            width="100%" 
            height="400" 
            style={{ border: 0, borderRadius: '12px' }} 
            allowFullScreen="" 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
            title="Google Maps Location"
          ></iframe>
        </div>
      </div>
    </section>
  );
};
