"use client";

import Link from "next/link";
import { useState } from "react";

const navItems = [
  { label: "후보 소개", href: "/about" },
  { label: "핵심 공약", href: "/pledges" },
  { label: "세종시 비전", href: "/vision" },
  { label: "소식/활동", href: "/news" },
  { label: "시민 참여", href: "/participate" },
  { label: "후원 안내", href: "/donation" },
];

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-border shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 shrink-0">
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-primary rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-sm sm:text-base">춘희</span>
            </div>
            <div className="hidden sm:block">
              <p className="text-primary font-bold text-lg leading-tight">이춘희</p>
              <p className="text-text-light text-xs">세종특별자치시장 후보</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="px-3 xl:px-4 py-2 text-sm xl:text-base text-text hover:text-primary font-medium transition-colors rounded-lg hover:bg-primary/5"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* CTA Button */}
          <div className="hidden lg:block">
            <Link
              href="/participate"
              className="inline-flex items-center px-5 py-2.5 bg-primary text-white font-semibold rounded-full hover:bg-primary-light transition-colors shadow-md hover:shadow-lg"
            >
              지지하기
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden p-2 text-text hover:text-primary transition-colors"
            aria-label="메뉴 열기"
          >
            {isMenuOpen ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="lg:hidden bg-white border-t border-border shadow-lg">
          <nav className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsMenuOpen(false)}
                className="px-4 py-3 text-text hover:text-primary font-medium transition-colors rounded-lg hover:bg-primary/5"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/participate"
              onClick={() => setIsMenuOpen(false)}
              className="mt-2 inline-flex items-center justify-center px-5 py-3 bg-primary text-white font-semibold rounded-full hover:bg-primary-light transition-colors"
            >
              지지하기
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
