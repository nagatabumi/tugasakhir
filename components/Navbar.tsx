'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useCart } from '@/context/CartContext';

export const Navbar: React.FC = () => {
  const pathname = usePathname();
  const { totalItems, isHydrated } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '/', label: 'Beranda' },
    { href: '/menu', label: 'Menu Makanan' },
    { href: '/about', label: 'Tentang Kami' },
    { href: '/contact', label: 'Kontak & Lokasi' },
  ];

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href);
  };

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-[#F8F3E8]/95 backdrop-blur-md shadow-md py-3 border-b border-[#C9A45C]/30'
          : 'bg-[#F8F3E8] py-4 border-b border-[#6B4226]/10'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link
            href="/"
            onClick={closeMobileMenu}
            className="flex items-center group transition-transform duration-200 hover:scale-[1.02]"
          >
            <img
              src="/images/logo-pecel-bu-dar.jpg"
              alt="Warung Pecel Bu Dar"
              width={160}
              height={80}
              className="h-16 w-auto object-contain"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1 lg:gap-2">
            {navLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                    active
                      ? 'bg-[#6B4226] text-[#F8F3E8] shadow-sm font-semibold'
                      : 'text-[#6B4226] hover:bg-[#6B4226]/10 hover:text-[#462A17]'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Action Buttons: Cart & Order CTA */}
          <div className="flex items-center gap-3">
            {/* Cart Button */}
            <Link
              href="/cart"
              onClick={closeMobileMenu}
              className="relative p-2.5 rounded-full bg-[#FDFAF5] border border-[#C9A45C]/40 text-[#6B4226] hover:bg-[#C9A45C]/15 hover:border-[#C9A45C] transition-all duration-200 shadow-sm flex items-center justify-center"
              aria-label="Keranjang Belanja"
            >
              <svg
                className="w-5 h-5 text-[#6B4226]"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
                />
              </svg>
              {isHydrated && totalItems > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-[#526B3B] text-white text-[11px] font-bold w-5 h-5 rounded-full flex items-center justify-center ring-2 ring-[#F8F3E8] animate-pulse">
                  {totalItems > 99 ? '99+' : totalItems}
                </span>
              )}
            </Link>

            {/* Desktop CTA Button */}
            <Link
              href="/menu"
              className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#526B3B] hover:bg-[#3B4D2A] text-white text-sm font-semibold shadow-md hover:shadow-lg transition-all duration-200 transform hover:-translate-y-0.5 active:translate-y-0"
            >
              <span>Pesan Sekarang</span>
              <svg
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M14 5l7 7m0 0l-7 7m7-7H3"
                />
              </svg>
            </Link>

            {/* Mobile Menu Hamburger Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              type="button"
              className="md:hidden p-2 rounded-xl text-[#6B4226] hover:bg-[#6B4226]/10 transition-colors"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? (
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden pt-4 pb-6 mt-3 border-t border-[#6B4226]/15 space-y-2 animate-fadeIn">
            {navLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={closeMobileMenu}
                  className={`block px-4 py-3 rounded-xl text-base font-medium transition-colors ${
                    active
                      ? 'bg-[#6B4226] text-[#F8F3E8] font-bold'
                      : 'text-[#6B4226] hover:bg-[#6B4226]/10'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            <div className="pt-3 border-t border-[#6B4226]/10 flex flex-col gap-2">
              <Link
                href="/cart"
                onClick={closeMobileMenu}
                className="flex items-center justify-between px-4 py-3 rounded-xl bg-[#FDFAF5] border border-[#C9A45C]/40 text-[#6B4226] font-medium"
              >
                <span className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-[#526B3B]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                  </svg>
                  Keranjang Belanja
                </span>
                <span className="bg-[#526B3B] text-white text-xs font-bold px-2 py-0.5 rounded-full">
                  {isHydrated ? `${totalItems} item` : '0 item'}
                </span>
              </Link>
              <Link
                href="/menu"
                onClick={closeMobileMenu}
                className="w-full text-center py-3 rounded-xl bg-[#526B3B] text-white font-semibold shadow"
              >
                Lihat Menu & Pesan Online
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
