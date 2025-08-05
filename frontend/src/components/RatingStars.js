import React from 'react';
import './RatingStars.css';

const RatingStars = ({ rating }) => {
  return (
    <div className="rating-stars">
      {Array.from({ length: 5 }, (_, index) => (
        <span key={index} className={index < rating ? 'filled' : ''}>★</span>
      ))}
    </div>
  );
};

export default RatingStars;