'use client';

import React from 'react';
import Link from 'next/link';

export const Hero: React.FC = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#F8F3E8] via-[#FDFAF5] to-[#F8F3E8] py-12 md:py-20 lg:py-24 border-b border-[#C9A45C]/20">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#C9A45C]/10 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#526B3B]/10 rounded-full blur-3xl pointer-events-none -ml-20 -mb-20" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Text & CTAs */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            {/* Pill Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#EADEC7]/70 border border-[#C9A45C] text-[#6B4226] text-xs sm:text-sm font-semibold tracking-wide">
              <span className="w-2 h-2 rounded-full bg-[#526B3B] animate-pulse" />
              <span>Kuliner Khas Jawa Timur • Resep Asli Sejak 1982</span>
            </div>

            {/* Main Headline */}
            <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-extrabold text-[#6B4226] leading-[1.15] tracking-tight">
              Authentic Indonesian Pecel,{' '}
              <span className="text-[#526B3B] italic block sm:inline">
                Made with Love.
              </span>
            </h1>

            {/* Supporting Text */}
            <p className="text-base sm:text-lg lg:text-xl text-[#6B4226]/85 max-w-2xl mx-auto lg:mx-0 font-normal leading-relaxed">
              Experience the traditional taste of Indonesian cuisine with fresh ingredients, crisp garden vegetables, crunchy rempeyek, and our secret homemade peanut sauce.
            </p>

            {/* Trust Highlights */}
            <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-4 text-xs sm:text-sm font-medium text-[#6B4226]">
              <div className="flex items-center gap-1.5 bg-[#FDFAF5] px-3 py-1.5 rounded-lg border border-[#C9A45C]/40 shadow-xs">
                <span className="text-[#C9A45C]">★</span>
                <span className="font-bold">4.9 / 5.0</span>
                <span className="text-xs text-[#6B4226]/70">(1.500+ Ulasan)</span>
              </div>
              <div className="flex items-center gap-1.5 bg-[#FDFAF5] px-3 py-1.5 rounded-lg border border-[#C9A45C]/40 shadow-xs">
                <span className="text-[#526B3B]">✓</span>
                <span>100% Halal & Tanpa Pengawet</span>
              </div>
              <div className="flex items-center gap-1.5 bg-[#FDFAF5] px-3 py-1.5 rounded-lg border border-[#C9A45C]/40 shadow-xs">
                <span className="text-[#526B3B]">🛵</span>
                <span>Siap Antar Hangat ke Rumah</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <Link
                href="/menu"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-[#526B3B] hover:bg-[#3B4D2A] text-white font-bold text-base shadow-lg hover:shadow-xl transition-all duration-200 transform hover:-translate-y-0.5"
              >
                <span>Pesan Sekarang (Order Now)</span>
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </Link>
              <Link
                href="/about"
                className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-full bg-[#FDFAF5] hover:bg-[#EADEC7] text-[#6B4226] font-semibold text-base border-2 border-[#6B4226]/20 transition-all duration-200"
              >
                Cerita Pecel Bu Dar
              </Link>
            </div>
          </div>

          {/* Right Column: Hero Visual Showcase */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Outer decorative ring */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-tr from-[#C9A45C] to-[#526B3B] transform rotate-3 scale-105 opacity-20 filter blur-sm" />

              {/* Main Image Frame */}
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-[#FDFAF5] bg-[#EADEC7]">
                <img
                  src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=1000&q=80"
                  alt="Authentic Indonesian Pecel Bu Dar dengan Bumbu Kacang Khas"
                  className="w-full h-80 sm:h-96 lg:h-[420px] object-cover hover:scale-105 transition-transform duration-500"
                />

                {/* Gradient Overlay for bottom text */}
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#462A17]/90 via-[#462A17]/40 to-transparent p-6 text-white">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-xs uppercase tracking-widest text-[#DEC07E] font-bold">
                        Pilihan Terlaris #1
                      </span>
                      <h3 className="font-serif text-xl font-bold">
                        Original Nasi Pecel Madiun
                      </h3>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-[#526B3B] text-white font-bold text-sm">
                      Rp 18.000
                    </span>
                  </div>
                </div>
              </div>

              {/* Floating Badge 1: Top Right */}
              <div className="absolute -top-4 -right-4 sm:-right-6 bg-[#FDFAF5] border-2 border-[#C9A45C] text-[#6B4226] p-3 rounded-2xl shadow-xl flex items-center gap-3 animate-float">
                <div className="w-10 h-10 rounded-xl bg-[#526B3B]/10 text-[#526B3B] flex items-center justify-center font-bold text-xl">
                  🥜
                </div>
                <div>
                  <p className="text-[11px] font-semibold text-[#526B3B] uppercase tracking-wider">
                    Bumbu Asli
                  </p>
                  <p className="text-xs sm:text-sm font-bold text-[#6B4226]">
                    Resep Ulekan 1982
                  </p>
                </div>
              </div>

              {/* Floating Badge 2: Bottom Left */}
              <div className="absolute -bottom-4 -left-4 sm:-left-6 bg-[#FDFAF5] border-2 border-[#C9A45C] text-[#6B4226] p-3 rounded-2xl shadow-xl flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#C9A45C]/20 text-[#6B4226] flex items-center justify-center font-bold text-xl">
                  🍃
                </div>
                <div>
                  <p className="text-[11px] font-semibold text-[#526B3B] uppercase tracking-wider">
                    Sayur Segar
                  </p>
                  <p className="text-xs sm:text-sm font-bold text-[#6B4226]">
                    Langsung dari Petani
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
