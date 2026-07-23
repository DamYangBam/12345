import React from 'react';
import { ArrowDownRight, Compass, Leaf, ShieldCheck, Sun } from 'lucide-react';
import heroImage from '../assets/images/damyang_hero_window_1784769920763.jpg';

interface HeroSectionProps {
  onExploreClick: () => void;
  onDiyClick: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onExploreClick,
  onDiyClick,
}) => {
  return (
    <section className="relative pt-28 pb-20 md:pt-36 md:pb-28 overflow-hidden bg-[#F8F6F1]">
      {/* Background Soft Ambient Light */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#DDE3C7]/30 rounded-full blur-3xl pointer-events-none -z-0 transform translate-x-1/3 -translate-y-1/3" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#E7DED2]/40 rounded-full blur-3xl pointer-events-none -z-0 transform -translate-x-1/3 translate-y-1/3" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Text Content - Left Side */}
          <div className="lg:col-span-6 space-y-8 text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/80 border border-[#E7DED2] text-xs font-pretendard tracking-wider text-[#666666] shadow-2xs">
              <Sun className="w-3.5 h-3.5 text-[#BDC28A]" />
              <span>Damyang Botanical Lifestyle & Space</span>
            </div>

            <div className="space-y-4">
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif-kr font-light leading-tight text-[#222222] tracking-tight">
                당신만의 작은 <br />
                <span className="font-cormorant italic font-normal text-[#8D935A] pr-2">
                  Damyang Bamboo
                </span> 
                숲을 시작하세요.
              </h1>
              <p className="text-sm sm:text-base text-[#666666] font-pretendard font-light leading-relaxed max-w-xl">
                담양의 대나무를 단순히 판매하는 것이 아니라, 누구나 일상 속에서 자신만의 작은 대나무숲을 가꿀 수 있도록 돕습니다. 
                자연을 키우고, 탄소를 줄이며, 나만의 차분한 쉼을 가꾸는 슬로 라이프스타일 경험을 선사합니다.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                onClick={onExploreClick}
                className="group inline-flex items-center gap-3 px-7 py-3.5 rounded-full bg-[#BDC28A] text-white font-pretendard text-xs tracking-wider hover:bg-[#A8AD73] transition-all duration-300 shadow-sm hover:shadow-md cursor-pointer"
              >
                <span>지금 둘러보기</span>
                <ArrowDownRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:translate-y-1" />
              </button>

              <button
                onClick={onDiyClick}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-white text-[#444444] border border-[#E7DED2] hover:border-[#BDC28A] font-pretendard text-xs tracking-wider transition-all duration-300 shadow-2xs cursor-pointer"
              >
                <Compass className="w-4 h-4 text-[#BDC28A]" />
                <span>나만의 대나무숲 DIY 키트</span>
              </button>
            </div>

            {/* Quick Highlights Bar */}
            <div className="pt-8 border-t border-[#E7DED2]/80 grid grid-cols-2 sm:grid-cols-3 gap-4 text-left">
              <div className="flex items-center gap-2.5">
                <div className="w-7 h-7 rounded-full bg-[#DDE3C7]/50 flex items-center justify-center shrink-0">
                  <Leaf className="w-3.5 h-3.5 text-[#8D935A]" />
                </div>
                <div>
                  <div className="text-xs font-semibold text-[#333333]">담양 조직배양</div>
                  <div className="text-[11px] text-[#777777]">100% 국내 생산 무병묘</div>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <div className="w-7 h-7 rounded-full bg-[#DDE3C7]/50 flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#8D935A]" />
                </div>
                <div>
                  <div className="text-xs font-semibold text-[#333333]">생분해 친환경</div>
                  <div className="text-[11px] text-[#777777]">플라스틱 0% 바이오 소재</div>
                </div>
              </div>

              <div className="col-span-2 sm:col-span-1 flex items-center gap-2.5">
                <div className="w-7 h-7 rounded-full bg-[#DDE3C7]/50 flex items-center justify-center shrink-0">
                  <Sun className="w-3.5 h-3.5 text-[#8D935A]" />
                </div>
                <div>
                  <div className="text-xs font-semibold text-[#333333]">탄소중립 실천</div>
                  <div className="text-[11px] text-[#777777]">연간 12kg+ CO2 흡수</div>
                </div>
              </div>
            </div>

          </div>

          {/* Provence Window Storeframe Visual - Right Side */}
          <div className="lg:col-span-6 relative">
            {/* French Provence Moulding Frame */}
            <div className="relative mx-auto max-w-md lg:max-w-none p-3 sm:p-4 bg-white rounded-2xl provence-moulding shadow-xl">
              <div className="relative aspect-[4/3] rounded-xl overflow-hidden group">
                <img
                  src={heroImage}
                  alt="담양밤부 프랑스 프로방스 감성 식물관 쇼윈도"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-60" />
                
                {/* Floating Aesthetic Badge */}
                <div className="absolute bottom-4 left-4 right-4 p-4 rounded-xl bg-white/90 backdrop-blur-md border border-[#E7DED2] flex items-center justify-between text-left">
                  <div>
                    <span className="text-[10px] font-pretendard tracking-widest text-[#888888] uppercase block">
                      Damyang Flagship Space
                    </span>
                    <span className="text-xs font-serif-kr font-medium text-[#222222]">
                      프랑스 프로방스 양식의 따스한 햇살 식물샵
                    </span>
                  </div>
                  <span className="text-[11px] font-cormorant italic text-[#8D935A] bg-[#DDE3C7]/40 px-2.5 py-1 rounded-md">
                    Est. Damyang
                  </span>
                </div>
              </div>
            </div>

            {/* Decorative Quote Pill */}
            <div className="hidden sm:flex absolute -bottom-6 -left-6 bg-[#F8F6F1] border border-[#E7DED2] p-4 rounded-xl shadow-md max-w-xs text-left space-y-1">
              <span className="text-[11px] font-serif-kr italic text-[#8D935A] block">
                "작은 대나무가 만드는 큰 쉼"
              </span>
              <p className="text-[11px] text-[#666666] font-light leading-snug">
                담양의 바람과 햇살을 그대로 품은 실내 대나무 오아시스
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
