import React, { useState } from 'react';
import { Leaf, MapPin, Phone, Mail, Instagram, ArrowRight, Check } from 'lucide-react';

interface FooterProps {
  onOpenStoreModal: () => void;
  onOpenESGModal: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenStoreModal, onOpenESGModal }) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setTimeout(() => {
        setEmail('');
        setSubscribed(false);
      }, 3000);
    }
  };

  return (
    <footer className="bg-white border-t border-[#E7DED2] text-left pt-20 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Top Newsletter & Quote Bar */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center p-8 sm:p-10 rounded-2xl bg-[#F8F6F1] provence-border">
          <div className="lg:col-span-6 space-y-2">
            <span className="text-[10px] font-cormorant tracking-widest text-[#8D935A] uppercase block">
              Slow Botanical Journal
            </span>
            <h3 className="text-xl font-serif-kr font-light text-[#222222]">
              담양 대나무 이야기 구독하기
            </h3>
            <p className="text-xs text-[#666666] font-light">
              계절별 대나무 돌봄 가이드, 신제품 소식, 플랜테리어 팁을 매월 전달합니다.
            </p>
          </div>

          <form onSubmit={handleNewsletter} className="lg:col-span-6 flex gap-2">
            <input
              type="email"
              required
              placeholder="이메일 주소를 입력하세요"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 text-xs px-4 py-3 rounded-xl bg-white border border-[#E7DED2] focus:outline-none focus:border-[#BDC28A]"
            />
            <button
              type="submit"
              className="px-6 py-3 rounded-xl bg-[#BDC28A] text-white text-xs font-pretendard flex items-center gap-2 hover:bg-[#A8AD73] transition-colors shrink-0 shadow-2xs cursor-pointer"
            >
              {subscribed ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>구독완료</span>
                </>
              ) : (
                <>
                  <span>구독</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>
        </div>

        {/* Main Footer Links */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 text-xs text-[#666666] font-light">
          
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-[#BDC28A]/20 flex items-center justify-center text-[#8D935A]">
                <Leaf className="w-4 h-4" />
              </div>
              <span className="font-cormorant text-xl font-light tracking-widest text-[#222222] uppercase">
                Damyang Bamboo
              </span>
            </div>
            <p className="text-xs text-[#666666] leading-relaxed max-w-sm">
              "누구나 자신의 작은 대나무숲을 가꿀 수 있도록 한다." <br />
              담양의 자연과 프렌치 프로방스의 온기가 만나는 지속가능한 플랜테리어 브랜드.
            </p>
            <div className="flex items-center gap-3 text-[#8D935A] pt-1">
              <a href="#" className="p-2 rounded-full bg-[#F8F6F1] hover:bg-[#DDE3C7]/50 transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 rounded-full bg-[#F8F6F1] hover:bg-[#DDE3C7]/50 transition-colors">
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="font-serif-kr font-medium text-[#222222] text-sm">브랜드 안내</h4>
            <ul className="space-y-2">
              <li><a href="#brand-story" className="hover:text-[#8D935A]">담양 대나무 이야기</a></li>
              <li><a href="#our-value" className="hover:text-[#8D935A]">브랜드 핵심 가치</a></li>
              <li><a href="#why-bamboo" className="hover:text-[#8D935A]">탄소중립 효과</a></li>
              <li><button onClick={onOpenStoreModal} className="hover:text-[#8D935A]">담양 플래그십 매장</button></li>
            </ul>
          </div>

          {/* Product Lines */}
          <div className="space-y-3">
            <h4 className="font-serif-kr font-medium text-[#222222] text-sm">컬렉션</h4>
            <ul className="space-y-2">
              <li><a href="#products" className="hover:text-[#8D935A]">실내용 미니 화분</a></li>
              <li><a href="#diy-experience" className="hover:text-[#8D935A]">DIY 식재 키트</a></li>
              <li><a href="#products" className="hover:text-[#8D935A]">생분해 친환경 화분</a></li>
              <li><a href="#products" className="hover:text-[#8D935A]">대나무 3D 필라멘트</a></li>
            </ul>
          </div>

          {/* B2B & Contact */}
          <div className="space-y-3">
            <h4 className="font-serif-kr font-medium text-[#222222] text-sm">고객센터 & ESG</h4>
            <ul className="space-y-2">
              <li><button onClick={onOpenESGModal} className="hover:text-[#8D935A]">기업 ESG 대량 견적</button></li>
              <li><span className="block text-[#444444] font-medium">CS: 02-1588-0820</span></li>
              <li><span>평일 10:00 - 17:00 (점심 12:30-13:30)</span></li>
              <li><span>전남 담양군 담양읍 죽녹원로 108</span></li>
            </ul>
          </div>

        </div>

        {/* Bottom Legal */}
        <div className="pt-8 border-t border-[#E7DED2] flex flex-col sm:flex-row items-center justify-between text-[11px] text-[#888888] space-y-2 sm:space-y-0">
          <div>
            © 2026 DAMYANG BAMBOO Inc. All rights reserved. | 대표: 담양밤부 | 사업자등록번호: 124-88-01982
          </div>
          <div className="flex gap-4">
            <a href="#" className="hover:underline">개인정보처리방침</a>
            <a href="#" className="hover:underline">이용약관</a>
            <a href="#" className="hover:underline">ESG 선언문</a>
          </div>
        </div>

      </div>
    </footer>
  );
};
