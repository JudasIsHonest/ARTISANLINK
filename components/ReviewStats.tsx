import React from 'react';
import { RatingBreakdown } from '../types';

interface ReviewStatsProps {
    rating: number;
    reviewCount: number;
    ratingBreakdown: RatingBreakdown;
}

const ReviewStats: React.FC<ReviewStatsProps> = ({ rating, reviewCount, ratingBreakdown }) => {

  // FIX: Cast `count` to a number, as Object.values() can return `unknown` which cannot be used in arithmetic operations.
  const totalReviews = Object.values(ratingBreakdown).reduce((sum, count) => sum + Number(count), 0);

  return (
    <div className="flex flex-wrap items-center gap-x-8 gap-y-6">
      <div className="flex flex-col gap-2">
        <p className="text-4xl font-black leading-tight tracking-[-0.033em] text-black dark:text-white">{rating.toFixed(1)}</p>
        <div className="flex gap-0.5">
          {[...Array(5)].map((_, i) => (
             <span key={i} className={`material-symbols-outlined !text-xl ${i < Math.round(rating) ? 'text-amber-400' : 'text-gray-300 dark:text-gray-600'}`} style={{fontVariationSettings: "'FILL' 1"}}>star</span>
          ))}
        </div>
        <p className="text-sm font-normal leading-normal text-slate-500 dark:text-gray-400">Based on {reviewCount} reviews</p>
      </div>
      <div className="grid min-w-[200px] max-w-[400px] flex-1 grid-cols-[20px_1fr_40px] items-center gap-y-3">
        {Object.entries(ratingBreakdown)
          .sort((a, b) => Number(b[0]) - Number(a[0]))
          .map(([star, count]) => {
          // FIX: Cast `count` to a number, as the value from Object.entries() can be of type `unknown` and is not suitable for arithmetic operations.
          const percentage = totalReviews > 0 ? (Number(count) / totalReviews) * 100 : 0;
          return (
            <React.Fragment key={star}>
              <p className="text-sm font-normal leading-normal text-black dark:text-white">{star}</p>
              <div className="flex h-2 flex-1 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">
                <div className="rounded-full bg-primary" style={{ width: `${percentage}%` }}></div>
              </div>
              <p className="text-sm font-normal leading-normal text-right text-slate-500 dark:text-gray-400">{Math.round(percentage)}%</p>
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
};

export default ReviewStats;