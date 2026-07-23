import React, { useState } from 'react';
import { REVIEWS } from '../data/reviews';
import { Star, ThumbsUp, Heart, CheckCircle2, MessageSquare } from 'lucide-react';

export const CustomerReviewSection: React.FC = () => {
  const [reviewsState, setReviewsState] = useState(REVIEWS);

  const handleLike = (id: string) => {
    setReviewsState((prev) =>
      prev.map((r) => (r.id === id ? { ...r, likes: r.likes + 1 } : r))
    );
  };

  return (
    <section id="reviews" className="py-24 bg-white border-t border-[#E7DED2]/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-16">
          <span className="text-xs font-cormorant tracking-[0.3em] uppercase text-[#8D935A]">
            Real Customer Journal
          </span>
          <h2 className="text-2xl sm:text-3xl font-serif-kr font-light text-[#222222] tracking-tight">
            공간을 채운 사람들의 이야기
          </h2>
          <div className="w-10 h-[1px] bg-[#BDC28A] mx-auto my-2" />
          <p className="text-xs sm:text-sm text-[#666666] font-light leading-relaxed">
            담양밤부와 함께 자신만의 작은 대나무숲을 가꾸어가고 있는 <br className="hidden sm:inline" />
            고객님들의 솔직한 후기와 감성 사진입니다.
          </p>
        </div>

        {/* Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviewsState.map((review) => (
            <div
              key={review.id}
              className="bg-[#F8F6F1] rounded-2xl provence-border p-6 flex flex-col justify-between hover:shadow-md transition-all text-left space-y-6"
            >
              <div className="space-y-4">
                {/* Photo Header */}
                <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-white">
                  <img
                    src={review.image}
                    alt={review.productName}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute top-2.5 left-2.5 bg-white/95 backdrop-blur-2xs text-[#8D935A] text-[9px] font-pretendard px-2.5 py-1 rounded-full border border-[#E7DED2] flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3 text-[#8D935A]" />
                    <span>{review.tag}</span>
                  </span>
                </div>

                {/* Rating & Author */}
                <div className="flex items-center justify-between text-xs text-[#777777]">
                  <div className="flex items-center gap-1 text-[#8D935A]">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-current" />
                    ))}
                  </div>
                  <span className="text-[11px] font-light">{review.date}</span>
                </div>

                {/* Comment */}
                <p className="text-xs text-[#444444] font-light leading-relaxed italic">
                  "{review.comment}"
                </p>
              </div>

              {/* Author Footer */}
              <div className="pt-4 border-t border-[#E7DED2]/80 flex items-center justify-between text-xs">
                <div>
                  <span className="font-medium text-[#222222] block">{review.author}</span>
                  <span className="text-[10px] text-[#888888] font-light">
                    {review.location} · {review.productName}
                  </span>
                </div>

                <button
                  onClick={() => handleLike(review.id)}
                  className="flex items-center gap-1.5 text-xs text-[#888888] hover:text-[#8D935A] bg-white border border-[#E7DED2] px-2.5 py-1 rounded-full transition-colors cursor-pointer"
                >
                  <Heart className="w-3.5 h-3.5 text-[#BDC28A] fill-current" />
                  <span>{review.likes}</span>
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
