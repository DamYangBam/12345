import React, { useState } from 'react';
import { Product } from '../types';
import { PRODUCTS } from '../data/products';
import { ProductDetailModal } from './ProductDetailModal';
import { Eye, ShoppingBag, Sparkles, Star } from 'lucide-react';

interface ProductsSectionProps {
  onAddToCart: (product: Product, quantity: number, customEngraving?: string) => void;
}

export const ProductsSection: React.FC<ProductsSectionProps> = ({ onAddToCart }) => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const categories = [
    { id: 'all', name: '전체 보기' },
    { id: 'indoor', name: '실내용 대나무 화분' },
    { id: 'diy', name: 'DIY 심기 키트' },
    { id: 'eco_pot', name: '생분해성 화분' },
    { id: 'filament', name: '3D 프린터 필라멘트' },
  ];

  const filteredProducts = activeCategory === 'all'
    ? PRODUCTS
    : PRODUCTS.filter((p) => p.category === activeCategory);

  return (
    <section id="products" className="py-24 bg-white border-t border-[#E7DED2]/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-12">
          <span className="text-xs font-cormorant tracking-[0.3em] uppercase text-[#8D935A]">
            Curated Plant Collection
          </span>
          <h2 className="text-2xl sm:text-3xl font-serif-kr font-light text-[#222222] tracking-tight">
            담양밤부 시그니처 라인업
          </h2>
          <div className="w-10 h-[1px] bg-[#BDC28A] mx-auto my-2" />
          <p className="text-xs sm:text-sm text-[#666666] font-light leading-relaxed">
            가격보다 감성과 가치를 우선으로 디자인된 지속가능한 식물 컬렉션. <br className="hidden sm:inline" />
            자신만의 보물 같은 공간을 채워줄 제품을 만나보세요.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 rounded-full text-xs font-pretendard tracking-wider transition-all cursor-pointer ${
                activeCategory === cat.id
                  ? 'bg-[#BDC28A] text-white shadow-xs'
                  : 'bg-[#F8F6F1] text-[#666666] border border-[#E7DED2] hover:border-[#BDC28A] hover:text-[#222222]'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="group bg-[#F8F6F1] rounded-2xl provence-border p-4 flex flex-col justify-between hover:shadow-lg transition-all duration-300 text-left"
            >
              <div className="space-y-4">
                {/* Product Image Frame */}
                <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-white">
                  <img
                    src={product.image}
                    alt={product.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  
                  {product.badge && (
                    <span className="absolute top-2.5 left-2.5 bg-white/90 backdrop-blur-xs text-[#8D935A] text-[9px] font-pretendard font-medium tracking-wider px-2.5 py-0.5 rounded-full border border-[#E7DED2]">
                      {product.badge}
                    </span>
                  )}

                  {/* Hover Quick View Overlay */}
                  <div className="absolute inset-0 bg-black/20 backdrop-blur-2xs opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-2">
                    <button
                      onClick={() => setSelectedProduct(product)}
                      className="px-3.5 py-2 rounded-full bg-white text-[#222222] text-xs font-pretendard flex items-center gap-1.5 shadow-md hover:bg-[#F8F6F1] transition-all cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5 text-[#BDC28A]" />
                      <span>자세히 보기</span>
                    </button>
                  </div>
                </div>

                {/* Info Text */}
                <div className="space-y-1.5 pt-1">
                  <div className="flex items-center justify-between text-[11px] text-[#888888]">
                    <span className="font-cormorant tracking-widest uppercase">
                      {product.englishName}
                    </span>
                    <div className="flex items-center gap-1 text-[#8D935A]">
                      <Star className="w-3 h-3 fill-current" />
                      <span className="font-medium text-[#444444]">{product.rating}</span>
                    </div>
                  </div>

                  <h3 className="text-base font-serif-kr font-normal text-[#222222] line-clamp-1">
                    {product.name}
                  </h3>

                  <p className="text-xs text-[#666666] font-light leading-relaxed line-clamp-2">
                    {product.summary}
                  </p>
                </div>
              </div>

              {/* Price & Add to Cart Footer */}
              <div className="pt-4 mt-4 border-t border-[#E7DED2]/80 flex items-center justify-between">
                <div>
                  <span className="text-sm font-serif-kr font-medium text-[#8D935A]">
                    {product.price.toLocaleString()}원
                  </span>
                  {product.originalPrice && (
                    <span className="text-[11px] text-[#999999] line-through ml-1.5">
                      {product.originalPrice.toLocaleString()}원
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => setSelectedProduct(product)}
                    className="p-2 rounded-lg bg-white border border-[#E7DED2] text-[#555555] hover:border-[#BDC28A] hover:text-[#8D935A] transition-colors"
                    title="상세정보"
                  >
                    <Eye className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => onAddToCart(product, 1)}
                    className="p-2 rounded-lg bg-[#BDC28A] text-white hover:bg-[#A8AD73] transition-colors shadow-2xs"
                    title="장바구니 담기"
                  >
                    <ShoppingBag className="w-4 h-4" />
                  </button>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>

      {/* Product Quick View Detail Modal */}
      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={onAddToCart}
      />
    </section>
  );
};
