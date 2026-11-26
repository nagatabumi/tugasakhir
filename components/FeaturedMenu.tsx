'use client';

import React from 'react';
import Link from 'next/link';
import { PRODUCTS } from '@/data/products';
import { ProductCard } from '@/components/ProductCard';

export const FeaturedMenu: React.FC = () => {
  // Show popular items or top 6 items
  const featured = PRODUCTS.filter((p) => p.isPopular).slice(0, 6);

  return (
    <section className="py-16 md:py-24 bg-[#F8F3E8] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#EADEC7] text-[#526B3B] text-xs font-bold uppercase tracking-widest border border-[#C9A45C]/40">
            <span>Paling Banyak Dipesan</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#6B4226]">
            Menu Favorit Pilihan Pelanggan
          </h2>
          <p className="text-sm sm:text-base text-[#6B4226]/80 leading-relaxed">
            Dari racikan nasi pecel komplit legendaris hingga pelengkap tempe goreng dan minuman segar pelepas dahaga.
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-[#526B3B] via-[#C9A45C] to-[#526B3B] mx-auto rounded-full mt-4" />
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* View All Button */}
        <div className="mt-12 sm:mt-16 text-center">
          <Link
            href="/menu"
            className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-[#6B4226] hover:bg-[#462A17] text-[#FDFAF5] font-bold text-base shadow-lg hover:shadow-xl transition-all duration-200 border-2 border-[#C9A45C] transform hover:-translate-y-0.5"
          >
            <span>Jelajahi Semua Menu ({PRODUCTS.length} Pilihan)</span>
            <svg className="w-5 h-5 text-[#C9A45C]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
};
