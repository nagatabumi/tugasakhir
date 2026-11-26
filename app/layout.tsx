import type { Metadata } from 'next';
import './globals.css';
import { CartProvider } from '@/context/CartContext';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Toast } from '@/components/Toast';

export const metadata: Metadata = {
  title: 'Pecel Bu Dar — Authentic Indonesian Cuisine',
  description:
    'Authentic Indonesian Pecel, Made with Love. Nikmati kelezatan pecel khas Jawa Timur dengan bumbu kacang resep turun-temurun dan sayuran segar pilihan.',
  keywords:
    'pecel, nasi pecel, pecel bu dar, kuliner indonesia, masakan tradisional jawa, makanan surabaya madiun, pesan pecel online',
  openGraph: {
    title: 'Pecel Bu Dar — Authentic Indonesian Cuisine',
    description:
      'Nikmati cita rasa otentik pecel khas Jawa Timur dengan bumbu kacang legendaris.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" className="scroll-smooth">
      <body className="min-h-screen flex flex-col bg-[#F8F3E8] text-[#6B4226] font-sans antialiased selection:bg-[#C9A45C]/30 selection:text-[#6B4226]">
        <CartProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <Toast />
        </CartProvider>
      </body>
    </html>
  );
}
