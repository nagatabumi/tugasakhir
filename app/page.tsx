import React from 'react';
import Link from 'next/link';
import { Hero } from '@/components/Hero';
import { FeaturedMenu } from '@/components/FeaturedMenu';
import { Testimonials } from '@/components/Testimonials';
import { BUSINESS_INFO } from '@/data/products';

export default function HomePage() {
  return (
    <div className="space-y-0">
      {/* 1. Hero Section */}
      <Hero />

      {/* 2. Why Choose Us Section */}
      <section className="py-16 md:py-24 bg-[#FDFAF5] border-b border-[#C9A45C]/25 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#EADEC7] text-[#526B3B] text-xs font-bold uppercase tracking-widest border border-[#C9A45C]/40">
              <span>Keunggulan Kami</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#6B4226]">
              Mengapa Memilih Pecel Bu Dar?
            </h2>
            <p className="text-sm sm:text-base text-[#6B4226]/80 leading-relaxed">
              Kami berkomitmen menyajikan kuliner tradisional nusantara terbaik dengan dedikasi pada kesegaran, kebersihan, dan cita rasa autentik.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Card 1 */}
            <div className="bg-[#F8F3E8] p-8 rounded-3xl border border-[#C9A45C]/35 hover:border-[#C9A45C] hover:shadow-xl transition-all duration-300 group">
              <div className="w-14 h-14 rounded-2xl bg-[#526B3B] text-white flex items-center justify-center text-2xl font-bold shadow-md mb-6 group-hover:scale-110 transition-transform">
                🥜
              </div>
              <h3 className="font-serif text-xl font-bold text-[#6B4226] mb-3">
                Bumbu Kacang Ulekan Tradisional
              </h3>
              <p className="text-sm text-[#6B4226]/75 leading-relaxed">
                Kacang tanah pilihan disangrai tanpa minyak berlebih, dipadu daun jeruk purut, kencur segar, dan gula kelapa aren asli Jawa.
              </p>
            </div>

            {/* Card 2 */}
            <div className="bg-[#F8F3E8] p-8 rounded-3xl border border-[#C9A45C]/35 hover:border-[#C9A45C] hover:shadow-xl transition-all duration-300 group">
              <div className="w-14 h-14 rounded-2xl bg-[#526B3B] text-white flex items-center justify-center text-2xl font-bold shadow-md mb-6 group-hover:scale-110 transition-transform">
                🥬
              </div>
              <h3 className="font-serif text-xl font-bold text-[#6B4226] mb-3">
                Sayuran Segar Harian
              </h3>
              <p className="text-sm text-[#6B4226]/75 leading-relaxed">
                Dipasok setiap pagi dari petani lokal. Sayuran direbus pas sehingga tetap renyah, hijau alami, dan kaya akan nutrisi serat.
              </p>
            </div>

            {/* Card 3 */}
            <div className="bg-[#F8F3E8] p-8 rounded-3xl border border-[#C9A45C]/35 hover:border-[#C9A45C] hover:shadow-xl transition-all duration-300 group">
              <div className="w-14 h-14 rounded-2xl bg-[#526B3B] text-white flex items-center justify-center text-2xl font-bold shadow-md mb-6 group-hover:scale-110 transition-transform">
                🛡️
              </div>
              <h3 className="font-serif text-xl font-bold text-[#6B4226] mb-3">
                100% Halal & Higienis
              </h3>
              <p className="text-sm text-[#6B4226]/75 leading-relaxed">
                Dapur bersih dengan standar kebersihan tinggi. Bebas dari MSG buatan berlebihan, bahan pengawet, maupun pewarna kimia sintetis.
              </p>
            </div>

            {/* Card 4 */}
            <div className="bg-[#F8F3E8] p-8 rounded-3xl border border-[#C9A45C]/35 hover:border-[#C9A45C] hover:shadow-xl transition-all duration-300 group">
              <div className="w-14 h-14 rounded-2xl bg-[#526B3B] text-white flex items-center justify-center text-2xl font-bold shadow-md mb-6 group-hover:scale-110 transition-transform">
                🛵
              </div>
              <h3 className="font-serif text-xl font-bold text-[#6B4226] mb-3">
                Pesan Cepat via WhatsApp
              </h3>
              <p className="text-sm text-[#6B4226]/75 leading-relaxed">
                Pilih menu di website, checkout dalam hitungan detik, dan pesanan terhubung otomatis ke WhatsApp kami untuk proses antar cepat.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Featured Menu Section */}
      <FeaturedMenu />

      {/* 4. Promotional Banner Section */}
      <section className="py-14 bg-gradient-to-r from-[#462A17] via-[#6B4226] to-[#462A17] text-white relative overflow-hidden">
        {/* Subtle decorative circles */}
        <div className="absolute top-0 right-1/4 w-80 h-80 bg-[#C9A45C]/15 rounded-full blur-2xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="bg-[#FDFAF5]/10 border-2 border-[#C9A45C] rounded-3xl p-8 sm:p-12 backdrop-blur-xs flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="space-y-4 text-center lg:text-left max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#C9A45C] text-[#462A17] text-xs font-bold uppercase tracking-wider">
                <span>🔥 Promo Spesial Online</span>
              </div>
              <h3 className="font-serif text-2xl sm:text-4xl font-extrabold text-[#FDFAF5] leading-tight">
                Gratis Ongkir untuk Pemesanan di Atas Rp 75.000!
              </h3>
              <p className="text-sm sm:text-base text-[#EADEC7] leading-relaxed">
                Nikmati hidangan pecel hangat bersama keluarga atau rekan kerja. Pesan sekarang melalui website dan dapatkan bonus 1 bungkus Rempeyek Kacang Renyah gratis.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
              <Link
                href="/menu"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-[#526B3B] hover:bg-[#3B4D2A] text-white font-bold text-base shadow-xl transition-all duration-200 transform hover:scale-105"
              >
                <span>Klaim Promo & Pesan</span>
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Customer Testimonials Section */}
      <Testimonials />

      {/* 6. Bottom Call to Action Section */}
      <section className="py-20 bg-[#F8F3E8] text-center relative">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="w-16 h-16 rounded-full bg-[#526B3B] text-white flex items-center justify-center text-3xl font-bold mx-auto border-2 border-[#C9A45C] shadow-lg">
            🌾
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-extrabold text-[#6B4226]">
            Siap Menikmati Kelezatan Tradisional?
          </h2>
          <p className="text-base sm:text-lg text-[#6B4226]/80 max-w-2xl mx-auto leading-relaxed">
            Pesan sekarang dan rasakan kehangatan bumbu pecel asli racikan Bu Dar langsung di meja makan Anda.
          </p>
          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/menu"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-9 py-4 rounded-full bg-[#526B3B] hover:bg-[#3B4D2A] text-white font-bold text-base shadow-xl transition-all duration-200 transform hover:-translate-y-0.5"
            >
              <span>Buka Menu & Order</span>
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
            </Link>
            <a
              href={`https://wa.me/${BUSINESS_INFO.whatsappRaw}?text=${encodeURIComponent(
                'Halo Pecel Bu Dar, saya ingin bertanya tentang menu dan pemesanan katering.'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-[#FDFAF5] hover:bg-[#EADEC7] text-[#6B4226] font-semibold text-base border-2 border-[#6B4226]/20 transition-all duration-200"
            >
              <span>Tanya via WhatsApp</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
