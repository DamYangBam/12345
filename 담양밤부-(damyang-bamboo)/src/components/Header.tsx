import React, { useState, useEffect } from 'react';
import { ShoppingBag, MapPin, Menu, X, Sparkles, Leaf } from 'lucide-react';

interface HeaderProps {
  cartCount: number;
  onOpenCart: () => void;
  onOpenStoreModal: () => void;
  onOpenESGModal: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  cartCount,
  onOpenCart,
  onOpenStoreModal,
  onOpenESGModal,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: '브랜드 스토리', href: '#brand-story' },
    { name: '핵심 가치', href: '#our-value' },
    { name: '제품 라인업', href: '#products' },
    { name: 'DIY 체험 키트', href: '#diy-experience' },
    { name: '왜 대나무인가', href: '#why-bamboo' },
    { name: 'ESG 기업 솔루션', href: '#esg-solution' },
    { name: '고객 후기', href: '#reviews' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-[#F8F6F1]/95 backdrop-blur-md border-b border-[#E7DED2] shadow-xs py-3.5'
          : 'bg-[#F8F6F1]/80 backdrop-blur-xs border-b border-[#E7DED2]/60 py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo with French Provence serif styling */}
          <a href="#" className="group flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-[#BDC28A]/20 border border-[#BDC28A]/40 flex items-center justify-center text-[#BDC28A] transition-transform duration-300 group-hover:scale-105">
              <Leaf className="w-5 h-5 text-[#8D935A]" />
            </div>
            <div className="flex flex-col">
              <span className="font-cormorant text-xl sm:text-2xl font-light tracking-widest text-[#222222] uppercase">
                Damyang Bamboo
              </span>
              <span className="text-[10px] font-pretendard tracking-[0.25em] text-[#888888] -mt-1 font-light">
                담 양 밤 부
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-xs font-pretendard font-normal tracking-wider text-[#555555] hover:text-[#8D935A] transition-colors relative after:content-[''] after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[1px] after:bg-[#BDC28A] hover:after:w-full after:transition-all"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Action Buttons */}
          <div className="flex items-center gap-3 sm:gap-4">
            <button
              onClick={onOpenStoreModal}
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-pretendard text-[#444444] bg-white border border-[#E7DED2] hover:border-[#BDC28A] hover:text-[#8D935A] transition-all shadow-2xs"
            >
              <MapPin className="w-3.5 h-3.5 text-[#BDC28A]" />
              <span>담양 공간 방문</span>
            </button>

            <button
              onClick={onOpenESGModal}
              className="hidden md:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-pretendard text-[#444444] bg-[#DDE3C7]/40 border border-[#BDC28A]/40 hover:bg-[#DDE3C7]/80 transition-all shadow-2xs"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#8D935A]" />
              <span>ESG 기업 문의</span>
            </button>

            {/* Cart Trigger */}
            <button
              onClick={onOpenCart}
              className="relative p-2 text-[#444444] hover:text-[#8D935A] transition-colors rounded-full hover:bg-white/60"
              aria-label="장바구니"
            >
              <ShoppingBag className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute top-1 right-1 bg-[#BDC28A] text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center animate-pulse">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-[#444444] lg:hidden hover:text-[#8D935A] transition-colors"
              aria-label="메뉴 열기"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#F8F6F1] border-b border-[#E7DED2] px-6 py-6 space-y-4 animate-fadeIn">
          <div className="flex flex-col space-y-3 pb-4 border-b border-[#E7DED2]">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-sm font-pretendard text-[#444444] hover:text-[#8D935A] py-1 transition-colors"
              >
                {link.name}
              </a>
            ))}
          </div>

          <div className="flex flex-col gap-2 pt-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenStoreModal();
              }}
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg text-xs font-pretendard text-[#444444] bg-white border border-[#E7DED2]"
            >
              <MapPin className="w-4 h-4 text-[#BDC28A]" />
              <span>담양 플래그십 공간 안내</span>
            </button>

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenESGModal();
              }}
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg text-xs font-pretendard text-[#444444] bg-[#DDE3C7]/50 border border-[#BDC28A]/50"
            >
              <Sparkles className="w-4 h-4 text-[#8D935A]" />
              <span>ESG 기업 제휴 및 단체 맞춤 견적</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
