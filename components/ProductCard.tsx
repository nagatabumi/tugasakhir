'use client';

import React, { useState } from 'react';
import { Product } from '@/types';
import { useCart } from '@/context/CartContext';
import { FORMAT_CURRENCY } from '@/data/products';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useCart();
  const [isAdding, setIsAdding] = useState(false);

  const handleAddToCart = () => {
    setIsAdding(true);
    addToCart(product, 1);
    setTimeout(() => {
      setIsAdding(false);
    }, 700);
  };

  return (
    <div className="group bg-[#FDFAF5] rounded-3xl overflow-hidden border border-[#C9A45C]/35 hover:border-[#C9A45C] shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between transform hover:-translate-y-1">
      {/* Top Image Container */}
      <div className="relative h-52 sm:h-56 overflow-hidden bg-[#EADEC7]">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-500 ease-out"
          loading="lazy"
        />

        {/* Gradient overlay for contrast */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />

        {/* Top Badges */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
          <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#462A17]/85 backdrop-blur-xs text-[#FDFAF5] border border-[#C9A45C]/50 shadow-xs">
            {product.categoryLabel}
          </span>
          {product.isPopular && (
            <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-[#C9A45C] text-[#462A17] shadow-sm flex items-center gap-1">
              <span>★</span> Terlaris
            </span>
          )}
        </div>

        {/* Bottom Floating Info inside Image */}
        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white text-xs font-medium">
          <div className="flex items-center gap-1 bg-black/50 backdrop-blur-xs px-2.5 py-1 rounded-lg">
            <span className="text-[#C9A45C]">★</span>
            <span className="font-bold">{product.rating.toFixed(1)}</span>
            <span className="text-white/70">({product.reviewCount})</span>
          </div>
          {product.isSpicy && (
            <div className="bg-[#6B4226]/80 backdrop-blur-xs px-2 py-1 rounded-lg flex items-center gap-1 text-red-300">
              <span>🌶️</span> Pedas Gurih
            </div>
          )}
        </div>
      </div>

      {/* Card Content */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        <div className="space-y-2">
          <h3 className="font-serif text-lg sm:text-xl font-bold text-[#6B4226] group-hover:text-[#526B3B] transition-colors line-clamp-1">
            {product.name}
          </h3>
          <p className="text-xs sm:text-sm text-[#6B4226]/75 line-clamp-2 leading-relaxed">
            {product.description}
          </p>
        </div>

        {/* Portion / Time meta */}
        <div className="flex items-center gap-3 text-xs text-[#6B4226]/60 border-t border-[#6B4226]/10 pt-3">
          {product.portion && (
            <span className="flex items-center gap-1">
              <span>🍽️</span> {product.portion}
            </span>
          )}
          {product.prepTime && (
            <span className="flex items-center gap-1">
              <span>⏱️</span> {product.prepTime}
            </span>
          )}
        </div>

        {/* Price and Add to Cart Action */}
        <div className="flex items-center justify-between pt-2">
          <div>
            <span className="text-[11px] block uppercase text-[#526B3B] font-semibold tracking-wider">
              Harga
            </span>
            <span className="font-serif text-xl sm:text-2xl font-extrabold text-[#6B4226]">
              {FORMAT_CURRENCY(product.price)}
            </span>
          </div>

          <button
            onClick={handleAddToCart}
            disabled={isAdding}
            type="button"
            className={`inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full font-bold text-xs sm:text-sm transition-all duration-200 shadow-md ${
              isAdding
                ? 'bg-[#C9A45C] text-[#462A17] scale-95'
                : 'bg-[#526B3B] hover:bg-[#3B4D2A] text-white hover:shadow-lg transform active:scale-95'
            }`}
            aria-label={`Tambah ${product.name} ke keranjang`}
          >
            {isAdding ? (
              <>
                <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                <span>Ditambahkan!</span>
              </>
            ) : (
              <>
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
                </svg>
                <span>+ Keranjang</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
