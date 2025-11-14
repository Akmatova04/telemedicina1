// src/components/ReviewForm.jsx (ОҢДОЛГОН ВЕРСИЯ)

import React, { useState } from 'react';
import './ReviewForm.css'; // Бул стилдер Reviews.css'тин ичинде, ошондуктан бул импорттун кереги жок болушу мүмкүн

const ReviewForm = ({ onReviewSubmit }) => { // <-- 1. onReviewSubmit деген prop кабыл алабыз
  const [author, setAuthor] = useState('');
  const [text, setText] = useState('');
  const [rating, setRating] = useState(5);
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!author.trim() || !text.trim()) {
      setError('Пожалуйста, заполните все поля.');
      return;
    }
    
    // 2. onReviewSubmit функциясын чакырып, ага жаңы пикирди өткөрүп беребиз
    onReviewSubmit({ author, text, rating });

    // Форманы тазалоо
    setAuthor('');
    setText('');
    setRating(5);
    setError('');
  };

  // Калган код өзгөргөн жок
  return (
    <div className="review-form-container">
      <h3>Оставить отзыв</h3>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <input 
            type="text" 
            placeholder="Ваше имя"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
          />
        </div>
        <div className="form-group">
          <textarea 
            placeholder="Ваш отзыв"
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows="4"
          ></textarea>
        </div>
        <div className="form-group rating-group">
          <span>Ваша оценка:</span>
          <div className="stars">
            {[5, 4, 3, 2, 1].map((star) => (
              <span 
                key={star}
                className={rating >= star ? 'star active' : 'star'}
                onClick={() => setRating(star)}
              >
                ★
              </span>
            ))}
          </div>
        </div>
        {error && <p className="error-message">{error}</p>}
        <button type="submit" className="submit-btn">Отправить</button>
      </form>
    </div>
  );
};

export default ReviewForm;