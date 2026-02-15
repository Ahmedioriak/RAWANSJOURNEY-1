'use client';

import React from 'react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
  onQuickOrder: (product: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart, onQuickOrder }) => {
  return (
    <div className="group relative bg-white overflow-hidden luxury-border transition-all duration-700 hover:shadow-[0_20px_50px_rgba(212,175,55,0.15)] flex flex-col">
      <div className="relative h-[400px] overflow-hidden">
        <img 
          src={product.imageUrl} 
          alt={product.name} 
          className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-1000"
        />
        <div className="absolute inset-0 border-[10px] border-transparent group-hover:border-[#D4AF37]/20 transition-all duration-700"></div>
        {!product.inStock && (
          <div className="absolute inset-0 bg-[#1a0f08]/40 backdrop-blur-[4px] flex items-center justify-center">
            <span className="cinzel bg-white text-[#1a0f08] px-8 py-3 font-bold tracking-widest border border-[#D4AF37]">SOLD OUT</span>
          </div>
        )}
        <div className="absolute bottom-0 left-0 w-full p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-500 bg-gradient-to-t from-[#1a0f08] to-transparent flex flex-col gap-3">
          <button 
            disabled={!product.inStock}
            onClick={() => onQuickOrder(product)}
            className="w-full bg-[#D4AF37] text-[#1a0f08] py-4 cinzel font-black tracking-[0.2em] hover:bg-white transition-all disabled:opacity-50"
          >
            طلب سريع الآن
          </button>
          <button 
            disabled={!product.inStock}
            onClick={() => onAddToCart(product)}
            className="w-full bg-white/20 backdrop-blur-md text-white border border-white/30 py-3 cinzel font-bold tracking-[0.1em] hover:bg-white hover:text-[#1a0f08] transition-all disabled:opacity-50"
          >
            أضف للحقيبة
          </button>
        </div>
      </div>
      <div className="p-8 text-center bg-white flex-grow flex flex-col">
        <span className="text-[10px] uppercase tracking-[0.4em] text-[#D4AF37] mb-4 font-black">{product.category}</span>
        <h3 className="serif text-2xl font-bold mb-3 tracking-wide text-[#1a0f08] group-hover:text-[#D4AF37] transition-colors">{product.name}</h3>
        <p className="text-xs text-[#1a0f08]/50 mb-6 italic leading-relaxed px-4">{product.description}</p>
        <div className="mt-auto pt-4 border-t border-[#D4AF37]/10">
          <span className="cinzel text-xl font-medium tracking-widest text-[#1a0f08]">{product.price.toFixed(3)} <span className="text-xs">BHD</span></span>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;