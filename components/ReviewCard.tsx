
import React from 'react';
import { Review, User } from '../types';
import StarRating from './StarRating';

interface ReviewCardProps {
  review: Review;
  reviewer: User;
}

const ReviewCard: React.FC<ReviewCardProps> = ({ review, reviewer }) => {
  return (
    <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
      <div className="flex items-start">
        <img src={reviewer.avatarUrl} alt={reviewer.name} className="w-10 h-10 rounded-full mr-4" />
        <div className="flex-1">
          <div className="flex justify-between items-center">
            <div>
              <h4 className="font-bold text-gray-800">{reviewer.name}</h4>
              <p className="text-xs text-gray-500">{review.date}</p>
            </div>
            <StarRating rating={review.rating} />
          </div>
          <p className="text-gray-600 mt-2 text-sm">{review.comment}</p>
        </div>
      </div>
    </div>
  );
};

export default ReviewCard;