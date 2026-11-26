'use client';

import React from 'react';
import { TESTIMONIALS } from '@/data/products';

export const Testimonials: React.FC = () => {
  return (
    <section className="py-16 md:py-24 bg-[#FDFAF5] border-y border-[#C9A45C]/30 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-72 h-72 bg-[#526B3B]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#EADEC7] text-[#526B3B] text-xs font-bold uppercase tracking-widest border border-[#C9A45C]/40">
            <span>Kata Mereka</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#6B4226]">
            Cerita & Kepuasan Pelanggan
          </h2>
          <p className="text-sm sm:text-base text-[#6B4226]/80 leading-relaxed">
            Kepercayaan pelanggan adalah kehormatan bagi kami untuk terus menjaga keaslian rasa dan kesegaran bahan setiap hari.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {TESTIMONIALS.map((testi) => (
            <div
              key={testi.id}
              className="bg-[#F8F3E8] p-6 rounded-3xl border border-[#C9A45C]/30 shadow-sm hover:shadow-md transition-all duration-200 flex flex-col justify-between"
            >
              <div className="space-y-4">
                {/* Rating Stars */}
                <div className="flex items-center gap-1 text-[#C9A45C]">
                  {[...Array(testi.rating)].map((_, i) => (
                    <span key={i} className="text-base">★</span>
                  ))}
                </div>

                {/* Comment */}
                <p className="text-sm text-[#6B4226]/85 italic leading-relaxed">
                  &ldquo;{testi.comment}&rdquo;
                </p>
              </div>

              {/* Author Info */}
              <div className="pt-6 border-t border-[#6B4226]/10 mt-6">
                <div className="flex items-center gap-3">
                  <img
                    src={testi.avatar}
                    alt={testi.name}
                    className="w-10 h-10 rounded-full object-cover border-2 border-[#C9A45C]"
                  />
                  <div>
                    <h4 className="font-serif font-bold text-sm text-[#6B4226]">
                      {testi.name}
                    </h4>
                    <p className="text-xs text-[#526B3B] font-medium">{testi.role}</p>
                  </div>
                </div>
                <div className="mt-2 text-[11px] text-[#6B4226]/60 flex items-center justify-between">
                  <span>Menu Favorit: <strong>{testi.favoriteDish}</strong></span>
                  <span>{testi.date}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Stats Row */}
        <div className="mt-14 pt-10 border-t border-[#6B4226]/10 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div>
            <div className="font-serif text-3xl sm:text-4xl font-extrabold text-[#526B3B]">
              40+
            </div>
            <p className="text-xs sm:text-sm text-[#6B4226]/75 mt-1 font-medium">
              Tahun Resep Warisan
            </p>
          </div>
          <div>
            <div className="font-serif text-3xl sm:text-4xl font-extrabold text-[#526B3B]">
              50.000+
            </div>
            <p className="text-xs sm:text-sm text-[#6B4226]/75 mt-1 font-medium">
              Porsi Pecel Terjual
            </p>
          </div>
          <div>
            <div className="font-serif text-3xl sm:text-4xl font-extrabold text-[#526B3B]">
              4.9 / 5.0
            </div>
            <p className="text-xs sm:text-sm text-[#6B4226]/75 mt-1 font-medium">
              Rating Kepuasan Rasa
            </p>
          </div>
          <div>
            <div className="font-serif text-3xl sm:text-4xl font-extrabold text-[#526B3B]">
              100%
            </div>
            <p className="text-xs sm:text-sm text-[#6B4226]/75 mt-1 font-medium">
              Bahan Alami & Halal
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
