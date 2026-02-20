import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#1a1a2e] text-white">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Logo & Info */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
                <span className="text-white font-bold">춘희</span>
              </div>
              <div>
                <p className="font-bold text-lg">이춘희</p>
                <p className="text-gray-400 text-sm">세종특별자치시장 후보</p>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mt-4">
              &ldquo;다시 뛰는 세종, 완성하는 행정수도&rdquo;
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-sm uppercase tracking-wider text-gray-300 mb-4">바로가기</h3>
            <ul className="space-y-2.5">
              {[
                { label: "후보 소개", href: "/about" },
                { label: "핵심 공약", href: "/pledges" },
                { label: "세종시 비전", href: "/vision" },
                { label: "소식/활동", href: "/news" },
              ].map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-gray-400 hover:text-white transition-colors text-sm">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Participation */}
          <div>
            <h3 className="font-bold text-sm uppercase tracking-wider text-gray-300 mb-4">참여하기</h3>
            <ul className="space-y-2.5">
              {[
                { label: "지지 선언", href: "/participate" },
                { label: "자원봉사 신청", href: "/participate#volunteer" },
                { label: "시민 의견 접수", href: "/participate#opinion" },
                { label: "후원 안내", href: "/donation" },
              ].map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-gray-400 hover:text-white transition-colors text-sm">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Office Info */}
          <div>
            <h3 className="font-bold text-sm uppercase tracking-wider text-gray-300 mb-4">선거사무소</h3>
            <div className="space-y-3 text-sm text-gray-400">
              <p className="flex items-start gap-2">
                <svg className="w-4 h-4 mt-0.5 shrink-0 text-sub-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                세종특별자치시 한누리대로 2130
              </p>
              <p className="flex items-center gap-2">
                <svg className="w-4 h-4 shrink-0 text-sub-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                044-123-4567
              </p>
              <p className="flex items-center gap-2">
                <svg className="w-4 h-4 shrink-0 text-sub-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                평일 09:00 ~ 18:00
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Legal Footer - 선거법 필수 */}
      <div className="border-t border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500">
            <div className="text-center sm:text-left space-y-1">
              <p className="font-medium text-gray-400">제작: 이춘희 선거사무소</p>
              <p>주소: 세종특별자치시 한누리대로 2130 | 전화: 044-123-4567</p>
              <p className="text-accent">이 홈페이지는 공직선거법을 준수하여 제작되었습니다.</p>
            </div>
            <div className="flex items-center gap-4">
              <Link href="/privacy" className="hover:text-gray-300 transition-colors">
                개인정보처리방침
              </Link>
              <span className="text-gray-700">|</span>
              <Link href="/office" className="hover:text-gray-300 transition-colors">
                선거사무소 안내
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
