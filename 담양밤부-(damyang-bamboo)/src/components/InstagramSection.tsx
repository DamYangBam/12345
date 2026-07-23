import React, { useState } from 'react';
import { INSTAGRAM_POSTS } from '../data/instagram';
import { InstagramPost } from '../types';
import { Heart, MessageCircle, X, ExternalLink } from 'lucide-react';

export const InstagramSection: React.FC = () => {
  const [selectedPost, setSelectedPost] = useState<InstagramPost | null>(null);

  return (
    <section className="py-24 bg-[#F8F6F1] border-t border-[#E7DED2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-16">
          <span className="text-xs font-cormorant tracking-[0.3em] uppercase text-[#8D935A]">
            @damyang_bamboo
          </span>
          <h2 className="text-2xl sm:text-3xl font-serif-kr font-light text-[#222222] tracking-tight">
            인스타그램 갤러리
          </h2>
          <div className="w-10 h-[1px] bg-[#BDC28A] mx-auto my-2" />
          <p className="text-xs text-[#666666] font-light">
            #담양밤부 #나만의대나무숲 #담양대나무화분 태그로 일상을 공유해보세요.
          </p>
        </div>

        {/* 6-grid square gallery */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {INSTAGRAM_POSTS.map((post) => (
            <div
              key={post.id}
              onClick={() => setSelectedPost(post)}
              className="group relative aspect-square rounded-xl overflow-hidden bg-white p-1 provence-border cursor-pointer"
            >
              <img
                src={post.imageUrl}
                alt={post.caption}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover rounded-lg transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-1 rounded-lg bg-black/40 backdrop-blur-2xs opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center text-white gap-3 text-xs font-pretendard">
                <div className="flex items-center gap-1">
                  <Heart className="w-3.5 h-3.5 fill-current" />
                  <span>{post.likes}</span>
                </div>
                <div className="flex items-center gap-1">
                  <MessageCircle className="w-3.5 h-3.5 fill-current" />
                  <span>{post.comments}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Lightbox Modal */}
      {selectedPost && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs animate-fadeIn">
          <div className="relative w-full max-w-lg bg-white rounded-2xl p-6 provence-border space-y-4 text-left shadow-2xl">
            <button
              onClick={() => setSelectedPost(null)}
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-[#F8F6F1] text-[#444444] flex items-center justify-center hover:bg-[#E7DED2]"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="aspect-square rounded-xl overflow-hidden bg-[#F8F6F1]">
              <img
                src={selectedPost.imageUrl}
                alt={selectedPost.caption}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs text-[#888888]">
                <span className="font-cormorant font-bold text-[#8D935A]">@damyang_bamboo</span>
                <span>{selectedPost.date}</span>
              </div>
              <p className="text-xs text-[#444444] font-light leading-relaxed">
                {selectedPost.caption}
              </p>
            </div>

            <div className="pt-2 border-t border-[#E7DED2] flex items-center justify-between text-xs text-[#666666]">
              <div className="flex items-center gap-4">
                <span className="flex items-center gap-1 text-[#8D935A]">
                  <Heart className="w-4 h-4 fill-current" /> {selectedPost.likes}
                </span>
                <span className="flex items-center gap-1">
                  <MessageCircle className="w-4 h-4" /> {selectedPost.comments}
                </span>
              </div>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-[#8D935A] hover:underline"
              >
                <span>인스타그램에서 보기</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>

          </div>
        </div>
      )}
    </section>
  );
};
