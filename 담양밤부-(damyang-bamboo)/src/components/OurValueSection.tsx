import React from 'react';
import { Home, Gift, Globe, HeartHandshake, Trees } from 'lucide-react';

export const OurValueSection: React.FC = () => {
  const values = [
    {
      icon: Trees,
      title: '나만의 작은 대나무숲',
      desc: '복잡한 도심 속 한 편의 책상, 창가 위에 고요한 사계절 그린 오아시스를 만듭니다.',
      bg: 'bg-[#BDC28A]/10',
      border: 'border-[#BDC28A]/30',
    },
    {
      icon: Globe,
      title: '탄소중립 실천',
      desc: '일반 식물 대비 35% 많은 산소를 배출하고 이산화탄소를 흡수하는 대나무의 놀라운 환경적 가치.',
      bg: 'bg-[#DDE3C7]/20',
      border: 'border-[#DDE3C7]/60',
    },
    {
      icon: Home,
      title: '감성 인테리어',
      desc: '프랑스 프로방스 및 스칸디나비아풍 미니멀 화분과 조화를 이루는 고즈넉한 플랜테리어.',
      bg: 'bg-[#E7DED2]/30',
      border: 'border-[#E7DED2]',
    },
    {
      icon: Gift,
      title: '특별한 의미의 선물',
      desc: '생일, 개업, 축하 선물로 생분해 한지 포장과 각인 메시지가 담긴 깊이 있는 스토리를 전달합니다.',
      bg: 'bg-[#BDC28A]/10',
      border: 'border-[#BDC28A]/30',
    },
    {
      icon: HeartHandshake,
      title: '아이들과 함께하는 자연 교육',
      desc: '직접 대나무를 심고 가꾸며 생명의 존중과 환경 보호의 가치를 자연스럽게 배웁니다.',
      bg: 'bg-[#DDE3C7]/20',
      border: 'border-[#DDE3C7]/60',
    },
  ];

  return (
    <section id="our-value" className="py-24 bg-[#F8F6F1]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-16">
          <span className="text-xs font-cormorant tracking-[0.3em] uppercase text-[#8D935A]">
            Core Brand Value
          </span>
          <h2 className="text-2xl sm:text-3xl font-serif-kr font-light text-[#222222] tracking-tight">
            단순한 소비 그 이상의 가치
          </h2>
          <div className="w-10 h-[1px] bg-[#BDC28A] mx-auto my-2" />
          <p className="text-xs sm:text-sm text-[#666666] font-light leading-relaxed">
            담양밤부의 화분을 하나 소장하는 것은 제품을 사는 것이 아니라 <br className="hidden sm:inline" />
            자연을 기르고, 탄소를 줄이며, 삶의 쉼을 완성하는 선한 실천입니다.
          </p>
        </div>

        {/* 5 Value Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {values.map((v, idx) => {
            const IconComp = v.icon;
            return (
              <div
                key={idx}
                className={`group p-8 rounded-2xl bg-white border ${v.border} shadow-2xs hover:shadow-md transition-all duration-300 text-left flex flex-col justify-between hover:-translate-y-1`}
              >
                <div className="space-y-4">
                  <div className={`w-12 h-12 rounded-xl ${v.bg} flex items-center justify-center text-[#8D935A] transition-transform duration-300 group-hover:scale-110`}>
                    <IconComp className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-serif-kr font-medium text-[#222222]">
                    {v.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#666666] font-light leading-relaxed">
                    {v.desc}
                  </p>
                </div>

                <div className="pt-6 border-t border-[#E7DED2]/40 flex items-center justify-between text-[11px] font-cormorant tracking-widest text-[#8D935A]">
                  <span>VALUE 0{idx + 1}</span>
                  <span className="italic">Damyang Bamboo</span>
                </div>
              </div>
            );
          })}

          {/* Highlight Callout Box */}
          <div className="p-8 rounded-2xl bg-[#BDC28A]/20 border border-[#BDC28A]/40 text-left flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <span className="text-[10px] font-pretendard tracking-widest uppercase text-[#8D935A] bg-white/80 px-2.5 py-1 rounded-full">
                ESG Campaign
              </span>
              <h3 className="text-lg font-serif-kr font-medium text-[#222222]">
                1 Pot = 12.4kg CO₂ Offset
              </h3>
              <p className="text-xs text-[#555555] font-light leading-relaxed">
                담양밤부의 대나무 화분 1개는 매년 소나무 약 1.8그루가 흡수하는 양의 이산화탄소를 감축하는 효과를 가져옵니다.
              </p>
            </div>
            <div className="text-xs font-serif-kr text-[#8D935A] underline underline-offset-4 cursor-pointer">
              나의 탄소 감축량 계산해보기 →
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
