'use client';

import React from 'react';
import { CartItem as CartItemType } from '@/types';
import { useCart } from '@/context/CartContext';
import { FORMAT_CURRENCY } from '@/data/products';

interface CartItemProps {
  item: CartItemType;
}

export const CartItem: React.FC<CartItemProps> = ({ item }) => {
  const { updateQuantity, removeFromCart } = useCart();
  const { product, quantity, notes } = item;

  const itemSubtotal = product.price * quantity;

  return (
    <div className="bg-[#FDFAF5] p-4 sm:p-5 rounded-2xl border border-[#C9A45C]/35 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 transition-all duration-200 hover:border-[#C9A45C]">
      {/* Product Image and Details */}
      <div className="flex items-center gap-4 w-full sm:w-auto">
        <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-xl overflow-hidden bg-[#EADEC7] flex-shrink-0 border border-[#C9A45C]/40">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover" 
          />
        </div>
        <div className="space-y-1 flex-1">
          <span className="text-[11px] font-semibold text-[#526B3B] uppercase tracking-wider">
            {product.categoryLabel}
          </span>
          <h3 className="font-serif text-base sm:text-lg font-bold text-[#6B4226] line-clamp-1">
            {product.name}
          </h3>
          <p className="text-xs sm:text-sm text-[#6B4226]/80 font-medium">
            {FORMAT_CURRENCY(product.price)} <span className="text-xs text-[#6B4226]/50">/ porsi</span>
          </p>
          {notes && (
            <p className="text-xs text-[#526B3B] bg-[#526B3B]/10 px-2 py-0.5 rounded-md inline-block">
              Catatan: {notes}
            </p>
          )}
        </div>
      </div>

      {/* Quantity & Actions Row */}
      <div className="flex items-center justify-between sm:justify-end gap-6 w-full sm:w-auto pt-3 sm:pt-0 border-t sm:border-t-0 border-[#6B4226]/10">
        {/* Quantity Controls */}
        <div className="flex items-center gap-2 bg-[#F8F3E8] border border-[#C9A45C]/50 rounded-full p-1 shadow-inner">
          <button
            onClick={() => updateQuantity(product.id, quantity - 1)}
            aria-label="Kurangi jumlah"
            className="w-7 h-7 rounded-full bg-[#FDFAF5] hover:bg-[#6B4226] hover:text-[#FDFAF5] text-[#6B4226] flex items-center justify-center font-bold text-sm transition-colors"
          >
            -
          </button>
          <span className="w-8 text-center font-bold text-sm text-[#6B4226]">
            {quantity}
          </span>
          <button
            onClick={() => updateQuantity(product.id, quantity + 1)}
            aria-label="Tambah jumlah"
            className="w-7 h-7 rounded-full bg-[#526B3B] hover:bg-[#3B4D2A] text-white flex items-center justify-center font-bold text-sm transition-colors"
          >
            +
          </button>
        </div>

        {/* Item Total Subtotal */}
        <div className="text-right min-w-[100px]">
          <span className="text-[10px] block uppercase text-[#6B4226]/60 font-semibold">
            Subtotal
          </span>
          <span className="font-serif text-base sm:text-lg font-bold text-[#6B4226]">
            {FORMAT_CURRENCY(itemSubtotal)}
          </span>
        </div>

        {/* Remove Button */}
        <button
          onClick={() => removeFromCart(product.id)}
          aria-label={`Hapus ${product.name} dari keranjang`}
          className="p-2 text-red-500 hover:text-red-700 hover:bg-red-50 rounded-xl transition-colors"
          title="Hapus dari keranjang"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
            />
          </svg>
        </button>
      </div>
    </div>
  );
};
