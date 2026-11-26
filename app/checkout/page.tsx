'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useCart } from '@/context/CartContext';
import { BUSINESS_INFO, FORMAT_CURRENCY } from '@/data/products';
import { CheckoutFormData } from '@/types';

export default function CheckoutPage() {
  const { items, totalPrice, totalItems, clearCart, isHydrated } = useCart();

  const [formData, setFormData] = useState<CheckoutFormData>({
    customerName: '',
    whatsappNumber: '',
    deliveryAddress: '',
    orderType: 'delivery',
    paymentMethod: 'cod',
    orderNotes: '',
  });

  const [errors, setErrors] = useState<Partial<Record<keyof CheckoutFormData, string>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderCompleted, setOrderCompleted] = useState(false);
  const [generatedWaUrl, setGeneratedWaUrl] = useState<string>('');

  if (!isHydrated) {
    return (
      <div className="py-20 text-center text-[#6B4226]">
        <div className="w-10 h-10 border-4 border-[#526B3B] border-t-transparent rounded-full animate-spin mx-auto mb-4" />
        <p className="font-serif text-lg">Memuat halaman checkout...</p>
      </div>
    );
  }

  // If cart is empty and order hasn't just completed
  if (items.length === 0 && !orderCompleted) {
    return (
      <div className="py-20 bg-[#F8F3E8] min-h-screen">
        <div className="max-w-md mx-auto px-4 text-center bg-[#FDFAF5] p-10 rounded-3xl border border-[#C9A45C]/40 shadow-sm space-y-4">
          <div className="text-4xl">🛒</div>
          <h2 className="font-serif text-2xl font-bold text-[#6B4226]">
            Keranjang Masih Kosong
          </h2>
          <p className="text-sm text-[#6B4226]/80 leading-relaxed">
            Silakan pilih menu makanan terlebih dahulu sebelum melanjutkan ke proses pembayaran.
          </p>
          <div className="pt-2">
            <Link
              href="/menu"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#526B3B] hover:bg-[#3B4D2A] text-white font-bold text-sm shadow transition-all"
            >
              <span>Lihat Menu Makanan</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const isFreeDelivery = totalPrice >= BUSINESS_INFO.freeDeliveryThreshold;
  const deliveryCost = formData.orderType === 'delivery' ? (isFreeDelivery ? 0 : BUSINESS_INFO.deliveryFee) : 0;
  const grandTotal = totalPrice + deliveryCost;

  const validate = (): boolean => {
    const newErrors: Partial<Record<keyof CheckoutFormData, string>> = {};

    if (!formData.customerName.trim()) {
      newErrors.customerName = 'Nama lengkap wajib diisi.';
    } else if (formData.customerName.trim().length < 2) {
      newErrors.customerName = 'Nama minimal 2 karakter.';
    }

    if (!formData.whatsappNumber.trim()) {
      newErrors.whatsappNumber = 'Nomor WhatsApp wajib diisi.';
    } else {
      const cleanPhone = formData.whatsappNumber.replace(/[^0-9]/g, '');
      if (cleanPhone.length < 9 || cleanPhone.length > 15) {
        newErrors.whatsappNumber = 'Nomor WhatsApp tidak valid (9-15 digit).';
      }
    }

    if (formData.orderType === 'delivery' && !formData.deliveryAddress.trim()) {
      newErrors.deliveryAddress = 'Alamat pengiriman wajib diisi untuk layanan Delivery.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const generateWhatsAppMessage = (): string => {
    const orderId = `PBD-${Date.now().toString().slice(-6)}`;
    const dateFormatted = new Intl.DateTimeFormat('id-ID', {
      dateStyle: 'medium',
      timeStyle: 'short',
    }).format(new Date());

    let message = `*PESANAN ONLINE — PECEL BU DAR*\n`;
    message += `─────────────────────────\n`;
    message += `📋 *No. Pesanan:* #${orderId}\n`;
    message += `📅 *Waktu:* ${dateFormatted}\n\n`;

    message += `👤 *DATA PELANGGAN*\n`;
    message += `• Nama: *${formData.customerName.trim()}*\n`;
    message += `• WhatsApp: *${formData.whatsappNumber.trim()}*\n`;
    message += `• Jenis Pesanan: *${formData.orderType === 'delivery' ? '🛵 Pengiriman (Delivery)' : '🏪 Ambil Sendiri (Pickup)'}*\n`;
    
    if (formData.orderType === 'delivery') {
      message += `• Alamat Pengantaran:\n  _${formData.deliveryAddress.trim()}_\n`;
    }
    
    message += `• Metode Pembayaran: *${formData.paymentMethod === 'cod' ? '💵 Bayar di Tempat (COD)' : '💳 Transfer Bank / QRIS'}*\n\n`;

    message += `🍽️ *RINCIAN MENU (${totalItems} item)*\n`;
    items.forEach((item, index) => {
      const itemSub = item.product.price * item.quantity;
      message += `${index + 1}. *${item.product.name}*\n`;
      message += `   ${item.quantity}x @ ${FORMAT_CURRENCY(item.product.price)} = *${FORMAT_CURRENCY(itemSub)}*\n`;
      if (item.notes) {
        message += `   _Catatan: ${item.notes}_\n`;
      }
    });

    message += `\n─────────────────────────\n`;
    message += `Subtotal Menu: ${FORMAT_CURRENCY(totalPrice)}\n`;
    if (formData.orderType === 'delivery') {
      message += `Ongkos Kirim: ${isFreeDelivery ? 'GRATIS (Promo)' : FORMAT_CURRENCY(deliveryCost)}\n`;
    }
    message += `*TOTAL PEMBAYARAN: ${FORMAT_CURRENCY(grandTotal)}*\n`;
    message += `─────────────────────────\n`;

    if (formData.orderNotes.trim()) {
      message += `\n📝 *Catatan Tambahan:*\n"${formData.orderNotes.trim()}"\n`;
    }

    message += `\nMohon konfirmasi ketersediaan pesanan saya. Terima kasih! 🙏`;

    return message;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    const waText = generateWhatsAppMessage();
    const waUrl = `https://wa.me/${BUSINESS_INFO.whatsappRaw}?text=${encodeURIComponent(waText)}`;

    setGeneratedWaUrl(waUrl);

    // Open WhatsApp in a new tab
    if (typeof window !== 'undefined') {
      window.open(waUrl, '_blank');
    }

    // Set order completed state
    setOrderCompleted(true);
    setIsSubmitting(false);

    // Clear cart after slight delay so user sees confirmation
    setTimeout(() => {
      clearCart();
    }, 1000);
  };

  return (
    <div className="py-10 sm:py-16 bg-[#F8F3E8] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Title */}
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EADEC7] text-[#526B3B] text-xs font-bold uppercase tracking-wider mb-2">
            <span>Checkout Pesanan</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl font-extrabold text-[#6B4226]">
            Formulir Pemesanan Online
          </h1>
          <p className="text-sm text-[#6B4226]/80 mt-1">
            Lengkapi data di bawah ini. Pesanan Anda akan diformat secara otomatis dan dikirimkan langsung ke WhatsApp Pecel Bu Dar.
          </p>
        </div>

        {orderCompleted ? (
          /* Order Success State */
          <div className="bg-[#FDFAF5] rounded-3xl p-8 sm:p-12 border-2 border-[#526B3B] max-w-2xl mx-auto text-center space-y-6 shadow-xl animate-fadeIn">
            <div className="w-20 h-20 rounded-full bg-[#526B3B] text-white flex items-center justify-center text-3xl mx-auto shadow-md">
              ✓
            </div>
            <div className="space-y-2">
              <span className="text-xs font-bold uppercase tracking-widest text-[#526B3B]">
                Pesanan Berhasil Dibuat
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-extrabold text-[#6B4226]">
                Terima Kasih, {formData.customerName}!
              </h2>
              <p className="text-sm text-[#6B4226]/80 max-w-md mx-auto leading-relaxed">
                Tautan WhatsApp telah dibuka. Jika WhatsApp Anda belum terbuka secara otomatis, silakan klik tombol hijau di bawah ini untuk mengirim rincian pesanan.
              </p>
            </div>

            <div className="p-4 bg-[#F8F3E8] rounded-2xl border border-[#C9A45C]/40 text-left text-sm space-y-2">
              <div className="flex justify-between font-medium text-[#6B4226]">
                <span>Total Pembayaran:</span>
                <span className="font-bold text-[#526B3B] text-base">{FORMAT_CURRENCY(grandTotal)}</span>
              </div>
              <div className="flex justify-between text-xs text-[#6B4226]/75">
                <span>Metode:</span>
                <span>{formData.paymentMethod === 'cod' ? 'Cash on Delivery (COD)' : 'Transfer Bank / QRIS'}</span>
              </div>
              <div className="flex justify-between text-xs text-[#6B4226]/75">
                <span>Layanan:</span>
                <span>{formData.orderType === 'delivery' ? 'Pengiriman ke Rumah' : 'Ambil di Warung'}</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-2">
              <a
                href={generatedWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white font-bold text-sm sm:text-base shadow-lg transition-all"
              >
                <span>Buka WhatsApp Lagi</span>
              </a>
              <Link
                href="/menu"
                className="inline-flex items-center justify-center px-6 py-3.5 rounded-full bg-[#6B4226] hover:bg-[#462A17] text-[#FDFAF5] font-semibold text-sm transition-all"
              >
                Kembali ke Menu
              </Link>
            </div>
          </div>
        ) : (
          /* Form and Summary Grid */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Column: Form */}
            <div className="lg:col-span-7 bg-[#FDFAF5] p-6 sm:p-8 rounded-3xl border border-[#C9A45C]/35 shadow-sm space-y-6">
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* 1. Customer Name */}
                <div className="space-y-1.5">
                  <label
                    htmlFor="customerName"
                    className="block text-xs sm:text-sm font-bold text-[#6B4226]"
                  >
                    Nama Lengkap Pemesan <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="customerName"
                    type="text"
                    placeholder="Contoh: Budi Santoso"
                    value={formData.customerName}
                    onChange={(e) =>
                      setFormData({ ...formData, customerName: e.target.value })
                    }
                    className={`w-full px-4 py-3 rounded-2xl bg-[#F8F3E8] border text-sm text-[#6B4226] focus:outline-none focus:ring-2 focus:ring-[#526B3B] transition-all ${
                      errors.customerName
                        ? 'border-red-500 bg-red-50/30'
                        : 'border-[#C9A45C]/50'
                    }`}
                  />
                  {errors.customerName && (
                    <p className="text-xs text-red-600 font-medium">
                      {errors.customerName}
                    </p>
                  )}
                </div>

                {/* 2. WhatsApp Number */}
                <div className="space-y-1.5">
                  <label
                    htmlFor="whatsappNumber"
                    className="block text-xs sm:text-sm font-bold text-[#6B4226]"
                  >
                    Nomor WhatsApp Aktif <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="whatsappNumber"
                    type="tel"
                    placeholder="Contoh: 081234567890"
                    value={formData.whatsappNumber}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        whatsappNumber: e.target.value,
                      })
                    }
                    className={`w-full px-4 py-3 rounded-2xl bg-[#F8F3E8] border text-sm text-[#6B4226] focus:outline-none focus:ring-2 focus:ring-[#526B3B] transition-all ${
                      errors.whatsappNumber
                        ? 'border-red-500 bg-red-50/30'
                        : 'border-[#C9A45C]/50'
                    }`}
                  />
                  {errors.whatsappNumber && (
                    <p className="text-xs text-red-600 font-medium">
                      {errors.whatsappNumber}
                    </p>
                  )}
                </div>

                {/* 3. Order Type Selection */}
                <div className="space-y-2">
                  <span className="block text-xs sm:text-sm font-bold text-[#6B4226]">
                    Jenis Pemesanan <span className="text-red-500">*</span>
                  </span>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() =>
                        setFormData({ ...formData, orderType: 'delivery' })
                      }
                      className={`p-4 rounded-2xl border-2 text-left transition-all ${
                        formData.orderType === 'delivery'
                          ? 'bg-[#526B3B]/10 border-[#526B3B] text-[#3B4D2A] font-bold shadow-xs'
                          : 'bg-[#F8F3E8] border-[#C9A45C]/40 text-[#6B4226]'
                      }`}
                    >
                      <div className="text-xl mb-1">🛵</div>
                      <div className="text-sm font-bold">Delivery (Antar)</div>
                      <div className="text-xs text-[#6B4226]/70 mt-0.5">
                        {isFreeDelivery ? 'Gratis Ongkir' : 'Ongkir Rp 10.000'}
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        setFormData({ ...formData, orderType: 'pickup' })
                      }
                      className={`p-4 rounded-2xl border-2 text-left transition-all ${
                        formData.orderType === 'pickup'
                          ? 'bg-[#526B3B]/10 border-[#526B3B] text-[#3B4D2A] font-bold shadow-xs'
                          : 'bg-[#F8F3E8] border-[#C9A45C]/40 text-[#6B4226]'
                      }`}
                    >
                      <div className="text-xl mb-1">🏪</div>
                      <div className="text-sm font-bold">Pickup di Tempat</div>
                      <div className="text-xs text-[#6B4226]/70 mt-0.5">
                        Ambil langsung di warung
                      </div>
                    </button>
                  </div>
                </div>

                {/* 4. Delivery Address (Visible if Delivery) */}
                {formData.orderType === 'delivery' && (
                  <div className="space-y-1.5 animate-fadeIn">
                    <label
                      htmlFor="deliveryAddress"
                      className="block text-xs sm:text-sm font-bold text-[#6B4226]"
                    >
                      Alamat Lengkap Pengiriman <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      id="deliveryAddress"
                      rows={3}
                      placeholder="Contoh: Jl. Diponegoro No. 12, RT 02/RW 04, Wonokromo, Surabaya (Pagar hitam depan pos satpam)"
                      value={formData.deliveryAddress}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          deliveryAddress: e.target.value,
                        })
                      }
                      className={`w-full px-4 py-3 rounded-2xl bg-[#F8F3E8] border text-sm text-[#6B4226] focus:outline-none focus:ring-2 focus:ring-[#526B3B] transition-all ${
                        errors.deliveryAddress
                          ? 'border-red-500 bg-red-50/30'
                          : 'border-[#C9A45C]/50'
                      }`}
                    />
                    {errors.deliveryAddress && (
                      <p className="text-xs text-red-600 font-medium">
                        {errors.deliveryAddress}
                      </p>
                    )}
                  </div>
                )}

                {/* 5. Payment Method Selection */}
                <div className="space-y-2">
                  <span className="block text-xs sm:text-sm font-bold text-[#6B4226]">
                    Metode Pembayaran <span className="text-red-500">*</span>
                  </span>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() =>
                        setFormData({ ...formData, paymentMethod: 'cod' })
                      }
                      className={`p-4 rounded-2xl border-2 text-left transition-all ${
                        formData.paymentMethod === 'cod'
                          ? 'bg-[#526B3B]/10 border-[#526B3B] text-[#3B4D2A] font-bold shadow-xs'
                          : 'bg-[#F8F3E8] border-[#C9A45C]/40 text-[#6B4226]'
                      }`}
                    >
                      <div className="text-xl mb-1">💵</div>
                      <div className="text-sm font-bold">Bayar di Tempat (COD)</div>
                      <div className="text-xs text-[#6B4226]/70 mt-0.5">
                        Tunai saat makanan sampai
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        setFormData({ ...formData, paymentMethod: 'transfer' })
                      }
                      className={`p-4 rounded-2xl border-2 text-left transition-all ${
                        formData.paymentMethod === 'transfer'
                          ? 'bg-[#526B3B]/10 border-[#526B3B] text-[#3B4D2A] font-bold shadow-xs'
                          : 'bg-[#F8F3E8] border-[#C9A45C]/40 text-[#6B4226]'
                      }`}
                    >
                      <div className="text-xl mb-1">💳</div>
                      <div className="text-sm font-bold">Transfer / QRIS</div>
                      <div className="text-xs text-[#6B4226]/70 mt-0.5">
                        BCA, Mandiri, BRI, QRIS
                      </div>
                    </button>
                  </div>
                </div>

                {/* 6. Order Notes */}
                <div className="space-y-1.5">
                  <label
                    htmlFor="orderNotes"
                    className="block text-xs sm:text-sm font-bold text-[#6B4226]"
                  >
                    Catatan Pesanan Khusus (Opsional)
                  </label>
                  <textarea
                    id="orderNotes"
                    rows={2}
                    placeholder="Contoh: Bumbu dipisah, jangan terlalu pedas, tambah sendok plastik..."
                    value={formData.orderNotes}
                    onChange={(e) =>
                      setFormData({ ...formData, orderNotes: e.target.value })
                    }
                    className="w-full px-4 py-3 rounded-2xl bg-[#F8F3E8] border border-[#C9A45C]/50 text-sm text-[#6B4226] focus:outline-none focus:ring-2 focus:ring-[#526B3B] transition-all"
                  />
                </div>

                {/* Submit Button */}
                <div className="pt-4">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full inline-flex items-center justify-center gap-3 py-4 rounded-full bg-[#526B3B] hover:bg-[#3B4D2A] text-white font-bold text-base shadow-xl transition-all duration-200 transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
                  >
                    <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.025 3.284l-.54 1.964 2.03-.533c.96.525 1.96.851 3.253.851h.005c3.18 0 5.767-2.586 5.768-5.766 0-3.18-2.587-5.766-5.773-5.766zm8.969 5.768c0 4.963-4.037 9-9 9a8.966 8.966 0 01-4.086-.983l-4.914 1.288 1.31-4.78A8.962 8.962 0 013 11.94c0-4.963 4.037-9 9-9 4.963 0 9 4.037 9 9z" />
                    </svg>
                    <span>Kirim Pesanan via WhatsApp</span>
                  </button>
                  <p className="text-center text-xs text-[#6B4226]/60 mt-3">
                    Pesanan Anda akan langsung kami terima dan siapkan setelah konfirmasi di WhatsApp.
                  </p>
                </div>
              </form>
            </div>

            {/* Right Column: Order Review */}
            <div className="lg:col-span-5 bg-[#FDFAF5] p-6 sm:p-7 rounded-3xl border-2 border-[#C9A45C]/40 shadow-md space-y-6">
              <div className="flex items-center justify-between border-b border-[#6B4226]/10 pb-3">
                <h2 className="font-serif text-xl font-bold text-[#6B4226]">
                  Rincian Pesanan
                </h2>
                <Link
                  href="/cart"
                  className="text-xs text-[#526B3B] hover:underline font-bold"
                >
                  Ubah Keranjang
                </Link>
              </div>

              {/* Items Breakdown */}
              <div className="space-y-3 max-h-80 overflow-y-auto pr-1">
                {items.map((item) => (
                  <div
                    key={item.product.id}
                    className="flex items-center justify-between gap-3 text-sm border-b border-[#6B4226]/10 pb-2.5"
                  >
                    <div className="flex items-center gap-3">
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="w-12 h-12 rounded-lg object-cover border border-[#C9A45C]/30 flex-shrink-0"
                      />
                      <div>
                        <h4 className="font-bold text-[#6B4226] text-xs sm:text-sm line-clamp-1">
                          {item.product.name}
                        </h4>
                        <span className="text-xs text-[#6B4226]/60">
                          {item.quantity}x @ {FORMAT_CURRENCY(item.product.price)}
                        </span>
                      </div>
                    </div>
                    <span className="font-bold text-[#6B4226] text-sm whitespace-nowrap">
                      {FORMAT_CURRENCY(item.product.price * item.quantity)}
                    </span>
                  </div>
                ))}
              </div>

              {/* Calculations */}
              <div className="space-y-2.5 text-sm border-t border-[#6B4226]/10 pt-4">
                <div className="flex justify-between text-[#6B4226]">
                  <span>Subtotal:</span>
                  <span className="font-bold">{FORMAT_CURRENCY(totalPrice)}</span>
                </div>
                <div className="flex justify-between text-[#6B4226]">
                  <span>Ongkos Kirim:</span>
                  <span className="font-bold">
                    {formData.orderType === 'pickup' ? (
                      <span className="text-[#526B3B]">Rp 0 (Pickup)</span>
                    ) : isFreeDelivery ? (
                      <span className="text-[#526B3B]">GRATIS</span>
                    ) : (
                      FORMAT_CURRENCY(deliveryCost)
                    )}
                  </span>
                </div>
                <div className="flex justify-between items-baseline pt-2 border-t border-[#6B4226]/15">
                  <span className="font-serif text-lg font-bold text-[#6B4226]">
                    Total Pembayaran:
                  </span>
                  <span className="font-serif text-2xl font-extrabold text-[#526B3B]">
                    {FORMAT_CURRENCY(grandTotal)}
                  </span>
                </div>
              </div>

              {/* Contact Help */}
              <div className="bg-[#F8F3E8] p-4 rounded-2xl border border-[#C9A45C]/30 text-xs text-[#6B4226]/80 space-y-1">
                <p className="font-bold text-[#6B4226]">Punya Pertanyaan?</p>
                <p>
                  Hubungi customer support Pecel Bu Dar di{' '}
                  <strong className="text-[#526B3B]">{BUSINESS_INFO.phone}</strong>
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
