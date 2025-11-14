// src/components/Reviews.jsx

import React, { useState, useRef } from 'react';
import ReviewForm from './ReviewForm';
import './Reviews.css';

// === Баштапкы пикирлердин маалыматтары ===
// Эми баарынын сүрөтү бирдей
const initialReviewsData = [
 {
    id: 1,
    author: 'Айгерим Султанова',
    photo: '/images/default-avatar.jpg',
    text: 'Огромная благодарность врачам клиники! Онлайн-консультация была очень удобной и качественной.',
    rating: 5,
  },

  // --- 2-пикир ---
  {
    id: 2,
    author: 'Урмат Исаков',
    photo: '/images/default-avatar.jpg',
    text: 'Находясь за границей, я был очень рад получить консультацию от кыргызстанских врачей. Большое спасибо сервису Telemedicina!',
    rating: 5,
  },

  // --- 3-пикир ---
  {
    id: 3,
    author: 'Жазгуль Асанова',
    photo: '/images/default-avatar.jpg',
    text: 'Нужно было срочно получить консультацию по поводу здоровья моего ребенка. Рекомендации врача очень помогли.',
    rating: 4,
  },
];

const Reviews = () => {
  const scrollContainerRef = useRef(null);
  const [isFormVisible, setIsFormVisible] = useState(false);
  const [reviews, setReviews] = useState(initialReviewsData);

  // Слайдерди жылдыруу функциясы
  const scroll = (direction) => {
    if (scrollContainerRef.current) {
      const scrollAmount = 350;
      scrollContainerRef.current.scrollBy({
        left: direction === 'next' ? scrollAmount : -scrollAmount,
        behavior: 'smooth',
      });
    }
  };
  
  // Жаңы пикирди кабыл алуу функциясы
  const handleReviewSubmit = (newReview) => {
    const reviewWithId = { 
      ...newReview, 
      id: Date.now(), 
      photo: '/images/default-avatar.jpg' // Ар бир жаңы пикирге ушул сүрөт коюлат
    };
    setReviews([reviewWithId, ...reviews]);
    setIsFormVisible(false); // Форманы жабуу
  };

  // Пикирди өчүрүү функциясы
  const handleDeleteReview = (reviewId) => {
    if (window.confirm('Вы уверены, что хотите удалить этот отзыв?')) {
      setReviews(reviews.filter(review => review.id !== reviewId));
    }
  };

  return (
    <section className="reviews-section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Что говорят наши пациенты</h2>
          <p className="section-subtitle">
            Мы гордимся высоким уровнем доверия и положительными отзывами
          </p>
        </div>

        <div className="reviews-slider-wrapper">
          <button className="scroll-btn prev" onClick={() => scroll('prev')}>‹</button>
          
          <div className="reviews-scroll-container" ref={scrollContainerRef}>
            <div className="reviews-row">
              {reviews.map((review) => (
                <div key={review.id} className="review-card">
                  <button 
                    className="delete-btn" 
                    onClick={() => handleDeleteReview(review.id)}
                    title="Удалить отзыв"
                  >
                    ×
                  </button>
                  
                  <div className="review-header">
                    <img src={review.photo} alt="Отзыв" className="author-photo" />
                    <span className="author-name">{review.author}</span>
                  </div>
                  <p className="review-text">"{review.text}"</p>
                  <div className="review-rating">
                    {'★'.repeat(review.rating)}
                    {'☆'.repeat(5 - review.rating)}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button className="scroll-btn next" onClick={() => scroll('next')}>›</button>
        </div>
        
        <div className="add-review-wrapper">
          {isFormVisible ? (
            <button 
              className="toggle-form-btn active"
              onClick={() => setIsFormVisible(false)}
            >
              Скрыть форму
            </button>
          ) : (
            <button 
              className="toggle-form-btn"
              onClick={() => setIsFormVisible(true)}
            >
              Оставить свой отзыв
            </button>
          )}
        </div>

        {isFormVisible && <ReviewForm onReviewSubmit={handleReviewSubmit} />}
      </div>
    </section>
  );
};

export default Reviews;