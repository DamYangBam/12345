/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { CartItem, Product } from './types';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { BrandStorySection } from './components/BrandStorySection';
import { OurValueSection } from './components/OurValueSection';
import { ProductsSection } from './components/ProductsSection';
import { DIYExperienceSection } from './components/DIYExperienceSection';
import { WhyBambooSection } from './components/WhyBambooSection';
import { ESGSection } from './components/ESGSection';
import { CustomerReviewSection } from './components/CustomerReviewSection';
import { InstagramSection } from './components/InstagramSection';
import { StoreExperienceModal } from './components/StoreExperienceModal';
import { ESGInquiryModal } from './components/ESGInquiryModal';
import { CartDrawer } from './components/CartDrawer';
import { Footer } from './components/Footer';

export default function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isStoreModalOpen, setIsStoreModalOpen] = useState(false);
  const [isESGModalOpen, setIsESGModalOpen] = useState(false);

  const handleAddToCart = (product: Product, quantity: number, customEngraving?: string) => {
    setCartItems((prev) => {
      // Check if item already exists with same engraving
      const existingIdx = prev.findIndex(
        (item) => item.product.id === product.id && item.customEngraving === customEngraving
      );

      if (existingIdx > -1) {
        const updated = [...prev];
        updated[existingIdx].quantity += quantity;
        return updated;
      }

      return [
        ...prev,
        {
          product,
          quantity,
          customEngraving,
        },
      ];
    });

    setIsCartOpen(true);
  };

  const handleUpdateQuantity = (index: number, newQty: number) => {
    setCartItems((prev) => {
      const updated = [...prev];
      updated[index].quantity = newQty;
      return updated;
    });
  };

  const handleRemoveItem = (index: number) => {
    setCartItems((prev) => prev.filter((_, i) => i !== index));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const totalCartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F6F1] text-[#444444] font-pretendard flex flex-col selection:bg-[#BDC28A]/30 selection:text-[#222222]">
      
      {/* Header */}
      <Header
        cartCount={totalCartCount}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenStoreModal={() => setIsStoreModalOpen(true)}
        onOpenESGModal={() => setIsESGModalOpen(true)}
      />

      {/* Main Content Flow */}
      <main className="flex-grow">
        {/* 1. Hero Section */}
        <HeroSection
          onExploreClick={() => scrollToSection('products')}
          onDiyClick={() => scrollToSection('diy-experience')}
        />

        {/* 2. Brand Story */}
        <BrandStorySection />

        {/* 3. Our Value */}
        <OurValueSection />

        {/* 4. Products */}
        <ProductsSection onAddToCart={handleAddToCart} />

        {/* 5. DIY Experience */}
        <DIYExperienceSection onAddToCart={handleAddToCart} />

        {/* 6. Why Bamboo */}
        <WhyBambooSection />

        {/* 7. ESG Section */}
        <ESGSection onOpenESGModal={() => setIsESGModalOpen(true)} />

        {/* 8. Customer Reviews */}
        <CustomerReviewSection />

        {/* 9. Instagram Gallery */}
        <InstagramSection />
      </main>

      {/* Footer */}
      <Footer
        onOpenStoreModal={() => setIsStoreModalOpen(true)}
        onOpenESGModal={() => setIsESGModalOpen(true)}
      />

      {/* Modals & Drawers */}
      <StoreExperienceModal
        isOpen={isStoreModalOpen}
        onClose={() => setIsStoreModalOpen(false)}
      />

      <ESGInquiryModal
        isOpen={isESGModalOpen}
        onClose={() => setIsESGModalOpen(false)}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />

    </div>
  );
}
