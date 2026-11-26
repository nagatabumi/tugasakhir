'use client';

import React from 'react';
import Link from 'next/link';

export default function AboutPage() {
  return (
    <div className="py-12 sm:py-20 bg-[#F8F3E8] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 sm:space-y-24">
        {/* Hero Section */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#EADEC7] text-[#526B3B] text-xs font-bold uppercase tracking-widest border border-[#C9A45C]/40">
            <span>Warisan Sejak 1982</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-5xl font-extrabold text-[#6B4226]">
            Cerita & Dedikasi Pecel Bu Dar
          </h1>
          <p className="text-base sm:text-lg text-[#6B4226]/85 leading-relaxed">
            Menjaga keaslian cita rasa masakan Jawa Timur dengan cinta, resep turun-temurun, dan sayuran segar langsung dari kebun petani nusantara.
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-[#526B3B] via-[#C9A45C] to-[#526B3B] mx-auto rounded-full mt-2" />
        </div>

        {/* Section 1: The Story & Origin */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-[#FDFAF5]">
              <img
                src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1000&q=80"
                alt="Suasana Dapur Tradisional Pecel Bu Dar"
                className="w-full h-80 sm:h-96 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#462A17]/80 via-transparent to-transparent flex items-end p-6">
                <span className="text-white text-sm font-semibold italic">
                  &ldquo;Rasa lezat sejati berasal dari kesabaran mengolah rempah alami.&rdquo; — Bu Dar
                </span>
              </div>
            </div>
            {/* Stamp decoration */}
            <div className="absolute -bottom-5 -right-5 bg-[#C9A45C] text-[#462A17] font-serif font-extrabold p-4 rounded-2xl shadow-lg border-2 border-white rotate-6 text-center">
              <span className="block text-2xl font-black">40+</span>
              <span className="text-xs uppercase tracking-wider font-sans font-bold">Tahun Tradisi</span>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-5">
            <span className="text-xs font-bold uppercase tracking-widest text-[#526B3B]">
              Awal Mula Perjalanan
            </span>
            <h2 className="font-serif text-2xl sm:text-4xl font-extrabold text-[#6B4226] leading-snug">
              Bermula dari Warung Tenda Sederhana di Sudut Stadion Gajayana, Malang
            </h2>
            <p className="text-sm sm:text-base text-[#6B4226]/80 leading-relaxed">
              Kisah Pecel Bu Dar bermula lebih dari 40 tahun yang lalu, tepatnya pada tahun 1982. Berbekal resep ulekan bumbu kacang warisan sang nenek dari tanah Madiun, Ibu Sudarmadji (Bu Dar) merintis warung pecel kecil dengan menggunakan daun pisang pincuk.
            </p>
            <p className="text-sm sm:text-base text-[#6B4226]/80 leading-relaxed">
              Kelezatan bumbu kacang sangrai yang harum berpadu kencur segar dan daun jeruk purut segera memikat lidah para warga kota. Hingga kini, Pecel Bu Dar terus mempertahankan resep otentik yang sama tanpa mengurangi sedikit pun kualitas bahan dan cara pengolahannya.
            </p>
            <div className="pt-2 flex items-center gap-4 text-[#526B3B] font-bold text-sm">
              <span>🌾 100% Kacang Lokal Berkualitas</span>
              <span>•</span>
              <span>🍃 Daun Pisang Alami</span>
            </div>
          </div>
        </div>

        {/* Section 2: Kitchen & Food Preparation Process */}
        <div className="bg-[#FDFAF5] rounded-3xl p-8 sm:p-14 border border-[#C9A45C]/35 space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-[#526B3B]">
              Dapur Kami
            </span>
            <h2 className="font-serif text-2xl sm:text-4xl font-extrabold text-[#6B4226]">
              Proses Pembuatan yang Penuh Ketelitian
            </h2>
            <p className="text-sm text-[#6B4226]/80">
              Setiap piring pecel yang tersaji di hadapan Anda melewati 4 tahapan kualitas ketat:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Step 1 */}
            <div className="bg-[#F8F3E8] p-6 rounded-2xl border border-[#C9A45C]/30 space-y-3">
              <span className="w-9 h-9 rounded-full bg-[#526B3B] text-white flex items-center justify-center font-bold text-sm">
                01
              </span>
              <h3 className="font-serif text-lg font-bold text-[#6B4226]">
                Pilihan Sayur Petani
              </h3>
              <p className="text-xs sm:text-sm text-[#6B4226]/75 leading-relaxed">
                Kangkung sawah, tauge renyah, kacang panjang muda, dan kembang turi dipetik setiap subuh dari mitra petani lokal.
              </p>
            </div>

            {/* Step 2 */}
            <div className="bg-[#F8F3E8] p-6 rounded-2xl border border-[#C9A45C]/30 space-y-3">
              <span className="w-9 h-9 rounded-full bg-[#526B3B] text-white flex items-center justify-center font-bold text-sm">
                02
              </span>
              <h3 className="font-serif text-lg font-bold text-[#6B4226]">
                Sangrai Kacang Tradisional
              </h3>
              <p className="text-xs sm:text-sm text-[#6B4226]/75 leading-relaxed">
                Kacang tanah disangrai dengan kayu bakar hingga matang merata tanpa minyak berlebih demi aroma khas yang wangi dan gurih.
              </p>
            </div>

            {/* Step 3 */}
            <div className="bg-[#F8F3E8] p-6 rounded-2xl border border-[#C9A45C]/30 space-y-3">
              <span className="w-9 h-9 rounded-full bg-[#526B3B] text-white flex items-center justify-center font-bold text-sm">
                03
              </span>
              <h3 className="font-serif text-lg font-bold text-[#6B4226]">
                Ulekan Bumbu Rempah
              </h3>
              <p className="text-xs sm:text-sm text-[#6B4226]/75 leading-relaxed">
                Diulek dengan cabai segar, kencur pilihan, daun jeruk purut muda, dan gula kelapa aren asli Jawa Timur bertekstur medok legit.
              </p>
            </div>

            {/* Step 4 */}
            <div className="bg-[#F8F3E8] p-6 rounded-2xl border border-[#C9A45C]/30 space-y-3">
              <span className="w-9 h-9 rounded-full bg-[#526B3B] text-white flex items-center justify-center font-bold text-sm">
                04
              </span>
              <h3 className="font-serif text-lg font-bold text-[#6B4226]">
                Penyajian Higienis
              </h3>
              <p className="text-xs sm:text-sm text-[#6B4226]/75 leading-relaxed">
                Disajikan hangat dengan nasi pulen, rempeyek renyah, dan lauk komplit menggunakan kemasan ramah lingkungan yang rapi.
              </p>
            </div>
          </div>
        </div>

        {/* Section 3: Brand Values & Quality Commitments */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-[#FDFAF5] p-8 rounded-3xl border border-[#C9A45C]/30 space-y-4">
            <div className="w-12 h-12 rounded-xl bg-[#526B3B]/15 text-[#526B3B] flex items-center justify-center text-2xl font-bold">
              ❤️
            </div>
            <h3 className="font-serif text-xl font-bold text-[#6B4226]">
              Autentik Tanpa Kompromi
            </h3>
            <p className="text-sm text-[#6B4226]/75 leading-relaxed">
              Kami tidak pernah mengganti bahan rempah asli dengan perisa instan. Resep bumbu kacang kami diwariskan turun-temurun dan dijaga konsistensinya.
            </p>
          </div>

          <div className="bg-[#FDFAF5] p-8 rounded-3xl border border-[#C9A45C]/30 space-y-4">
            <div className="w-12 h-12 rounded-xl bg-[#526B3B]/15 text-[#526B3B] flex items-center justify-center text-2xl font-bold">
              🌱
            </div>
            <h3 className="font-serif text-xl font-bold text-[#6B4226]">
              Dukungan untuk Petani Lokal
            </h3>
            <p className="text-sm text-[#6B4226]/75 leading-relaxed">
              Lebih dari 90% pasokan kacang, sayuran, dan rempah kami beli langsung dari kelompok tani lokal di Jawa Timur dengan harga yang adil.
            </p>
          </div>

          <div className="bg-[#FDFAF5] p-8 rounded-3xl border border-[#C9A45C]/30 space-y-4">
            <div className="w-12 h-12 rounded-xl bg-[#526B3B]/15 text-[#526B3B] flex items-center justify-center text-2xl font-bold">
              🤝
            </div>
            <h3 className="font-serif text-xl font-bold text-[#6B4226]">
              Pelayanan Sepenuh Hati
            </h3>
            <p className="text-sm text-[#6B4226]/75 leading-relaxed">
              Bagi kami, setiap pelanggan adalah keluarga yang datang bertamu. Kepuasan, kebersihan, dan senyuman Anda adalah prioritas utama kami.
            </p>
          </div>
        </div>

        {/* CTA Banner */}
        <div className="bg-[#462A17] text-[#FDFAF5] rounded-3xl p-8 sm:p-12 border-2 border-[#C9A45C] text-center space-y-6">
          <h2 className="font-serif text-2xl sm:text-4xl font-extrabold text-white">
            Ingin Merasakan Sendiri Kelezatannya?
          </h2>
          <p className="text-sm sm:text-base text-[#EADEC7] max-w-xl mx-auto">
            Jangan lewatkan kenikmatan sejati hidangan khas Jawa Timur. Pesan online sekarang dan nikmati bersama orang tersayang.
          </p>
          <div className="pt-2">
            <Link
              href="/menu"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-[#526B3B] hover:bg-[#3B4D2A] text-white font-bold text-base shadow-lg transition-all"
            >
              <span>Lihat Menu & Pesan</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
