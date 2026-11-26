'use client';

import React from 'react';
import Link from 'next/link';
import { BUSINESS_INFO } from '@/data/products';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#462A17] text-[#FDFAF5] pt-16 pb-10 border-t-4 border-[#C9A45C]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Badges / Guarantees */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pb-12 border-b border-[#F8F3E8]/15 mb-12">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#526B3B] text-white flex items-center justify-center font-bold text-lg border border-[#C9A45C]">
              🥗
            </div>
            <div>
              <h4 className="text-sm font-bold text-[#EADEC7]">Sayuran Segar</h4>
              <p className="text-xs text-[#EADEC7]/70">Dipetik & direbus harian</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#526B3B] text-white flex items-center justify-center font-bold text-lg border border-[#C9A45C]">
              🥜
            </div>
            <div>
              <h4 className="text-sm font-bold text-[#EADEC7]">Bumbu Asli</h4>
              <p className="text-xs text-[#EADEC7]/70">Kacang sangrai resep 1982</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#526B3B] text-white flex items-center justify-center font-bold text-lg border border-[#C9A45C]">
              ✨
            </div>
            <div>
              <h4 className="text-sm font-bold text-[#EADEC7]">100% Halal & Alami</h4>
              <p className="text-xs text-[#EADEC7]/70">Tanpa bahan pengawet</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#526B3B] text-white flex items-center justify-center font-bold text-lg border border-[#C9A45C]">
              ⚡
            </div>
            <div>
              <h4 className="text-sm font-bold text-[#EADEC7]">Pesan Cepat WA</h4>
              <p className="text-xs text-[#EADEC7]/70">Siap kirim hangat</p>
            </div>
          </div>
        </div>

        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12">
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center">
              <img
                src="/images/logo-pecel-bu-dar.jpg"
                alt="Warung Pecel Bu Dar"
                width={180}
                height={90}
                className="h-20 w-auto object-contain"
              />
            </div>
            <p className="text-sm text-[#EADEC7]/85 leading-relaxed max-w-md">
              Menghadirkan kelezatan masakan tradisional nusantara khas Jawa Timur dengan racikan bumbu kacang medok warisan keluarga sejak 1982. Selalu segar, gurih, dan penuh kehangatan cinta rasa rumahan.
            </p>
            <div className="pt-2 flex items-center gap-3">
              <a
                href={`https://wa.me/${BUSINESS_INFO.whatsappRaw}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#526B3B] text-white text-xs font-semibold hover:bg-[#3B4D2A] transition-colors border border-[#C9A45C]/50"
              >
                <span>WhatsApp Kami</span>
              </a>
              <span className="text-xs text-[#C9A45C]">Online Setiap Hari</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-base font-serif font-bold text-[#C9A45C] mb-4 tracking-wide">
              Navigasi Menu
            </h4>
            <ul className="space-y-2.5 text-sm text-[#EADEC7]/80">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Beranda
                </Link>
              </li>
              <li>
                <Link href="/menu" className="hover:text-white transition-colors">
                  Daftar Menu
                </Link>
              </li>
              <li>
                <Link href="/cart" className="hover:text-white transition-colors">
                  Keranjang Belanja
                </Link>
              </li>
              <li>
                <Link href="/checkout" className="hover:text-white transition-colors">
                  Formulir Pesanan
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  Cerita Kami (About)
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">
                  Kontak & Lokasi
                </Link>
              </li>
            </ul>
          </div>

          {/* Operational Hours */}
          <div>
            <h4 className="text-base font-serif font-bold text-[#C9A45C] mb-4 tracking-wide">
              Jam Operasional
            </h4>
            <ul className="space-y-2 text-sm text-[#EADEC7]/80">
              <li className="flex justify-between border-b border-[#F8F3E8]/10 pb-1.5">
                <span>Senin - Jumat:</span>
                <span className="font-semibold text-white">07.00 - 20.00</span>
              </li>
              <li className="flex justify-between border-b border-[#F8F3E8]/10 pb-1.5">
                <span>Sabtu - Minggu:</span>
                <span className="font-semibold text-white">06.00 - 20.00</span>
              </li>
              <li className="pt-2 text-xs text-[#C9A45C]">
                Melayani makan di tempat (Dine-in), bawa pulang (Takeaway), & pengiriman (Delivery).
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="text-base font-serif font-bold text-[#C9A45C] mb-4 tracking-wide">
              Hubungi Kami
            </h4>
            <div className="space-y-2.5 text-sm text-[#EADEC7]/80">
              <p className="leading-snug">
                <strong className="text-white block mb-0.5">Alamat:</strong>
                {BUSINESS_INFO.address}
              </p>
              <p>
                <strong className="text-white block mb-0.5">Telepon / WhatsApp:</strong>
                <a
                  href={`https://wa.me/${BUSINESS_INFO.whatsappRaw}`}
                  className="text-[#C9A45C] hover:underline"
                >
                  {BUSINESS_INFO.phone}
                </a>
              </p>
              <p>
                <strong className="text-white block mb-0.5">Email:</strong>
                {BUSINESS_INFO.email}
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-[#F8F3E8]/15 flex flex-col sm:flex-row items-center justify-between text-xs text-[#EADEC7]/60 gap-4">
          <p>© {new Date().getFullYear()} Pecel Bu Dar. Hak Cipta Dilindungi Undang-Undang. UMKM Indonesia Berkualitas.</p>
          <div className="flex items-center gap-4 text-[#C9A45C]">
            <span>100% Rasa Otentik Jawa Timur</span>
            <span>•</span>
            <span>Bumbu Kacang Segar Setiap Hari</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
