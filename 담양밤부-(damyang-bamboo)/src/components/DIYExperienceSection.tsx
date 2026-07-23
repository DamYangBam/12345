import React, { useState } from 'react';
import { Product } from '../types';
import diyImage from '../assets/images/product_diy_kit_1784769953933.jpg';
import { Check, Sparkles, ArrowRight, RefreshCw, ShoppingBag } from 'lucide-react';

interface DIYExperienceSectionProps {
  onAddToCart: (product: Product, quantity: number, customEngraving?: string) => void;
}

export const DIYExperienceSection: React.FC<DIYExperienceSectionProps> = ({ onAddToCart }) => {
  const [activeStep, setActiveStep] = useState<1 | 2 | 3 | 4>(1);

  // DIY Selections State
  const [selectedBamboo, setSelectedBamboo] = useState({
    id: 'bamboo-1',
    name: '담양 미니 신경죽',
    desc: '실내 그늘에서도 잘 자라며 청량한 연두빛 잎이 가득한 담양 전통 품종',
    price: 18000,
  });

  const [selectedPot, setSelectedPot] = useState({
    id: 'pot-1',
    name: '프로방스 크림 도자기',
    color: '#F8F6F1',
    desc: '프랑스 수제 우윳빛 몰딩 도자기 화분',
    price: 14000,
  });

  const [selectedDecor, setSelectedDecor] = useState({
    id: 'decor-1',
    name: '제주 천연 현무암 자갈 & 비단이끼',
    price: 5000,
  });

  const [engravingText, setEngravingText] = useState('지은이의 작은 대나무숲');
  const [added, setAdded] = useState(false);

  const bamboos = [
    {
      id: 'bamboo-1',
      name: '담양 미니 신경죽',
      desc: '실내 그늘에서도 잘 자라며 청량한 연두빛 잎이 가득한 담양 전통 품종',
      price: 18000,
    },
    {
      id: 'bamboo-2',
      name: '담양 소형 오죽 (Black Bamboo)',
      desc: '줄기가 고결한 검은빛을 띠며 단아한 멋을 안겨주는 프리미엄 수종',
      price: 22000,
    },
    {
      id: 'bamboo-3',
      name: '담양 황금 띠 대나무',
      desc: '잎에 은은한 황금빛 무늬가 깃들어 개업/생일 선물로 인기 있는 품종',
      price: 20000,
    },
  ];

  const pots = [
    {
      id: 'pot-1',
      name: '프로방스 크림 도자기',
      color: '#F8F6F1',
      desc: '프랑스 수제 우윳빛 몰딩 도자기 화분',
      price: 14000,
    },
    {
      id: 'pot-2',
      name: '스칸디 샌드 베이지 생분해 화분',
      color: '#E7DED2',
      desc: '100% 대나무 바이오 파우더 재활용 화분',
      price: 10000,
    },
    {
      id: 'pot-3',
      name: '모던 올리브 세이지 화분',
      color: '#DDE3C7',
      desc: '세이지 그린톤의 따뜻한 감성 도자기',
      price: 13000,
    },
  ];

  const decors = [
    {
      id: 'decor-1',
      name: '제주 천연 현무암 자갈 & 비단이끼',
      price: 5000,
    },
    {
      id: 'decor-2',
      name: '백자 조약돌 & 대나무 숯 조각',
      price: 6000,
    },
    {
      id: 'decor-3',
      name: '원목 우드칩 & 오가닉 이끼 세트',
      price: 5000,
    },
  ];

  const totalPrice = selectedBamboo.price + selectedPot.price + selectedDecor.price + 5000; // 5000 for DIY base packaging & soil

  const handleFinishDIY = () => {
    const customDIYProduct: Product = {
      id: `custom-diy-${Date.now()}`,
      name: `나만의 커스텀 DIY 대나무숲 (${selectedBamboo.name})`,
      englishName: 'Custom Crafted DIY Bamboo Kit',
      category: 'diy',
      price: totalPrice,
      summary: `${selectedBamboo.name} + ${selectedPot.name} + ${selectedDecor.name}`,
      description: `고객님이 직접 구성하신 맞춤형 DIY 식재 키트입니다. (각인: "${engravingText}")`,
      image: diyImage,
      rating: 5.0,
      reviewsCount: 1,
      carbonOffsetKg: 15.0,
      features: [
        `대나무 묘목: ${selectedBamboo.name}`,
        `화분: ${selectedPot.name}`,
        `꾸미기 재료: ${selectedDecor.name}`,
        `목재 각인 태그: "${engravingText}"`,
      ],
      inStock: true,
    };

    onAddToCart(customDIYProduct, 1, engravingText);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <section id="diy-experience" className="py-24 bg-[#F8F6F1] border-t border-[#E7DED2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-16">
          <span className="text-xs font-cormorant tracking-[0.3em] uppercase text-[#8D935A]">
            Interactive Planting Simulator
          </span>
          <h2 className="text-2xl sm:text-3xl font-serif-kr font-light text-[#222222] tracking-tight">
            나만의 작은 대나무숲 DIY 체험
          </h2>
          <div className="w-10 h-[1px] bg-[#BDC28A] mx-auto my-2" />
          <p className="text-xs sm:text-sm text-[#666666] font-light leading-relaxed">
            대나무 품종부터 화분, 자갈, 그리고 나무 태그 메시지까지. <br className="hidden sm:inline" />
            직접 조합하여 나만의 시그니처 대나무숲 키트를 구성해보세요.
          </p>
        </div>

        {/* Stepper Header */}
        <div className="grid grid-cols-4 gap-2 sm:gap-4 max-w-3xl mx-auto mb-12 text-center">
          {[
            { step: 1, label: 'Step 1. 대나무 선택' },
            { step: 2, label: 'Step 2. 화분 심기' },
            { step: 3, label: 'Step 3. 이끼/자갈 꾸미기' },
            { step: 4, label: 'Step 4. 나만의 숲 완성' },
          ].map((s) => (
            <button
              key={s.step}
              onClick={() => setActiveStep(s.step as any)}
              className={`p-3 rounded-xl border text-xs font-pretendard transition-all cursor-pointer ${
                activeStep === s.step
                  ? 'bg-white border-[#BDC28A] text-[#8D935A] font-medium shadow-xs'
                  : 'bg-[#F8F6F1] border-[#E7DED2] text-[#888888] hover:text-[#444444]'
              }`}
            >
              <span className="block text-[10px] font-cormorant uppercase text-[#8D935A]">
                0{s.step}
              </span>
              <span className="truncate block mt-0.5">{s.label.split('. ')[1]}</span>
            </button>
          ))}
        </div>

        {/* Step Content Main Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Controls - Left */}
          <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-2xl provence-border space-y-6 text-left">
            
            {/* STEP 1: BAMBOO SELECT */}
            {activeStep === 1 && (
              <div className="space-y-4 animate-fadeIn">
                <div className="space-y-1">
                  <h3 className="text-base font-serif-kr font-medium text-[#222222]">
                    1. 담양 대나무 수종 선택
                  </h3>
                  <p className="text-xs text-[#777777]">
                    공간의 분위기와 키우고 싶은 스타일에 맞는 대나무 묘목을 선택해주세요.
                  </p>
                </div>

                <div className="space-y-3">
                  {bamboos.map((b) => (
                    <div
                      key={b.id}
                      onClick={() => setSelectedBamboo(b)}
                      className={`p-4 rounded-xl border transition-all cursor-pointer flex items-center justify-between ${
                        selectedBamboo.id === b.id
                          ? 'border-[#BDC28A] bg-[#BDC28A]/10 shadow-2xs'
                          : 'border-[#E7DED2] bg-white hover:border-[#BDC28A]/50'
                      }`}
                    >
                      <div className="space-y-1">
                        <div className="text-sm font-medium text-[#222222]">{b.name}</div>
                        <div className="text-xs text-[#666666] font-light">{b.desc}</div>
                      </div>
                      <div className="text-xs font-serif-kr font-medium text-[#8D935A] shrink-0 ml-4">
                        +{b.price.toLocaleString()}원
                      </div>
                    </div>
                  ))}
                </div>

                <div className="pt-4 flex justify-end">
                  <button
                    onClick={() => setActiveStep(2)}
                    className="px-6 py-2.5 rounded-full bg-[#BDC28A] text-white text-xs font-pretendard flex items-center gap-2 hover:bg-[#A8AD73] transition-all cursor-pointer"
                  >
                    <span>다음: 화분 선택</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* STEP 2: POT SELECT */}
            {activeStep === 2 && (
              <div className="space-y-4 animate-fadeIn">
                <div className="space-y-1">
                  <h3 className="text-base font-serif-kr font-medium text-[#222222]">
                    2. 감성 화분 디자인 선택
                  </h3>
                  <p className="text-xs text-[#777777]">
                    프랑스 프로방스 및 스칸디나비아풍 질감의 수제 화분을 골라보세요.
                  </p>
                </div>

                <div className="space-y-3">
                  {pots.map((p) => (
                    <div
                      key={p.id}
                      onClick={() => setSelectedPot(p)}
                      className={`p-4 rounded-xl border transition-all cursor-pointer flex items-center justify-between ${
                        selectedPot.id === p.id
                          ? 'border-[#BDC28A] bg-[#BDC28A]/10 shadow-2xs'
                          : 'border-[#E7DED2] bg-white hover:border-[#BDC28A]/50'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className="w-7 h-7 rounded-full border border-[#CCCCCC] shrink-0"
                          style={{ backgroundColor: p.color }}
                        />
                        <div className="space-y-0.5">
                          <div className="text-sm font-medium text-[#222222]">{p.name}</div>
                          <div className="text-xs text-[#666666] font-light">{p.desc}</div>
                        </div>
                      </div>
                      <div className="text-xs font-serif-kr font-medium text-[#8D935A] shrink-0 ml-4">
                        +{p.price.toLocaleString()}원
                      </div>
                    </div>
                  ))}
                </div>

                <div className="pt-4 flex justify-between">
                  <button
                    onClick={() => setActiveStep(1)}
                    className="px-5 py-2.5 rounded-full border border-[#E7DED2] text-xs font-pretendard text-[#666666] hover:bg-[#F8F6F1]"
                  >
                    이전
                  </button>
                  <button
                    onClick={() => setActiveStep(3)}
                    className="px-6 py-2.5 rounded-full bg-[#BDC28A] text-white text-xs font-pretendard flex items-center gap-2 hover:bg-[#A8AD73] transition-all cursor-pointer"
                  >
                    <span>다음: 이끼/자갈 꾸미기</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* STEP 3: DECOR SELECT */}
            {activeStep === 3 && (
              <div className="space-y-4 animate-fadeIn">
                <div className="space-y-1">
                  <h3 className="text-base font-serif-kr font-medium text-[#222222]">
                    3. 화분 상단 이끼 & 자갈 꾸미기
                  </h3>
                  <p className="text-xs text-[#777777]">
                    식재 표면을 덮어 습도를 유지하고 고즈넉한 인테리어 효과를 살려줍니다.
                  </p>
                </div>

                <div className="space-y-3">
                  {decors.map((d) => (
                    <div
                      key={d.id}
                      onClick={() => setSelectedDecor(d)}
                      className={`p-4 rounded-xl border transition-all cursor-pointer flex items-center justify-between ${
                        selectedDecor.id === d.id
                          ? 'border-[#BDC28A] bg-[#BDC28A]/10 shadow-2xs'
                          : 'border-[#E7DED2] bg-white hover:border-[#BDC28A]/50'
                      }`}
                    >
                      <div className="text-sm font-medium text-[#222222]">{d.name}</div>
                      <div className="text-xs font-serif-kr font-medium text-[#8D935A] shrink-0 ml-4">
                        +{d.price.toLocaleString()}원
                      </div>
                    </div>
                  ))}
                </div>

                <div className="pt-4 flex justify-between">
                  <button
                    onClick={() => setActiveStep(2)}
                    className="px-5 py-2.5 rounded-full border border-[#E7DED2] text-xs font-pretendard text-[#666666] hover:bg-[#F8F6F1]"
                  >
                    이전
                  </button>
                  <button
                    onClick={() => setActiveStep(4)}
                    className="px-6 py-2.5 rounded-full bg-[#BDC28A] text-white text-xs font-pretendard flex items-center gap-2 hover:bg-[#A8AD73] transition-all cursor-pointer"
                  >
                    <span>다음: 레이저 각인 완성</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* STEP 4: ENGRAVING & FINISH */}
            {activeStep === 4 && (
              <div className="space-y-4 animate-fadeIn">
                <div className="space-y-1">
                  <h3 className="text-base font-serif-kr font-medium text-[#222222]">
                    4. 나만의 원목 네임택 레이저 각인
                  </h3>
                  <p className="text-xs text-[#777777]">
                    화분에 꽂을 원목 태그에 원하는 문구를 새겨드립니다.
                  </p>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-medium text-[#333333] block">
                    각인 메시지 (최대 15자)
                  </label>
                  <input
                    type="text"
                    value={engravingText}
                    onChange={(e) => setEngravingText(e.target.value)}
                    placeholder="예: 지은이의 작은 대나무숲"
                    maxLength={15}
                    className="w-full text-sm px-4 py-3 rounded-xl bg-[#F8F6F1] border border-[#E7DED2] focus:outline-none focus:border-[#BDC28A] text-[#222222]"
                  />
                </div>

                <div className="p-4 rounded-xl bg-[#BDC28A]/10 border border-[#BDC28A]/30 text-xs text-[#444444] space-y-1">
                  <div className="font-semibold text-[#8D935A]">💡 포함 구성품:</div>
                  <p>• 무병 담양 대나무 묘목 1포기 + 프리미엄 영양 흙 + 배수 마사토</p>
                  <p>• 선택하신 화분 및 현무암 이끼 세트 + 원목 레이저 각인 네임택</p>
                  <p>• 친환경 한지 포장 및 가드닝 초보 가이드북</p>
                </div>

                <div className="pt-4 flex justify-between items-center">
                  <button
                    onClick={() => setActiveStep(3)}
                    className="px-5 py-2.5 rounded-full border border-[#E7DED2] text-xs font-pretendard text-[#666666] hover:bg-[#F8F6F1]"
                  >
                    이전
                  </button>

                  <button
                    onClick={handleFinishDIY}
                    disabled={added}
                    className="px-8 py-3.5 rounded-full bg-[#BDC28A] text-white text-xs font-pretendard font-medium flex items-center gap-2 hover:bg-[#A8AD73] transition-all shadow-md cursor-pointer"
                  >
                    {added ? (
                      <>
                        <Check className="w-4 h-4" />
                        <span>장바구니 담기 완료!</span>
                      </>
                    ) : (
                      <>
                        <ShoppingBag className="w-4 h-4" />
                        <span>나만의 DIY 키트 완성하기 ({totalPrice.toLocaleString()}원)</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}

          </div>

          {/* Live Preview Card - Right */}
          <div className="lg:col-span-5 bg-white p-6 rounded-2xl provence-moulding shadow-lg text-left space-y-6">
            <div className="flex items-center justify-between border-b border-[#E7DED2] pb-3">
              <span className="text-xs font-cormorant tracking-widest text-[#8D935A] uppercase">
                Live Kit Summary
              </span>
              <span className="text-[11px] text-[#888888]">실시간 라이브 미리보기</span>
            </div>

            <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-[#F8F6F1]">
              <img
                src={diyImage}
                alt="DIY 식재 키트"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-xs border border-[#E7DED2] px-3 py-1 rounded-full text-[10px] text-[#8D935A] font-pretendard">
                {selectedBamboo.name}
              </div>

              {/* Wooden Tag Engraving Overlay */}
              <div className="absolute bottom-3 left-3 right-3 bg-white/95 backdrop-blur-xs p-3 rounded-lg border border-[#E7DED2] flex items-center justify-between">
                <div className="space-y-0.5">
                  <span className="text-[9px] font-cormorant text-[#888888] uppercase block">
                    Engraved Tag
                  </span>
                  <span className="text-xs font-serif-kr font-medium text-[#222222]">
                    "{engravingText || '나만의 대나무숲'}"
                  </span>
                </div>
                <Sparkles className="w-4 h-4 text-[#BDC28A]" />
              </div>
            </div>

            {/* Receipt Itemized */}
            <div className="space-y-2 text-xs text-[#555555] font-light border-t border-[#E7DED2] pt-4">
              <div className="flex justify-between">
                <span>대나무: {selectedBamboo.name}</span>
                <span>+{selectedBamboo.price.toLocaleString()}원</span>
              </div>
              <div className="flex justify-between">
                <span>화분: {selectedPot.name}</span>
                <span>+{selectedPot.price.toLocaleString()}원</span>
              </div>
              <div className="flex justify-between">
                <span>꾸미기: {selectedDecor.name}</span>
                <span>+{selectedDecor.price.toLocaleString()}원</span>
              </div>
              <div className="flex justify-between text-[#888888]">
                <span>배수토 & 가드닝 흙 & 친환경 보자기</span>
                <span>+5,000원</span>
              </div>

              <div className="flex justify-between items-center text-sm font-serif-kr font-medium text-[#222222] border-t border-[#E7DED2] pt-3 mt-2">
                <span>총 조합 금액</span>
                <span className="text-base text-[#8D935A]">{totalPrice.toLocaleString()}원</span>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
