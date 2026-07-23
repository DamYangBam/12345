import React, { useState } from 'react';
import { CartItem } from '../types';
import { X, Trash2, ShoppingBag, Sparkles, CheckCircle2, ArrowRight, ShieldCheck, Gift } from 'lucide-react';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (index: number, newQty: number) => void;
  onRemoveItem: (index: number) => void;
  onClearCart: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}) => {
  if (!isOpen) return null;

  const [giftWrapping, setGiftWrapping] = useState(true);
  const [checkoutComplete, setCheckoutComplete] = useState(false);

  const subtotal = cartItems.reduce(
    (acc, item) => acc + item.product.price * item.quantity,
    0
  );
  const totalCarbon = cartItems.reduce(
    (acc, item) => acc + item.product.carbonOffsetKg * item.quantity,
    0
  );

  const shippingFee = subtotal >= 50000 || cartItems.length === 0 ? 0 : 3000;
  const totalPrice = subtotal + shippingFee;

  const handleCheckout = () => {
    setCheckoutComplete(true);
    setTimeout(() => {
      onClearCart();
      setCheckoutComplete(false);
      onClose();
    }, 3000);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="absolute inset-0 bg-black/40 backdrop-blur-2xs transition-opacity animate-fadeIn"
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-[#F8F6F1] shadow-2xl flex flex-col justify-between text-left">
          
          {/* Header */}
          <div className="p-6 bg-white border-b border-[#E7DED2] flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-[#8D935A]" />
              <h2 className="text-base font-serif-kr font-medium text-[#222222]">
                장바구니 ({cartItems.length})
              </h2>
            </div>
            <button
              onClick={onClose}
              className="p-1 text-[#888888] hover:text-[#222222] rounded-full hover:bg-[#F8F6F1]"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {checkoutComplete ? (
            <div className="flex-1 p-8 flex flex-col items-center justify-center text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-[#BDC28A]/20 text-[#8D935A] flex items-center justify-center">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-serif-kr font-medium text-[#222222]">
                주문이 완료되었습니다!
              </h3>
              <p className="text-xs text-[#666666] leading-relaxed">
                담양에서 갓 채취한 친환경 생분해 패키징으로 정성껏 포장하여 발송해드리겠습니다.
              </p>
            </div>
          ) : (
            <>
              {/* Cart Items List */}
              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {cartItems.length === 0 ? (
                  <div className="py-20 text-center space-y-3">
                    <ShoppingBag className="w-10 h-10 text-[#CCCCCC] mx-auto" />
                    <p className="text-xs text-[#888888] font-light">
                      장바구니가 비어 있습니다.
                    </p>
                  </div>
                ) : (
                  cartItems.map((item, index) => (
                    <div
                      key={index}
                      className="p-4 rounded-xl bg-white border border-[#E7DED2] flex gap-3 relative"
                    >
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        referrerPolicy="no-referrer"
                        className="w-16 h-16 object-cover rounded-lg shrink-0 border border-[#E7DED2]"
                      />

                      <div className="flex-1 space-y-1 pr-6">
                        <h4 className="text-xs font-serif-kr font-medium text-[#222222]">
                          {item.product.name}
                        </h4>
                        {item.customEngraving && (
                          <span className="text-[10px] text-[#8D935A] block">
                            각인: "{item.customEngraving}"
                          </span>
                        )}
                        <span className="text-xs text-[#8D935A] font-medium block">
                          {(item.product.price * item.quantity).toLocaleString()}원
                        </span>

                        {/* Qty controller */}
                        <div className="flex items-center gap-2 pt-1">
                          <button
                            onClick={() => onUpdateQuantity(index, Math.max(1, item.quantity - 1))}
                            className="w-5 h-5 rounded border border-[#E7DED2] text-xs flex items-center justify-center text-[#555555]"
                          >
                            -
                          </button>
                          <span className="text-xs font-medium text-[#222222]">{item.quantity}</span>
                          <button
                            onClick={() => onUpdateQuantity(index, item.quantity + 1)}
                            className="w-5 h-5 rounded border border-[#E7DED2] text-xs flex items-center justify-center text-[#555555]"
                          >
                            +
                          </button>
                        </div>
                      </div>

                      <button
                        onClick={() => onRemoveItem(index)}
                        className="absolute top-3 right-3 text-[#CCCCCC] hover:text-red-400"
                        title="삭제"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))
                )}

                {/* Gift Option Toggle */}
                {cartItems.length > 0 && (
                  <div className="p-4 rounded-xl bg-white border border-[#E7DED2] space-y-2">
                    <label className="flex items-center justify-between cursor-pointer">
                      <div className="flex items-center gap-2">
                        <Gift className="w-4 h-4 text-[#8D935A]" />
                        <span className="text-xs font-medium text-[#222222]">
                          친환경 한지 & 삼베 보자기 선물 포장 (무료)
                        </span>
                      </div>
                      <input
                        type="checkbox"
                        checked={giftWrapping}
                        onChange={(e) => setGiftWrapping(e.target.checked)}
                        className="accent-[#BDC28A]"
                      />
                    </label>
                    <p className="text-[10px] text-[#777777] font-light leading-snug">
                      담양 자연 한지와 삼베 끈으로 정갈하게 리본 포장되어 소중한 분께 바로 선물할 수 있습니다.
                    </p>
                  </div>
                )}
              </div>

              {/* Footer Summary */}
              {cartItems.length > 0 && (
                <div className="p-6 bg-white border-t border-[#E7DED2] space-y-4">
                  {/* Carbon Badge */}
                  <div className="p-3 rounded-lg bg-[#BDC28A]/15 border border-[#BDC28A]/30 flex items-center gap-2 text-xs text-[#444444]">
                    <Sparkles className="w-4 h-4 text-[#8D935A] shrink-0" />
                    <span>
                      이 주문으로 연간 <strong className="text-[#8D935A]">{totalCarbon.toFixed(1)}kg</strong> 의 CO₂ 감축에 동참하셨습니다.
                    </span>
                  </div>

                  <div className="space-y-1.5 text-xs text-[#555555]">
                    <div className="flex justify-between">
                      <span>상품 금액</span>
                      <span>{subtotal.toLocaleString()}원</span>
                    </div>
                    <div className="flex justify-between">
                      <span>배송비 (5만원 이상 무료)</span>
                      <span>{shippingFee === 0 ? '무료' : `${shippingFee.toLocaleString()}원`}</span>
                    </div>
                    <div className="flex justify-between text-sm font-serif-kr font-bold text-[#222222] pt-2 border-t border-[#E7DED2]">
                      <span>총 결제 금액</span>
                      <span className="text-[#8D935A]">{totalPrice.toLocaleString()}원</span>
                    </div>
                  </div>

                  <button
                    onClick={handleCheckout}
                    className="w-full py-3.5 rounded-xl bg-[#BDC28A] text-white text-xs font-pretendard font-medium flex items-center justify-center gap-2 hover:bg-[#A8AD73] transition-colors shadow-md cursor-pointer"
                  >
                    <span>주문 및 결제하기</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </>
          )}

        </div>
      </div>
    </div>
  );
};
