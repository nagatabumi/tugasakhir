'use client';

import React, { useState, useMemo } from 'react';
import { PRODUCTS, CATEGORIES } from '@/data/products';
import { ProductCard } from '@/components/ProductCard';

export default function MenuPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Filter products by category and search keyword
  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((product) => {
      const matchCategory =
        selectedCategory === 'all' || product.category === selectedCategory;
      const matchSearch =
        searchQuery.trim() === '' ||
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.categoryLabel.toLowerCase().includes(searchQuery.toLowerCase());

      return matchCategory && matchSearch;
    });
  }, [selectedCategory, searchQuery]);

  const handleResetFilters = () => {
    setSelectedCategory('all');
    setSearchQuery('');
  };

  return (
    <div className="py-10 sm:py-16 bg-[#F8F3E8] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Header Section */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#EADEC7] text-[#526B3B] text-xs font-bold uppercase tracking-widest border border-[#C9A45C]/40">
            <span>Daftar Menu Makanan & Minuman</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-5xl font-extrabold text-[#6B4226]">
            Katalog Kuliner Pecel Bu Dar
          </h1>
          <p className="text-sm sm:text-base text-[#6B4226]/80 leading-relaxed">
            Semua hidangan disiapkan dengan resep asli bumbu kacang sangrai, sayuran segar harian, dan rempah pilihan khas Jawa Timur.
          </p>
        </div>

        {/* Filter and Search Bar */}
        <div className="bg-[#FDFAF5] p-5 sm:p-7 rounded-3xl border border-[#C9A45C]/35 shadow-sm space-y-6">
          {/* Top row: Search input & Active count */}
          <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
            <div className="relative w-full sm:max-w-md">
              <input
                type="text"
                placeholder="Cari menu favoritmu (cth: pecel, ayam, tempe, es teh)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-11 pr-10 py-3 rounded-full bg-[#F8F3E8] border border-[#C9A45C]/50 text-[#6B4226] placeholder-[#6B4226]/50 text-sm focus:outline-none focus:ring-2 focus:ring-[#526B3B] focus:border-transparent transition-all"
              />
              <svg
                className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-[#6B4226]/50"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  aria-label="Bersihkan pencarian"
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[#6B4226]/50 hover:text-[#6B4226] text-xs font-bold"
                >
                  ✕
                </button>
              )}
            </div>

            <div className="text-xs sm:text-sm font-semibold text-[#6B4226]/75">
              Menampilkan <span className="text-[#526B3B] font-bold">{filteredProducts.length}</span> dari {PRODUCTS.length} menu
            </div>
          </div>

          {/* Bottom row: Category Filter Tabs */}
          <div className="flex flex-wrap gap-2 pt-2 border-t border-[#6B4226]/10">
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  type="button"
                  className={`px-4 sm:px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all duration-200 cursor-pointer ${
                    active
                      ? 'bg-[#526B3B] text-white shadow-md transform scale-105'
                      : 'bg-[#F8F3E8] text-[#6B4226] hover:bg-[#EADEC7] border border-[#C9A45C]/30'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Product Catalog Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          /* Empty Search / Filter State */
          <div className="bg-[#FDFAF5] rounded-3xl p-12 text-center border-2 border-dashed border-[#C9A45C]/50 max-w-lg mx-auto space-y-4">
            <div className="w-16 h-16 rounded-full bg-[#EADEC7] text-[#6B4226] flex items-center justify-center text-3xl mx-auto">
              🔍
            </div>
            <h3 className="font-serif text-2xl font-bold text-[#6B4226]">
              Menu Tidak Ditemukan
            </h3>
            <p className="text-sm text-[#6B4226]/75 leading-relaxed">
              Tidak ada menu yang sesuai dengan kata kunci &ldquo;{searchQuery}&rdquo;. Silakan coba kata kunci lain atau lihat seluruh menu kami.
            </p>
            <button
              onClick={handleResetFilters}
              className="px-6 py-2.5 rounded-full bg-[#526B3B] hover:bg-[#3B4D2A] text-white font-bold text-sm shadow transition-all"
            >
              Tampilkan Semua Menu
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
