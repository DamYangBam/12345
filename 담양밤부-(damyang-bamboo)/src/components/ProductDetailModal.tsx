import React, { useState } from 'react';
import { Product } from '../types';
import { X, Sun, Droplets, Wind, Sparkles, ShoppingBag, Check, ShieldCheck, Heart } from 'lucide-react';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, quantity: number, customEngraving?: string) => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  onClose,
  onAddToCart,
}) => {
  if (!product) return null;

  const [quantity, setQuantity] = useState(1);
  const [engravingText, setEngravingText] = useState('');
  const [addedSuccess, setAddedSuccess] = useState(false);

  const handleAdd = () => {
    onAddToCart(product, quantity, engravingText);
    setAddedSuccess(true);
    setTimeout(() => {
      setAddedSuccess(false);
      onClose();
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs animate-fadeIn">
      <div className="relative w-full max-w-3xl bg-[#F8F6F1] rounded-2xl provence-moulding shadow-2xl overflow-hidden max-h-[90vh] flex flex-col md:flex-row">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-white/90 text-[#444444] flex items-center justify-center hover:bg-white transition-colors shadow-2xs"
          aria-label="닫기"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Product Image Section */}
        <div className="md:w-1/2 relative bg-white p-6 flex items-center justify-center border-b md:border-b-0 md:border-r border-[#E7DED2]">
          <div className="relative aspect-[4/3] w-full rounded-xl overflow-hidden">
            <img
              src={product.image}
              alt={product.name}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
            {product.badge && (
              <span className="absolute top-3 left-3 bg-[#BDC28A] text-white text-[10px] font-pretendard tracking-wider px-2.5 py-1 rounded-full uppercase">
                {product.badge}
              </span>
            )}
            
            {/* Carbon Metric Pill */}
            <div className="absolute bottom-3 left-3 bg-white/90 backdrop-blur-xs border border-[#E7DED2] px-3 py-1.5 rounded-lg flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-[#8D935A]" />
              <span className="text-[11px] font-pretendard text-[#333333]">
                연간 <strong className="text-[#8D935A]">{product.carbonOffsetKg}kg</strong> CO₂ 감축
              </span>
            </div>
          </div>
        </div>

        {/* Product Information Section */}
        <div className="md:w-1/2 p-6 sm:p-8 overflow-y-auto space-y-6 text-left">
          <div>
            <span className="text-[10px] font-cormorant tracking-widest text-[#8D935A] uppercase block">
              {product.englishName}
            </span>
            <h2 className="text-xl font-serif-kr font-medium text-[#222222] mt-1">
              {product.name}
            </h2>
            <div className="flex items-center gap-3 mt-2">
              <span className="text-lg font-serif-kr font-medium text-[#8D935A]">
                {product.price.toLocaleString()}원
              </span>
              {product.originalPrice && (
                <span className="text-xs text-[#999999] line-through">
                  {product.originalPrice.toLocaleString()}원
                </span>
              )}
            </div>
          </div>

          <p className="text-xs text-[#555555] font-light leading-relaxed">
            {product.description}
          </p>

          {/* Plant Care Guide (if applicable) */}
          {product.careGuide && (
            <div className="p-4 rounded-xl bg-white border border-[#E7DED2] space-y-2.5">
              <span className="text-[11px] font-pretendard font-medium text-[#222222] block border-b border-[#E7DED2]/50 pb-1.5">
                🌿 대나무 케어 가이드 (Plant Care)
              </span>
              <div className="grid grid-cols-2 gap-2 text-[11px] text-[#555555]">
                <div className="flex items-center gap-1.5">
                  <Sun className="w-3.5 h-3.5 text-[#BDC28A]" />
                  <span>일조량: {product.careGuide.sunlight}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Droplets className="w-3.5 h-3.5 text-[#BDC28A]" />
                  <span>물주기: {product.careGuide.watering}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Wind className="w-3.5 h-3.5 text-[#BDC28A]" />
                  <span>습도: {product.careGuide.humidity}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#BDC28A]" />
                  <span>난이도: {product.careGuide.difficulty}</span>
                </div>
              </div>
            </div>
          )}

          {/* Key Features List */}
          <div className="space-y-1.5">
            <span className="text-[11px] font-medium text-[#333333]">제품 핵심 포인트:</span>
            <ul className="space-y-1 text-[11px] text-[#666666] font-light">
              {product.features.map((feat, idx) => (
                <li key={idx} className="flex items-start gap-1.5">
                  <span className="text-[#8D935A]">•</span>
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Custom Engraving Option */}
          <div className="space-y-1.5">
            <label className="text-[11px] font-medium text-[#333333] block">
              나무 네임택 각인 문구 (선택 / 최대 15자)
            </label>
            <input
              type="text"
              placeholder="예: 지은이의 작은 대나무숲"
              maxLength={15}
              value={engravingText}
              onChange={(e) => setEngravingText(e.target.value)}
              className="w-full text-xs px-3 py-2 rounded-lg bg-white border border-[#E7DED2] focus:outline-none focus:border-[#BDC28A] text-[#444444]"
            />
          </div>

          {/* Quantity & Add to Cart Action */}
          <div className="pt-2 flex items-center gap-3">
            <div className="flex items-center border border-[#E7DED2] rounded-lg bg-white">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="px-3 py-2 text-xs text-[#555555] hover:bg-[#F8F6F1]"
              >
                -
              </button>
              <span className="px-3 py-2 text-xs font-medium text-[#222222]">
                {quantity}
              </span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="px-3 py-2 text-xs text-[#555555] hover:bg-[#F8F6F1]"
              >
                +
              </button>
            </div>

            <button
              onClick={handleAdd}
              disabled={addedSuccess}
              className="flex-1 py-3 px-4 rounded-xl bg-[#BDC28A] text-white text-xs font-pretendard tracking-wider hover:bg-[#A8AD73] transition-all flex items-center justify-center gap-2 shadow-xs"
            >
              {addedSuccess ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>담기 완료!</span>
                </>
              ) : (
                <>
                  <ShoppingBag className="w-4 h-4" />
                  <span>장바구니 담기 ({(product.price * quantity).toLocaleString()}원)</span>
                </>
              )}
            </button>
          </div>

        </div>

      </div>
    </div>
  );
};
