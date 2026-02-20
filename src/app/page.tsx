import Link from "next/link";

const pledges = [
  {
    icon: "🏛️",
    title: "행정수도 완성",
    description: "실질적 행정수도 기능 강화 및 국회 이전 추진",
    color: "bg-blue-50 border-blue-200",
  },
  {
    icon: "🚌",
    title: "교통 혁신",
    description: "광역교통망 확충, BRT 노선 확대, 교통 인프라 고도화",
    color: "bg-emerald-50 border-emerald-200",
  },
  {
    icon: "💼",
    title: "경제 활성화",
    description: "지역 경제 자립 기반 구축, 기업 유치, 일자리 창출",
    color: "bg-amber-50 border-amber-200",
  },
  {
    icon: "🏠",
    title: "주거 안정",
    description: "공공주택 공급 확대, 주거비 부담 완화, 신규 택지 개발",
    color: "bg-rose-50 border-rose-200",
  },
  {
    icon: "❤️",
    title: "복지 강화",
    description: "생애주기별 맞춤 복지, 돌봄 체계 강화, 어르신 지원",
    color: "bg-purple-50 border-purple-200",
  },
];

const recentNews = [
  {
    date: "2026.02.18",
    category: "활동 소식",
    title: "세종시 교통 인프라 현장 방문 - BRT 확장 구간 점검",
    summary: "이춘희 후보가 세종시 BRT 확장 예정 구간을 방문하여 시민들의 교통 불편을 직접 확인했습니다.",
  },
  {
    date: "2026.02.15",
    category: "언론 보도",
    title: "\"행정수도 완성이 세종시의 미래\" - 주요 언론 인터뷰",
    summary: "이춘희 후보가 행정수도 완성을 위한 구체적인 로드맵을 발표하며 시민들의 큰 관심을 받았습니다.",
  },
  {
    date: "2026.02.12",
    category: "공지사항",
    title: "시민과 함께하는 공약 토론회 개최 안내",
    summary: "오는 2월 25일 세종시 컨벤션센터에서 시민 참여 공약 토론회가 개최됩니다.",
  },
];

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary via-primary-dark to-[#0f2557] text-white overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-white rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 lg:py-36">
          <div className="max-w-3xl mx-auto text-center lg:text-left lg:mx-0">
            {/* Badge */}
            <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-sm mb-6">
              <span className="w-2 h-2 bg-accent rounded-full mr-2 animate-pulse" />
              세종특별자치시장 후보
            </div>

            {/* Slogan */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight tracking-tight mb-4">
              다시 뛰는 세종,
              <br />
              <span className="text-accent-light">완성하는 행정수도</span>
            </h1>

            {/* Sub headline */}
            <p className="text-xl sm:text-2xl text-white/80 font-medium mb-8">
              이춘희가 만들겠습니다.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Link
                href="/pledges"
                className="inline-flex items-center justify-center px-8 py-4 bg-white text-primary font-bold text-lg rounded-full hover:bg-gray-100 transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5"
              >
                공약 보기
                <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
              <Link
                href="/participate"
                className="inline-flex items-center justify-center px-8 py-4 bg-accent text-white font-bold text-lg rounded-full hover:bg-accent-light transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5"
              >
                지지하기
              </Link>
              <Link
                href="/about"
                className="inline-flex items-center justify-center px-8 py-4 border-2 border-white/40 text-white font-semibold text-lg rounded-full hover:bg-white/10 transition-all"
              >
                후보 소개
              </Link>
            </div>
          </div>
        </div>

        {/* Wave Separator */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
            <path d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="white"/>
          </svg>
        </div>
      </section>

      {/* 5대 핵심 공약 */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16">
            <p className="text-accent font-semibold text-sm uppercase tracking-wider mb-2">Core Pledges</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-text mb-4">5대 핵심 공약</h2>
            <p className="text-text-light text-lg max-w-2xl mx-auto">
              세종시의 완성을 위한 이춘희의 다섯 가지 핵심 비전을 소개합니다.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {pledges.map((pledge, index) => (
              <Link
                key={index}
                href="/pledges"
                className={`group p-6 rounded-2xl border-2 ${pledge.color} hover:shadow-lg transition-all hover:-translate-y-1`}
              >
                <div className="text-4xl mb-4">{pledge.icon}</div>
                <h3 className="font-bold text-lg text-text mb-2 group-hover:text-primary transition-colors">
                  {pledge.title}
                </h3>
                <p className="text-sm text-text-light leading-relaxed">{pledge.description}</p>
              </Link>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              href="/pledges"
              className="inline-flex items-center text-primary font-semibold hover:text-primary-light transition-colors"
            >
              전체 공약 보기
              <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* 최근 활동 소식 */}
      <section className="py-16 sm:py-24 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16">
            <p className="text-accent font-semibold text-sm uppercase tracking-wider mb-2">Latest News</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-text mb-4">최근 활동 소식</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {recentNews.map((news, index) => (
              <Link
                key={index}
                href="/news"
                className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all hover:-translate-y-1 border border-border"
              >
                {/* Placeholder Image */}
                <div className="h-48 bg-gradient-to-br from-primary/10 to-sub-accent/10 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-2">
                      <svg className="w-8 h-8 text-primary/40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
                      </svg>
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="px-2.5 py-0.5 bg-primary/10 text-primary text-xs font-semibold rounded-full">
                      {news.category}
                    </span>
                    <span className="text-xs text-text-light">{news.date}</span>
                  </div>
                  <h3 className="font-bold text-text mb-2 group-hover:text-primary transition-colors line-clamp-2">
                    {news.title}
                  </h3>
                  <p className="text-sm text-text-light line-clamp-2">{news.summary}</p>
                </div>
              </Link>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              href="/news"
              className="inline-flex items-center text-primary font-semibold hover:text-primary-light transition-colors"
            >
              소식 더보기
              <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* 시민 참여 CTA 배너 */}
      <section className="py-16 sm:py-24 bg-gradient-to-r from-primary to-primary-light text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            세종의 미래, 함께 만들어 갑니다
          </h2>
          <p className="text-lg sm:text-xl text-white/80 mb-8 max-w-2xl mx-auto">
            이춘희와 함께 세종시의 완성을 위해 뛰어주실 시민 여러분의 참여를 기다립니다.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/participate"
              className="inline-flex items-center justify-center px-8 py-4 bg-white text-primary font-bold rounded-full hover:bg-gray-100 transition-all shadow-lg hover:shadow-xl"
            >
              지지 선언하기
            </Link>
            <Link
              href="/participate#volunteer"
              className="inline-flex items-center justify-center px-8 py-4 bg-accent text-white font-bold rounded-full hover:bg-accent-light transition-all shadow-lg hover:shadow-xl"
            >
              자원봉사 신청
            </Link>
            <Link
              href="/participate#opinion"
              className="inline-flex items-center justify-center px-8 py-4 border-2 border-white/40 text-white font-semibold rounded-full hover:bg-white/10 transition-all"
            >
              시민 의견 접수
            </Link>
          </div>
        </div>
      </section>

      {/* SNS 연동 영역 */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-text-light font-medium mb-6">SNS에서 이춘희를 만나보세요</p>
          <div className="flex items-center justify-center gap-4">
            {[
              { name: "Facebook", icon: "M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" },
              { name: "Instagram", icon: "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" },
              { name: "YouTube", icon: "M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" },
            ].map((social) => (
              <button
                key={social.name}
                className="w-12 h-12 bg-surface rounded-full flex items-center justify-center hover:bg-primary hover:text-white text-text-light transition-all group"
                aria-label={social.name}
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d={social.icon} />
                </svg>
              </button>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
