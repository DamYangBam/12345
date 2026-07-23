import React, { useState } from 'react';
import { X, MapPin, Clock, Calendar, Users, Coffee, CheckCircle2, Phone, Compass } from 'lucide-react';
import heroImg from '../assets/images/damyang_hero_window_1784769920763.jpg';

interface StoreExperienceModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const StoreExperienceModal: React.FC<StoreExperienceModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const [resDate, setResDate] = useState('2026-07-25');
  const [resTime, setResTime] = useState('14:00');
  const [resPeople, setResPeople] = useState('2명');
  const [resName, setResName] = useState('');
  const [resPhone, setResPhone] = useState('');
  const [reserved, setReserved] = useState(false);

  const handleReserve = (e: React.FormEvent) => {
    e.preventDefault();
    setReserved(true);
    setTimeout(() => {
      setReserved(false);
      onClose();
    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs animate-fadeIn">
      <div className="relative w-full max-w-3xl bg-[#F8F6F1] rounded-2xl provence-moulding shadow-2xl p-6 sm:p-8 max-h-[90vh] overflow-y-auto text-left">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full bg-white text-[#444444] flex items-center justify-center hover:bg-white/80 transition-colors shadow-2xs"
        >
          <X className="w-4 h-4" />
        </button>

        {reserved ? (
          <div className="py-12 text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-[#BDC28A]/20 text-[#8D935A] flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-serif-kr font-medium text-[#222222]">
              담양 플래그십 공간 방문 예약이 완료되었습니다.
            </h3>
            <p className="text-xs text-[#666666] max-w-md mx-auto">
              예약일시: {resDate} {resTime} ({resPeople}) <br />
              담양 오아시스 웰컴 대나무 차 시음권과 DIY 시재 체험권을 문자로 발송해드렸습니다.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            
            {/* Store Information - Left */}
            <div className="md:col-span-6 space-y-6">
              <div className="space-y-1">
                <span className="text-[10px] font-cormorant tracking-widest text-[#8D935A] uppercase block">
                  Damyang Botanical Storefront
                </span>
                <h2 className="text-2xl font-serif-kr font-light text-[#222222]">
                  담양밤부 플래그십 스페이스
                </h2>
                <p className="text-xs text-[#666666] font-light">
                  프랑스 프로방스 느낌의 화이트 목재 건물에서 따스한 햇살과 대나무 향기를 오감으로 체험해보세요.
                </p>
              </div>

              <div className="aspect-[16/10] rounded-xl overflow-hidden bg-white provence-border">
                <img
                  src={heroImg}
                  alt="담양 플래그십 스페이스"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="space-y-2 text-xs text-[#555555] font-light">
                <div className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-[#8D935A] shrink-0 mt-0.5" />
                  <span>전라남도 담양군 담양읍 죽녹원로 108 (죽녹원 정문 도보 3분)</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#8D935A] shrink-0" />
                  <span>화~일요일 10:30 ~ 19:30 (매주 월요일 휴무)</span>
                </div>
                <div className="flex items-center gap-2">
                  <Coffee className="w-4 h-4 text-[#8D935A] shrink-0" />
                  <span>방문객 전원 100% 담양 대나무 잎 차 무료 시음 제공</span>
                </div>
              </div>
            </div>

            {/* Reservation Form - Right */}
            <form onSubmit={handleReserve} className="md:col-span-6 bg-white p-6 rounded-xl border border-[#E7DED2] space-y-4">
              <div className="border-b border-[#E7DED2] pb-2">
                <h3 className="text-sm font-serif-kr font-medium text-[#222222]">
                  공간 방문 & 식재 체험 예약
                </h3>
                <span className="text-[10px] text-[#888888]">원활한 대나무 분갈이 체험을 위해 사전 예약을 권장합니다.</span>
              </div>

              <div>
                <label className="text-[11px] font-medium text-[#333333] block mb-1">
                  성함 *
                </label>
                <input
                  required
                  type="text"
                  placeholder="예: 김민서"
                  value={resName}
                  onChange={(e) => setResName(e.target.value)}
                  className="w-full text-xs px-3 py-2 rounded-lg bg-[#F8F6F1] border border-[#E7DED2]"
                />
              </div>

              <div>
                <label className="text-[11px] font-medium text-[#333333] block mb-1">
                  연락처 *
                </label>
                <input
                  required
                  type="tel"
                  placeholder="010-0000-0000"
                  value={resPhone}
                  onChange={(e) => setResPhone(e.target.value)}
                  className="w-full text-xs px-3 py-2 rounded-lg bg-[#F8F6F1] border border-[#E7DED2]"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-[11px] font-medium text-[#333333] block mb-1">
                    방문 희망일
                  </label>
                  <input
                    type="date"
                    value={resDate}
                    onChange={(e) => setResDate(e.target.value)}
                    className="w-full text-xs px-2 py-2 rounded-lg bg-[#F8F6F1] border border-[#E7DED2]"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-medium text-[#333333] block mb-1">
                    희망 시간
                  </label>
                  <select
                    value={resTime}
                    onChange={(e) => setResTime(e.target.value)}
                    className="w-full text-xs px-2 py-2 rounded-lg bg-[#F8F6F1] border border-[#E7DED2]"
                  >
                    <option value="11:00">11:00 AM</option>
                    <option value="14:00">02:00 PM</option>
                    <option value="16:00">04:00 PM</option>
                    <option value="18:00">06:00 PM</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-[11px] font-medium text-[#333333] block mb-1">
                  방문 인원
                </label>
                <select
                  value={resPeople}
                  onChange={(e) => setResPeople(e.target.value)}
                  className="w-full text-xs px-3 py-2 rounded-lg bg-[#F8F6F1] border border-[#E7DED2]"
                >
                  <option value="1명">1명 (개인 방문)</option>
                  <option value="2명">2명 (커플 / 친구)</option>
                  <option value="3~4명">3~4명 (가족)</option>
                  <option value="5명 이상">5명 이상 (단체 체험)</option>
                </select>
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-[#BDC28A] text-white text-xs font-pretendard hover:bg-[#A8AD73] transition-colors shadow-2xs cursor-pointer"
              >
                방문 예약 확정하기
              </button>
            </form>

          </div>
        )}

      </div>
    </div>
  );
};
