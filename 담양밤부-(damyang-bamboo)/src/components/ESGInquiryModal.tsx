import React, { useState } from 'react';
import { X, Send, CheckCircle2, Sparkles, Building2 } from 'lucide-react';
import { ESGInquiryForm } from '../types';

interface ESGInquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ESGInquiryModal: React.FC<ESGInquiryModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const [form, setForm] = useState<ESGInquiryForm>({
    companyName: '',
    contactName: '',
    email: '',
    phone: '',
    interestCategory: ['생분해 화분 단체 선물'],
    quantity: '50~100개',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      onClose();
    }, 2000);
  };

  const handleCategoryToggle = (cat: string) => {
    if (form.interestCategory.includes(cat)) {
      setForm({
        ...form,
        interestCategory: form.interestCategory.filter((c) => c !== cat),
      });
    } else {
      setForm({
        ...form,
        interestCategory: [...form.interestCategory, cat],
      });
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs animate-fadeIn">
      <div className="relative w-full max-w-2xl bg-[#F8F6F1] rounded-2xl provence-moulding shadow-2xl p-6 sm:p-8 max-h-[90vh] overflow-y-auto text-left">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full bg-white text-[#444444] flex items-center justify-center hover:bg-white/80 transition-colors shadow-2xs"
        >
          <X className="w-4 h-4" />
        </button>

        {submitted ? (
          <div className="py-12 text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-[#BDC28A]/20 text-[#8D935A] flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-serif-kr font-medium text-[#222222]">
              ESG 제휴 문의가 접수되었습니다.
            </h3>
            <p className="text-xs text-[#666666] max-w-md mx-auto">
              담당자 확인 후 24시간 이내에 입력하신 이메일과 연락처로 맞춤 제안서 및 견적을 전달해드리겠습니다.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 text-xs font-cormorant tracking-widest text-[#8D935A] uppercase">
                <Building2 className="w-3.5 h-3.5" />
                <span>ESG & Corporate Solution</span>
              </div>
              <h2 className="text-2xl font-serif-kr font-light text-[#222222]">
                기업 ESG 제휴 및 대량 구매 견적 문의
              </h2>
              <p className="text-xs text-[#666666] font-light">
                친환경 생분해 화분, 기업 로고 각인, 3D 필라멘트 등 기업 맞춤형 제휴 솔루션을 제안합니다.
              </p>
            </div>

            {/* Form Fields */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-medium text-[#333333] block mb-1">
                  기업 / 기관명 *
                </label>
                <input
                  required
                  type="text"
                  placeholder="(주)담양글로벌"
                  value={form.companyName}
                  onChange={(e) => setForm({ ...form, companyName: e.target.value })}
                  className="w-full text-xs px-3.5 py-2.5 rounded-xl bg-white border border-[#E7DED2] focus:outline-none focus:border-[#BDC28A]"
                />
              </div>

              <div>
                <label className="text-xs font-medium text-[#333333] block mb-1">
                  담당자 성함 *
                </label>
                <input
                  required
                  type="text"
                  placeholder="홍길동 팀장"
                  value={form.contactName}
                  onChange={(e) => setForm({ ...form, contactName: e.target.value })}
                  className="w-full text-xs px-3.5 py-2.5 rounded-xl bg-white border border-[#E7DED2] focus:outline-none focus:border-[#BDC28A]"
                />
              </div>

              <div>
                <label className="text-xs font-medium text-[#333333] block mb-1">
                  이메일 주소 *
                </label>
                <input
                  required
                  type="email"
                  placeholder="contact@company.com"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full text-xs px-3.5 py-2.5 rounded-xl bg-white border border-[#E7DED2] focus:outline-none focus:border-[#BDC28A]"
                />
              </div>

              <div>
                <label className="text-xs font-medium text-[#333333] block mb-1">
                  연락처 *
                </label>
                <input
                  required
                  type="tel"
                  placeholder="010-0000-0000"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="w-full text-xs px-3.5 py-2.5 rounded-xl bg-white border border-[#E7DED2] focus:outline-none focus:border-[#BDC28A]"
                />
              </div>
            </div>

            {/* Interest Category */}
            <div className="space-y-2">
              <label className="text-xs font-medium text-[#333333] block">
                관심 카테고리 (복수 선택 가능)
              </label>
              <div className="flex flex-wrap gap-2">
                {[
                  '생분해 화분 단체 선물',
                  '기업 로고 레이저 각인',
                  '생분해 3D 필라멘트 원료',
                  'ESG 임직원 가드닝 워크숍',
                ].map((cat) => {
                  const isSelected = form.interestCategory.includes(cat);
                  return (
                    <button
                      type="button"
                      key={cat}
                      onClick={() => handleCategoryToggle(cat)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-pretendard transition-all ${
                        isSelected
                          ? 'bg-[#BDC28A] text-white border border-[#BDC28A]'
                          : 'bg-white text-[#555555] border border-[#E7DED2]'
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quantity */}
            <div>
              <label className="text-xs font-medium text-[#333333] block mb-1">
                예상 수량 / 일정
              </label>
              <select
                value={form.quantity}
                onChange={(e) => setForm({ ...form, quantity: e.target.value })}
                className="w-full text-xs px-3.5 py-2.5 rounded-xl bg-white border border-[#E7DED2] focus:outline-none focus:border-[#BDC28A]"
              >
                <option value="30~50개">30~50개 소규모 단체</option>
                <option value="50~100개">50~100개 (추천)</option>
                <option value="100~500개">100~500개 기업 행사/답례품</option>
                <option value="500개 이상">500개 이상 연간 파트너십</option>
              </select>
            </div>

            {/* Message */}
            <div>
              <label className="text-xs font-medium text-[#333333] block mb-1">
                추가 요청사항 / 문의 내용
              </label>
              <textarea
                rows={3}
                placeholder="기업 로고 및 희망 배송일 등 자유롭게 기재해주세요."
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full text-xs p-3.5 rounded-xl bg-white border border-[#E7DED2] focus:outline-none focus:border-[#BDC28A]"
              />
            </div>

            {/* Submit */}
            <div className="pt-2">
              <button
                type="submit"
                className="w-full py-3.5 rounded-xl bg-[#BDC28A] text-white text-xs font-pretendard font-medium flex items-center justify-center gap-2 hover:bg-[#A8AD73] transition-all shadow-md cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>ESG 맞춤 견적 신청하기</span>
              </button>
            </div>

          </form>
        )}

      </div>
    </div>
  );
};
