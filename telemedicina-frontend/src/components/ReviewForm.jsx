

import React, { useState } from 'react';
import './ReviewForm.css';

const ReviewForm = ({ onReviewSubmit }) => { 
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
    

    onReviewSubmit({ author, text, rating });


    setAuthor('');
    setText('');
    setRating(5);
    setError('');
  };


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