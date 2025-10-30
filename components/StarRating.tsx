
import React, { useState } from 'react';
import { StarIcon } from './icons/Icons';

interface StarRatingProps {
  rating: number;
  size?: string;
  interactive?: boolean;
  onRatingChange?: (rating: number) => void;
}

const StarRating: React.FC<StarRatingProps> = ({
  rating,
  size = 'w-5 h-5',
  interactive = false,
  onRatingChange,
}) => {
  const [hoverRating, setHoverRating] = useState(0);

  const handleClick = (index: number) => {
    if (interactive && onRatingChange) {
      onRatingChange(index);
    }
  };

  const handleMouseEnter = (index: number) => {
    if (interactive) {
      setHoverRating(index);
    }
  };

  const handleMouseLeave = () => {
    if (interactive) {
      setHoverRating(0);
    }
  };
  
  const displayRating = hoverRating || rating;

  return (
    <div className={`flex items-center ${interactive ? 'cursor-pointer' : ''}`} onMouseLeave={handleMouseLeave}>
      {[...Array(5)].map((_, i) => {
        const starIndex = i + 1;
        
        let fillClass = 'text-gray-300';
        if (displayRating >= starIndex) {
            fillClass = 'text-yellow-400';
        } else if (!interactive && displayRating > i && displayRating < starIndex) {
            // This logic is for displaying partial stars (for averages)
            // For simplicity in this implementation, we will just round to nearest half or full star
            // A more complex solution could use clipping paths. Let's stick to full stars for display clarity.
            // Simplified: if rating is 4.5, it will show 4 full stars. A better way is needed for floats.
            // For now, let's just color it if the rating is higher than the star's index minus one.
            if (rating > i) fillClass = 'text-yellow-400';
        }

        return (
          <button
            key={i}
            type="button"
            className={`transition-transform duration-150 ${interactive ? 'hover:scale-125' : ''}`}
            onClick={() => handleClick(starIndex)}
            onMouseEnter={() => handleMouseEnter(starIndex)}
            disabled={!interactive}
            aria-label={`Rate ${starIndex} stars`}
          >
            <StarIcon className={`${size} ${fillClass}`} />
          </button>
        );
      })}
    </div>
  );
};

export default StarRating;