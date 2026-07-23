import React from 'react';
import { Sparkles, Building2, Leaf, Layers, ArrowUpRight } from 'lucide-react';
import ecoPotImg from '../assets/images/product_eco_pot_1784769966235.jpg';
import filamentImg from '../assets/images/product_3d_filament_1784769979916.jpg';

interface ESGSectionProps {
  onOpenESGModal: () => void;
}

export const ESGSection: React.FC<ESGSectionProps> = ({ onOpenESGModal }) => {
  return (
    <section id="esg-solution" className="py-24 bg-[#F8F6F1] border-t border-[#E7DED2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-16">
          <span className="text-xs font-cormorant tracking-[0.3em] uppercase text-[#8D935A]">
            For Sustainable Enterprise
          </span>
          <h2 className="text-2xl sm:text-3xl font-serif-kr font-light text-[#222222] tracking-tight">
            기업 ESG 솔루션 & 바이오 소재
          </h2>
          <div className="w-10 h-[1px] bg-[#BDC28A] mx-auto my-2" />
          <p className="text-xs sm:text-sm text-[#666666] font-light leading-relaxed">
            지속가능한 내일을 고민하는 기업을 위해, <br className="hidden sm:inline" />
            담양밤부의 생분해성 소재와 맞춤형 ESG 캠페인 프로그램을 제공합니다.
          </p>
        </div>

        {/* 2 Big B2B Feature Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          
          {/* Card 1: Biodegradable Pots & Corporate Gifts */}
          <div className="bg-white rounded-2xl provence-border p-8 text-left space-y-6 flex flex-col justify-between hover:shadow-md transition-shadow">
            <div className="space-y-4">
              <div className="relative aspect-[16/9] rounded-xl overflow-hidden bg-[#F8F6F1]">
                <img
                  src={ecoPotImg}
                  alt="생분해성 대나무 화분 기업 선물"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-xs border border-[#E7DED2] px-3 py-1 rounded-full text-[10px] text-[#8D935A]">
                  Corporate Gift & Eco Pot
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-2 text-[#8D935A]">
                  <Leaf className="w-4 h-4" />
                  <span className="text-xs font-medium uppercase tracking-wider">Solution 01</span>
                </div>
                <h3 className="text-xl font-serif-kr font-medium text-[#222222]">
                  생분해성 대나무 화분 & 맞춤 로고 각인
                </h3>
                <p className="text-xs text-[#666666] font-light leading-relaxed">
                  임직원 창립기념일, VIP 고객 답례품, 친환경 개업 선물. 
                  플라스틱 사용을 완전히 원천 차단하고 기업 로고를 레이저로 각인하여 깊이 있는 ESG 가치를 전달합니다.
                </p>
              </div>

              <ul className="space-y-1.5 text-xs text-[#555555] font-light">
                <li className="flex items-center gap-2">
                  <span className="text-[#8D935A]">✓</span>
                  <span>매립 후 토양에서 100% 생분해되는 친환경 미세플라스틱 0%</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-[#8D935A]">✓</span>
                  <span>기업 CI / 로고 레이저 레이아웃 각인 무료 지원</span>
                </li>
              </ul>
            </div>

            <button
              onClick={onOpenESGModal}
              className="inline-flex items-center gap-2 text-xs font-serif-kr text-[#8D935A] hover:text-[#222222] transition-colors pt-4 border-t border-[#E7DED2]"
            >
              <span>생분해 화분 단체 견적 문의하기</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>

          {/* Card 2: 3D Filament Bio Material */}
          <div className="bg-white rounded-2xl provence-border p-8 text-left space-y-6 flex flex-col justify-between hover:shadow-md transition-shadow">
            <div className="space-y-4">
              <div className="relative aspect-[16/9] rounded-xl overflow-hidden bg-[#F8F6F1]">
                <img
                  src={filamentImg}
                  alt="3D 필라멘트 원료 공급"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-xs border border-[#E7DED2] px-3 py-1 rounded-full text-[10px] text-[#8D935A]">
                  Bio-Materials & Filament
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-2 text-[#8D935A]">
                  <Layers className="w-4 h-4" />
                  <span className="text-xs font-medium uppercase tracking-wider">Solution 02</span>
                </div>
                <h3 className="text-xl font-serif-kr font-medium text-[#222222]">
                  대나무 바이오 소재 & 3D 필라멘트 원료
                </h3>
                <p className="text-xs text-[#666666] font-light leading-relaxed">
                  담양 대나무 파우더 기반의 친환경 3D 프린터 필라멘트 공급. 
                  디자인 연구소, 산업 제품 시제품 제작, 건축 모형 등 탄소 감축 소재의 핵심 원료로 활용할 수 있습니다.
                </p>
              </div>

              <ul className="space-y-1.5 text-xs text-[#555555] font-light">
                <li className="flex items-center gap-2">
                  <span className="text-[#8D935A]">✓</span>
                  <span>은은한 대나무 무광 사틴 결 및 특유의 나무 향기 구현</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-[#8D935A]">✓</span>
                  <span>산업용 대량 수급 및 맞춤 바이오 파우더 배합 컨설팅</span>
                </li>
              </ul>
            </div>

            <button
              onClick={onOpenESGModal}
              className="inline-flex items-center gap-2 text-xs font-serif-kr text-[#8D935A] hover:text-[#222222] transition-colors pt-4 border-t border-[#E7DED2]"
            >
              <span>3D 필라멘트 샘플 및 산업용 제휴 신청</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>

        </div>

        {/* CTA Banner */}
        <div className="bg-[#BDC28A]/20 border border-[#BDC28A]/40 rounded-2xl p-8 sm:p-10 text-center space-y-4">
          <div className="max-w-xl mx-auto space-y-2">
            <h3 className="text-xl font-serif-kr font-medium text-[#222222]">
              ESG 파트너십 제안서를 받아보시겠습니까?
            </h3>
            <p className="text-xs text-[#555555] font-light">
              맞춤 수량별 할인율, 기업 로고 시뮬레이션 시안, 샘플 신청을 지원해드립니다.
            </p>
          </div>
          <button
            onClick={onOpenESGModal}
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-[#BDC28A] text-white text-xs font-pretendard hover:bg-[#A8AD73] transition-all shadow-md cursor-pointer"
          >
            <Sparkles className="w-4 h-4" />
            <span>ESG 맞춤 제안서 및 견적 요청</span>
          </button>
        </div>

      </div>
    </section>
  );
};
