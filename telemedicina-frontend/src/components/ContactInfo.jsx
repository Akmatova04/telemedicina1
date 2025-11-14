// src/components/ContactInfo.jsx (INSTAGRAM КОШУЛГАН ВЕРСИЯ)

import React from 'react';
import './ContactInfo.css';

const ContactInfo = () => {
  // WhatsApp номерин тазалап, эл аралык форматка келтиребиз
  const whatsappNumber = "79939647874";
  const whatsappLink = `https://wa.me/${whatsappNumber}`;

  // Instagram аккаунтуна шилтеме
  const instagramUsername = "telemedicina_kg";
  const instagramLink = `https://www.instagram.com/${instagramUsername}/`;

  return (
    <div className="contact-info-container">
      <p className="contact-intro">
        Способы связи с нами:
      </p>
      
      <div className="contact-item">
        <span className="contact-label">WHATSAPP:</span>
        <a 
          href={whatsappLink} 
          className="contact-value" 
          target="_blank" 
          rel="noopener noreferrer"
        >
          +7 993 964-78-74
        </a>
      </div>
      
     
      {/* ======================= INSTAGRAM УШУЛ ЖЕРГЕ КОШУЛДУ ======================= */}
      <div className="contact-item">
        <span className="contact-label">INSTAGRAM:</span>
        <a 
          href={instagramLink} 
          className="contact-value"
          target="_blank" // Шилтемени жаңы терезеде ачуу үчүн
          rel="noopener noreferrer" // Коопсуздук үчүн
        >
          {instagramUsername}
        </a>
      </div>
      {/* ============================================================================== */}
     
      <div className="contact-item">
        <span className="contact-label">РЕЖИМ РАБОТЫ:</span>
        <span className="contact-value">ПН–ПТ: 9:00 – 18:00</span>
      </div>
    </div>
  );
};

export default ContactInfo;