import React, { useState } from 'react';
import { Wind, Trees, Sparkles, Shield, Calculator, CheckCircle2 } from 'lucide-react';

export const WhyBambooSection: React.FC = () => {
  const [bambooCount, setBambooCount] = useState(3);

  // Carbon math: 1 bamboo pot ~ 12.4 kg CO2/year, 1 pine tree absorbs ~6.8 kg CO2/year
  const totalCarbonOffset = (bambooCount * 12.4).toFixed(1);
  const equivalentPineTrees = (Number(totalCarbonOffset) / 6.8).toFixed(1);
  const oxygenProducedLiters = (bambooCount * 450).toLocaleString();

  const benefits = [
    {
      icon: Trees,
      title: '놀라운 탄소 흡수력',
      desc: '일반 목재 수종 대비 최대 35% 많은 이산화탄소를 흡수하고 35% 많은 산소를 방출합니다.',
    },
    {
      icon: Wind,
      title: '천연 음이온 & 공기정화',
      desc: '실내 미세먼지와 폼알데하이드를 흡착하고 피톤치드 성분으로 쾌적한 습도를 유지합니다.',
    },
    {
      icon: Sparkles,
      title: '농약 없는 자생력',
      desc: '화학 비료나 화학 농약 없이도 담양의 토양에서 자생하여 가장 안전한 친환경 식물입니다.',
    },
    {
      icon: Shield,
      title: '100% 지속가능한 생분해',
      desc: '수확 후 줄기와 잎, 톱밥까지 버려지는 부분 없이 생분해 소재와 3D 필라멘트로 재탄생합니다.',
    },
  ];

  return (
    <section id="why-bamboo" className="py-24 bg-white border-t border-[#E7DED2]/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-16">
          <span className="text-xs font-cormorant tracking-[0.3em] uppercase text-[#8D935A]">
            Environmental Science & Value
          </span>
          <h2 className="text-2xl sm:text-3xl font-serif-kr font-light text-[#222222] tracking-tight">
            왜 대나무인가 (Why Bamboo)
          </h2>
          <div className="w-10 h-[1px] bg-[#BDC28A] mx-auto my-2" />
          <p className="text-xs sm:text-sm text-[#666666] font-light leading-relaxed">
            대나무는 단순한 식물이 아니라 지구의 허파이자 <br className="hidden sm:inline" />
            인류가 마주한 기후 위기의 가장 다정한 대안입니다.
          </p>
        </div>

        {/* Benefits 4-grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {benefits.map((b, idx) => {
            const IconComp = b.icon;
            return (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-[#F8F6F1] border border-[#E7DED2] text-left space-y-3 hover:shadow-xs transition-shadow"
              >
                <div className="w-10 h-10 rounded-xl bg-white border border-[#E7DED2] flex items-center justify-center text-[#8D935A]">
                  <IconComp className="w-5 h-5" />
                </div>
                <h3 className="text-base font-serif-kr font-medium text-[#222222]">
                  {b.title}
                </h3>
                <p className="text-xs text-[#666666] font-light leading-relaxed">
                  {b.desc}
                </p>
              </div>
            );
          })}
        </div>

        {/* Interactive Carbon Calculator Widget */}
        <div className="bg-[#F8F6F1] rounded-2xl provence-moulding p-8 sm:p-10 max-w-4xl mx-auto text-left shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Input Slider - Left */}
            <div className="lg:col-span-6 space-y-6">
              <div className="space-y-1">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-[#E7DED2] text-[10px] font-pretendard text-[#8D935A]">
                  <Calculator className="w-3.5 h-3.5" />
                  <span>Interactive Estimator</span>
                </div>
                <h3 className="text-xl font-serif-kr font-medium text-[#222222]">
                  나의 대나무 탄소 감축 계산기
                </h3>
                <p className="text-xs text-[#666666] font-light">
                  소장하거나 선물하실 대나무 화분 수량을 조절하여 환경적 기여도를 확인해보세요.
                </p>
              </div>

              <div className="space-y-3 bg-white p-5 rounded-xl border border-[#E7DED2]">
                <div className="flex justify-between items-center text-xs font-medium text-[#222222]">
                  <span>대나무 화분 수량</span>
                  <span className="text-sm font-serif-kr text-[#8D935A] font-bold">
                    {bambooCount} 개
                  </span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="20"
                  value={bambooCount}
                  onChange={(e) => setBambooCount(Number(e.target.value))}
                  className="w-full accent-[#BDC28A] cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-[#888888]">
                  <span>1개 (개인 책상)</span>
                  <span>10개 (사무실/스튜디오)</span>
                  <span>20개 (기업 로비)</span>
                </div>
              </div>
            </div>

            {/* Metric Displays - Right */}
            <div className="lg:col-span-6 grid grid-cols-2 gap-4">
              <div className="p-5 rounded-xl bg-white border border-[#E7DED2] space-y-1">
                <span className="text-[10px] font-pretendard text-[#888888] block">연간 CO₂ 흡수량</span>
                <span className="text-2xl font-serif-kr font-bold text-[#8D935A] block">
                  {totalCarbonOffset} kg
                </span>
                <span className="text-[10px] text-[#666666] font-light block">
                  대기 중 온실가스 감축
                </span>
              </div>

              <div className="p-5 rounded-xl bg-white border border-[#E7DED2] space-y-1">
                <span className="text-[10px] font-pretendard text-[#888888] block">소나무 식재 효과</span>
                <span className="text-2xl font-serif-kr font-bold text-[#8D935A] block">
                  약 {equivalentPineTrees} 그루
                </span>
                <span className="text-[10px] text-[#666666] font-light block">
                  30년생 소나무 환산치
                </span>
              </div>

              <div className="col-span-2 p-5 rounded-xl bg-[#BDC28A]/15 border border-[#BDC28A]/30 flex items-center justify-between">
                <div className="space-y-0.5">
                  <span className="text-[10px] font-pretendard text-[#8D935A] block">연간 신선한 산소 방출량</span>
                  <span className="text-lg font-serif-kr font-medium text-[#222222]">
                    약 {oxygenProducedLiters} Liters
                  </span>
                </div>
                <CheckCircle2 className="w-6 h-6 text-[#8D935A]" />
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
