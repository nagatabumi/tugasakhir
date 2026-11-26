'use client';

import React, { useState } from 'react';
import { BUSINESS_INFO } from '@/data/products';

export default function ContactPage() {
  const [formState, setFormState] = useState({
    name: '',
    phone: '',
    subject: 'pertanyaan',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name || !formState.phone || !formState.message) {
      alert('Mohon lengkapi semua kolom.');
      return;
    }

    const waMsg = `*PESAN / PERTANYAAN VIA WEBSITE PECEL BU DAR*\n\n` +
      `• Nama: *${formState.name}*\n` +
      `• No. WhatsApp: *${formState.phone}*\n` +
      `• Perihal: *${formState.subject.toUpperCase()}*\n` +
      `• Pesan:\n"${formState.message}"\n\n` +
      `Terima kasih!`;

    const waUrl = `https://wa.me/${BUSINESS_INFO.whatsappRaw}?text=${encodeURIComponent(waMsg)}`;
    window.open(waUrl, '_blank');
    setSubmitted(true);
  };

  const faqs = [
    {
      q: 'Apakah Pecel Bu Dar melayani pesanan katering atau nasi kotak untuk acara?',
      a: 'Ya, tentu saja! Kami melayani pesanan nasi kotak pecel komplit untuk acara syukuran, rapat kantor, ulang tahun, hingga pernikahan dengan penawaran harga khusus.',
    },
    {
      q: 'Apakah bumbu pecel bisa dipisah?',
      a: 'Bisa sekali! Anda dapat menuliskan "Bumbu dipisah" pada kolom catatan pesanan saat checkout agar sayuran dan bumbu kacang tidak dicampur sebelum dinikmati.',
    },
    {
      q: 'Berapa lama estimasi pengiriman pesanan?',
      a: 'Untuk area lokal Surabaya dan sekitarnya, pesanan biasanya disiapkan dalam 10-15 menit dan diantar dengan estimasi tiba 30-45 menit tergantung jarak.',
    },
    {
      q: 'Bagaimana cara mendapatkan Gratis Ongkir?',
      a: 'Anda otomatis mendapatkan promo GRATIS ongkir untuk setiap pemesanan menu makanan dengan total minimal Rp 75.000.',
    },
  ];

  return (
    <div className="py-12 sm:py-20 bg-[#F8F3E8] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#EADEC7] text-[#526B3B] text-xs font-bold uppercase tracking-widest border border-[#C9A45C]/40">
            <span>Layanan Pelanggan & Lokasi</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-5xl font-extrabold text-[#6B4226]">
            Hubungi & Kunjungi Pecel Bu Dar
          </h1>
          <p className="text-base text-[#6B4226]/80 leading-relaxed">
            Punya pertanyaan mengenai pesanan katering, kerja sama, atau ingin mampir ke warung kami? Kami selalu siap menyambut Anda.
          </p>
        </div>

        {/* Contact Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Card 1: Alamat */}
          <div className="bg-[#FDFAF5] p-6 rounded-3xl border border-[#C9A45C]/35 shadow-sm space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-[#526B3B] text-white flex items-center justify-center text-2xl shadow-xs">
              📍
            </div>
            <h3 className="font-serif text-lg font-bold text-[#6B4226]">Alamat Warung</h3>
            <p className="text-xs sm:text-sm text-[#6B4226]/75 leading-relaxed">
              {BUSINESS_INFO.address}
            </p>
          </div>

          {/* Card 2: WhatsApp */}
          <div className="bg-[#FDFAF5] p-6 rounded-3xl border border-[#C9A45C]/35 shadow-sm space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-[#526B3B] text-white flex items-center justify-center text-2xl shadow-xs">
              💬
            </div>
            <h3 className="font-serif text-lg font-bold text-[#6B4226]">WhatsApp & Telp</h3>
            <p className="text-xs sm:text-sm text-[#6B4226]/75 leading-relaxed">
              <a
                href={`https://wa.me/${BUSINESS_INFO.whatsappRaw}`}
                className="text-[#526B3B] font-bold hover:underline"
              >
                {BUSINESS_INFO.phone}
              </a>
              <span className="block text-xs text-[#6B4226]/60 mt-1">Respon Cepat 07.00 - 20.00 WIB</span>
            </p>
          </div>

          {/* Card 3: Jam Buka */}
          <div className="bg-[#FDFAF5] p-6 rounded-3xl border border-[#C9A45C]/35 shadow-sm space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-[#526B3B] text-white flex items-center justify-center text-2xl shadow-xs">
              ⏰
            </div>
            <h3 className="font-serif text-lg font-bold text-[#6B4226]">Jam Operasional</h3>
            <p className="text-xs sm:text-sm text-[#6B4226]/75 leading-relaxed">
              <strong>Senin - Minggu:</strong> 07.00 - 20.00 WIB
              <span className="block text-xs text-[#526B3B] font-semibold mt-1">Buka Setiap Hari (Termasuk Libur Nasional)</span>
            </p>
          </div>

          {/* Card 4: Media Sosial */}
          <div className="bg-[#FDFAF5] p-6 rounded-3xl border border-[#C9A45C]/35 shadow-sm space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-[#526B3B] text-white flex items-center justify-center text-2xl shadow-xs">
              📸
            </div>
            <h3 className="font-serif text-lg font-bold text-[#6B4226]">Media Sosial</h3>
            <p className="text-xs sm:text-sm text-[#6B4226]/75 leading-relaxed">
              Instagram: <strong>{BUSINESS_INFO.instagram}</strong>
              <span className="block mt-1">Facebook: <strong>{BUSINESS_INFO.facebook}</strong></span>
            </p>
          </div>
        </div>

        {/* 2 Columns: Form and Google Maps */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Form */}
          <div className="lg:col-span-6 bg-[#FDFAF5] p-6 sm:p-8 rounded-3xl border border-[#C9A45C]/35 shadow-sm space-y-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#526B3B]">
                Kirim Pesan
              </span>
              <h2 className="font-serif text-2xl font-bold text-[#6B4226] mt-1">
                Ada Pertanyaan atau Mau Katering?
              </h2>
              <p className="text-xs sm:text-sm text-[#6B4226]/75 mt-1">
                Isi formulir di bawah ini dan pesan akan langsung terhubung ke WhatsApp kami.
              </p>
            </div>

            {submitted && (
              <div className="p-4 bg-[#526B3B]/10 border border-[#526B3B] text-[#3B4D2A] rounded-2xl text-xs sm:text-sm font-semibold">
                ✓ Pesan Anda telah dibuka di WhatsApp. Tim kami akan segera merespons!
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs sm:text-sm font-bold text-[#6B4226] mb-1">
                  Nama Anda *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Nama lengkap"
                  value={formState.name}
                  onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                  className="w-full px-4 py-3 rounded-2xl bg-[#F8F3E8] border border-[#C9A45C]/50 text-sm text-[#6B4226] focus:outline-none focus:ring-2 focus:ring-[#526B3B]"
                />
              </div>

              <div>
                <label className="block text-xs sm:text-sm font-bold text-[#6B4226] mb-1">
                  Nomor WhatsApp *
                </label>
                <input
                  type="tel"
                  required
                  placeholder="081234567890"
                  value={formState.phone}
                  onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                  className="w-full px-4 py-3 rounded-2xl bg-[#F8F3E8] border border-[#C9A45C]/50 text-sm text-[#6B4226] focus:outline-none focus:ring-2 focus:ring-[#526B3B]"
                />
              </div>

              <div>
                <label className="block text-xs sm:text-sm font-bold text-[#6B4226] mb-1">
                  Subjek / Kategori *
                </label>
                <select
                  value={formState.subject}
                  onChange={(e) => setFormState({ ...formState, subject: e.target.value })}
                  className="w-full px-4 py-3 rounded-2xl bg-[#F8F3E8] border border-[#C9A45C]/50 text-sm text-[#6B4226] focus:outline-none focus:ring-2 focus:ring-[#526B3B]"
                >
                  <option value="pertanyaan">Pertanyaan Umum</option>
                  <option value="katering">Pesanan Katering / Nasi Kotak Acara</option>
                  <option value="komplain">Saran & Masukan Rasa</option>
                  <option value="kerjasama">Kerja Sama Bisnis / Suplai</option>
                </select>
              </div>

              <div>
                <label className="block text-xs sm:text-sm font-bold text-[#6B4226] mb-1">
                  Pesan Anda *
                </label>
                <textarea
                  rows={4}
                  required
                  placeholder="Tuliskan pertanyaan atau kebutuhan acara Anda di sini..."
                  value={formState.message}
                  onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                  className="w-full px-4 py-3 rounded-2xl bg-[#F8F3E8] border border-[#C9A45C]/50 text-sm text-[#6B4226] focus:outline-none focus:ring-2 focus:ring-[#526B3B]"
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 rounded-full bg-[#526B3B] hover:bg-[#3B4D2A] text-white font-bold text-sm sm:text-base shadow-lg transition-all"
              >
                Kirim Pesan ke WhatsApp Kami
              </button>
            </form>
          </div>

          {/* Right Column: Google Maps & Location Details */}
          <div className="lg:col-span-6 space-y-6">
            <div className="bg-[#FDFAF5] p-6 sm:p-8 rounded-3xl border border-[#C9A45C]/35 shadow-sm space-y-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-[#526B3B]">
                  Peta Lokasi
                </span>
                <h2 className="font-serif text-2xl font-bold text-[#6B4226] mt-1">
                  Kunjungi Warung Pecel Bu Dar
                </h2>
                <p className="text-xs sm:text-sm text-[#6B4226]/75 mt-1">
                  Tempat nyaman dengan area parkir luas, bersih, dan suasana hangat tradisional khas Jawa.
                </p>
              </div>

              {/* Google Maps Iframe */}
              <div className="w-full h-72 sm:h-80 rounded-2xl overflow-hidden border-2 border-[#C9A45C]/40 shadow-inner bg-[#EADEC7]">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!3m2!1sid!2sid!4v1793875050278!5m2!1sid!2sid!6m8!1m7!1sK6yJq-0MdzO4uwOZc2gBlw!2m2!1d-7.972260144966579!2d112.6192711003196!3f177.64999069773515!4f-5.290669612793863!5f1.4380166533080332"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Peta Lokasi Pecel Bu Dar"
                />
              </div>

              <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="text-xs text-[#6B4226]/80">
                  <strong>Petunjuk Arah:</strong> Dekat dari Idjen Boulevard & Toko Buku Wilis.
                </div>
                <a
                  href="https://maps.app.goo.gl/tWPc59mSjrn9HbXm7"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2.5 rounded-full bg-[#6B4226] hover:bg-[#462A17] text-[#FDFAF5] text-xs font-bold shadow transition-all whitespace-nowrap"
                >
                  Buka di Google Maps ↗
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="bg-[#FDFAF5] p-8 sm:p-12 rounded-3xl border border-[#C9A45C]/35 space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-[#526B3B]">
              FAQ
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-extrabold text-[#6B4226]">
              Pertanyaan yang Sering Diajukan
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-[#F8F3E8] p-6 rounded-2xl border border-[#C9A45C]/30 space-y-2"
              >
                <h4 className="font-serif font-bold text-base text-[#6B4226]">
                  {faq.q}
                </h4>
                <p className="text-xs sm:text-sm text-[#6B4226]/80 leading-relaxed">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
