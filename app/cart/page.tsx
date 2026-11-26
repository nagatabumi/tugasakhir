'use client';

import React from 'react';
import Link from 'next/link';
import { useCart } from '@/context/CartContext';
import { CartItem } from '@/components/CartItem';
import { FORMAT_CURRENCY, BUSINESS_INFO } from '@/data/products';

export default function CartPage() {
  const { items, totalPrice, totalItems, clearCart, isHydrated } = useCart();

  // If not yet hydrated, show simple skeleton/loading to avoid flicker
  if (!isHydrated) {
    return (
      <div className="py-20 text-center text-[#6B4226]">
        <div className="w-10 h-10 border-4 border-[#526B3B] border-t-transparent rounded-full animate-spin mx-auto mb-4" />
        <p className="font-serif text-lg">Memuat keranjang Anda...</p>
      </div>
    );
  }

  const isFreeDelivery = totalPrice >= BUSINESS_INFO.freeDeliveryThreshold;
  const deliveryCost = isFreeDelivery ? 0 : BUSINESS_INFO.deliveryFee;
  const grandTotal = totalPrice + (items.length > 0 ? deliveryCost : 0);
  const remainingForFreeDelivery = Math.max(
    0,
    BUSINESS_INFO.freeDeliveryThreshold - totalPrice
  );

  return (
    <div className="py-10 sm:py-16 bg-[#F8F3E8] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Page Title */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#6B4226]/15 pb-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EADEC7] text-[#526B3B] text-xs font-bold uppercase tracking-wider mb-2">
              <span>Pesanan Anda</span>
            </div>
            <h1 className="font-serif text-3xl sm:text-4xl font-extrabold text-[#6B4226]">
              Keranjang Belanja
            </h1>
          </div>
          {items.length > 0 && (
            <button
              onClick={() => {
                if (window.confirm('Apakah Anda yakin ingin mengosongkan seluruh keranjang?')) {
                  clearCart();
                }
              }}
              className="text-xs sm:text-sm text-red-600 hover:text-red-800 font-semibold flex items-center gap-1.5 self-start sm:self-auto bg-red-50 hover:bg-red-100 px-3.5 py-2 rounded-xl transition-colors border border-red-200"
            >
              <span>Kosongkan Keranjang</span>
            </button>
          )}
        </div>

        {items.length === 0 ? (
          /* Empty Cart State */
          <div className="bg-[#FDFAF5] rounded-3xl p-12 sm:p-16 text-center border-2 border-dashed border-[#C9A45C]/50 max-w-lg mx-auto space-y-5 shadow-xs">
            <div className="w-24 h-24 rounded-full bg-[#EADEC7] text-[#526B3B] flex items-center justify-center text-4xl mx-auto shadow-inner">
              🛒
            </div>
            <div className="space-y-2">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#6B4226]">
                Keranjang Belanja Kosong
              </h2>
              <p className="text-sm text-[#6B4226]/75 leading-relaxed">
                Anda belum memilih hidangan lezat apapun. Yuk, jelajahi pilihan pecel otentik dan aneka lauk gurih kami!
              </p>
            </div>
            <div className="pt-2">
              <Link
                href="/menu"
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-[#526B3B] hover:bg-[#3B4D2A] text-white font-bold text-sm sm:text-base shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-0.5"
              >
                <span>Pilih Menu Sekarang</span>
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </Link>
            </div>
          </div>
        ) : (
          /* Filled Cart State: Two Column Layout */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Column: Cart Items List */}
            <div className="lg:col-span-8 space-y-4">
              {/* Free delivery progress banner */}
              <div className="bg-[#FDFAF5] p-4 rounded-2xl border border-[#C9A45C]/40 shadow-xs flex items-center gap-3">
                <span className="text-2xl">🎁</span>
                <div className="flex-1 text-xs sm:text-sm text-[#6B4226]">
                  {isFreeDelivery ? (
                    <span className="font-bold text-[#526B3B]">
                      Selamat! Pesanan Anda memenuhi syarat GRATIS Ongkir lokal!
                    </span>
                  ) : (
                    <span>
                      Tambahkan{' '}
                      <strong className="text-[#526B3B]">
                        {FORMAT_CURRENCY(remainingForFreeDelivery)}
                      </strong>{' '}
                      lagi untuk mendapatkan promo <strong>Gratis Ongkir</strong>!
                    </span>
                  )}
                </div>
              </div>

              {/* Items List */}
              <div className="space-y-3">
                {items.map((item) => (
                  <CartItem key={item.product.id} item={item} />
                ))}
              </div>

              {/* Continue Shopping Button */}
              <div className="pt-4">
                <Link
                  href="/menu"
                  className="inline-flex items-center gap-2 text-sm font-bold text-[#526B3B] hover:text-[#3B4D2A] transition-colors"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                  </svg>
                  <span>Tambah Menu Lainnya</span>
                </Link>
              </div>
            </div>

            {/* Right Column: Order Summary Card */}
            <div className="lg:col-span-4 bg-[#FDFAF5] p-6 sm:p-7 rounded-3xl border-2 border-[#C9A45C]/40 shadow-md space-y-6 sticky top-24">
              <h2 className="font-serif text-xl font-bold text-[#6B4226] border-b border-[#6B4226]/10 pb-3">
                Ringkasan Belanja
              </h2>

              <div className="space-y-3 text-sm text-[#6B4226]">
                <div className="flex justify-between">
                  <span>Total Item:</span>
                  <span className="font-bold">{totalItems} porsi</span>
                </div>
                <div className="flex justify-between">
                  <span>Subtotal Menu:</span>
                  <span className="font-bold">{FORMAT_CURRENCY(totalPrice)}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span>Estimasi Ongkir:</span>
                  <span className="font-bold">
                    {isFreeDelivery ? (
                      <span className="text-[#526B3B] uppercase text-xs font-bold">
                        Gratis
                      </span>
                    ) : (
                      FORMAT_CURRENCY(deliveryCost)
                    )}
                  </span>
                </div>
                <div className="pt-3 border-t border-[#6B4226]/15 flex justify-between items-baseline">
                  <span className="font-serif text-lg font-bold text-[#6B4226]">
                    Total Bayar:
                  </span>
                  <span className="font-serif text-2xl font-extrabold text-[#526B3B]">
                    {FORMAT_CURRENCY(grandTotal)}
                  </span>
                </div>
              </div>

              {/* Guarantees list */}
              <div className="bg-[#F8F3E8] p-3.5 rounded-xl border border-[#C9A45C]/30 text-xs text-[#6B4226]/80 space-y-1.5">
                <div className="flex items-center gap-1.5 text-[#526B3B] font-semibold">
                  <span>✓</span> Pesan online cepat & mudah
                </div>
                <div className="flex items-center gap-1.5 text-[#526B3B] font-semibold">
                  <span>✓</span> Konfirmasi otomatis via WhatsApp
                </div>
                <div className="flex items-center gap-1.5 text-[#526B3B] font-semibold">
                  <span>✓</span> Bayar di tempat (COD) atau Transfer
                </div>
              </div>

              {/* Proceed to Checkout CTA */}
              <Link
                href="/checkout"
                className="w-full inline-flex items-center justify-center gap-2 py-4 rounded-full bg-[#526B3B] hover:bg-[#3B4D2A] text-white font-bold text-base shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-0.5 active:translate-y-0"
              >
                <span>Lanjut ke Pembayaran</span>
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
