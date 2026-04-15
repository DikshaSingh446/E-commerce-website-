import React from 'react';
import { Star, StarHalf } from 'lucide-react';

const Rating = ({ value, text }) => {
  return (
    <div className="flex items-center gap-1 my-2">
      {[1, 2, 3, 4, 5].map((index) => (
        <span key={index} className="text-yellow-500">
          {value >= index ? (
            <Star size={16} fill="currentColor" />
          ) : value >= index - 0.5 ? (
            <StarHalf size={16} fill="currentColor" />
          ) : (
            <Star size={16} />
          )}
        </span>
      ))}
      <span className="text-xs text-blue-500 ml-1 font-medium underline cursor-pointer">{text}</span>
    </div>
  );
};

export default Rating;