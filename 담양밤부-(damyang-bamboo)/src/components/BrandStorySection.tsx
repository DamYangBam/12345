import React from 'react';
import forestImage from '../assets/images/damyang_forest_sunlight_1784769931732.jpg';
import { Heart, Recycle, ShieldCheck, Sprout } from 'lucide-react';

export const BrandStorySection: React.FC = () => {
  return (
    <section id="brand-story" className="py-24 bg-white border-y border-[#E7DED2]/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-16">
          <span className="text-xs font-cormorant tracking-[0.3em] uppercase text-[#8D935A]">
            Brand Heritage & Story
          </span>
          <h2 className="text-2xl sm:text-3xl font-serif-kr font-light text-[#222222] tracking-tight">
            왜 담양의 대나무인가
          </h2>
          <div className="w-10 h-[1px] bg-[#BDC28A] mx-auto my-2" />
          <p className="text-xs sm:text-sm text-[#666666] font-light leading-relaxed">
            바람 소리마저 고요해지는 한국의 대나무 수도, 담양. <br className="hidden sm:inline" />
            우리는 담양의 자연을 정성스럽게 담아 당신의 공간으로 보냅니다.
          </p>
        </div>

        {/* Grid Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Image Aspect - Left */}
          <div className="lg:col-span-6">
            <div className="relative p-3 bg-[#F8F6F1] rounded-2xl provence-border">
              <div className="aspect-[4/3] rounded-xl overflow-hidden relative">
                <img
                  src={forestImage}
                  alt="담양 대나무 숲 햇살"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-white text-left">
                  <span className="text-[10px] font-cormorant uppercase tracking-widest opacity-80 block">
                    Damyang Bamboo Forest
                  </span>
                  <p className="text-xs font-serif-kr font-light">
                    담양에서 건강하게 자란 무병 조직배양 묘목
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Narrative Content - Right */}
          <div className="lg:col-span-6 space-y-8 text-left">
            <div className="space-y-4">
              <h3 className="text-xl sm:text-2xl font-serif-kr font-normal text-[#222222] leading-snug">
                조직배양으로 무병하고 단단하게 가꾼 <br />
                <span className="text-[#8D935A]">100% 국내 생산 대나무</span>
              </h3>
              <p className="text-xs sm:text-sm text-[#555555] font-light leading-relaxed">
                기존의 야생 대나무 채취 방식은 뿌리 병충해나 몸살을 겪기 쉬웠습니다. 
                담양밤부는 바이오 연구센터와 함께 최첨단 무병 조직배양 기술로 가장 건강하고 튼튼한 묘목만을 엄선합니다. 
                실내 음지에서도 몸살 없이 파릇한 빛을 유지하는 이유입니다.
              </p>
            </div>

            {/* 3 Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
              <div className="space-y-2 p-4 rounded-xl bg-[#F8F6F1]/80 border border-[#E7DED2]/80">
                <div className="flex items-center gap-2 text-[#8D935A]">
                  <Sprout className="w-4 h-4" />
                  <span className="text-xs font-medium text-[#222222]">무병 조직배양 기술</span>
                </div>
                <p className="text-[11px] text-[#666666] leading-relaxed font-light">
                  바이오 기술로 바이러스 및 병충해 염려 없는 청정 묘목만을 공급합니다.
                </p>
              </div>

              <div className="space-y-2 p-4 rounded-xl bg-[#F8F6F1]/80 border border-[#E7DED2]/80">
                <div className="flex items-center gap-2 text-[#8D935A]">
                  <ShieldCheck className="w-4 h-4" />
                  <span className="text-xs font-medium text-[#222222]">100% 담양 국내 생산</span>
                </div>
                <p className="text-[11px] text-[#666666] leading-relaxed font-light">
                  수입산 식물과 달리 담양 농가와 함께 기르고 수확하여 신선합니다.
                </p>
              </div>

              <div className="space-y-2 p-4 rounded-xl bg-[#F8F6F1]/80 border border-[#E7DED2]/80">
                <div className="flex items-center gap-2 text-[#8D935A]">
                  <Recycle className="w-4 h-4" />
                  <span className="text-xs font-medium text-[#222222]">지속가능한 순환 모델</span>
                </div>
                <p className="text-[11px] text-[#666666] leading-relaxed font-light">
                  대나무 가지와 파우더를 재활용하여 100% 생분해성 화분과 필라멘트를 제작합니다.
                </p>
              </div>

              <div className="space-y-2 p-4 rounded-xl bg-[#F8F6F1]/80 border border-[#E7DED2]/80">
                <div className="flex items-center gap-2 text-[#8D935A]">
                  <Heart className="w-4 h-4" />
                  <span className="text-xs font-medium text-[#222222]">지역 상생 브랜드</span>
                </div>
                <p className="text-[11px] text-[#666666] leading-relaxed font-light">
                  판매 수익의 일부를 담양 대나무 숲 가꾸기 및 지역 농가 일자리에 환원합니다.
                </p>
              </div>
            </div>

            <div className="pt-2 italic font-cormorant text-sm text-[#8D935A]">
              "A small green footprint that brings lasting tranquility."
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
