'use client';

import React from 'react';
import { useCart } from '@/context/CartContext';

export const Toast: React.FC = () => {
  const { toastMessage, dismissToast } = useCart();

  if (!toastMessage) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 max-w-md animate-bounce-in shadow-2xl">
      <div className="flex items-center gap-3 bg-[#6B4226] text-[#F8F3E8] px-5 py-4 rounded-2xl border-2 border-[#C9A45C] shadow-lg">
        <span className="flex-shrink-0 w-8 h-8 rounded-full bg-[#526B3B] text-white flex items-center justify-center font-bold text-sm shadow">
          ✓
        </span>
        <p className="text-sm font-medium pr-2 leading-relaxed">{toastMessage}</p>
        <button
          onClick={dismissToast}
          aria-label="Tutup notifikasi"
          className="text-[#EADEC7] hover:text-white transition-colors p-1"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
    </div>
  );
};
