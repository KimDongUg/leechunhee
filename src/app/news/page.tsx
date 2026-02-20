"use client";

import { useState } from "react";

const categories = ["전체", "활동 소식", "언론 보도", "공지사항"] as const;
type Category = (typeof categories)[number];

interface NewsItem {
  id: number;
  title: string;
  date: string;
  category: Exclude<Category, "전체">;
  summary: string;
  gradientFrom: string;
  gradientTo: string;
}

const newsItems: NewsItem[] = [
  {
    id: 1,
    title: "세종시 BRT 2단계 확장 구간 현장 점검 - 시민 교통 편의 강화",
    date: "2026.02.18",
    category: "활동 소식",
    summary:
      "이춘희 후보가 세종시 BRT 2단계 확장 예정 구간을 직접 방문하여 공사 진행 상황을 점검하고, 시민들의 출퇴근 교통 불편 해소를 위한 구체적인 대안을 제시했습니다.",
    gradientFrom: "from-primary/20",
    gradientTo: "to-sub-accent/20",
  },
  {
    id: 2,
    title: "\"행정수도 완성이 세종시 50만 시대의 핵심\" - KBS 대담 인터뷰",
    date: "2026.02.15",
    category: "언론 보도",
    summary:
      "KBS 세종 특별 대담에 출연하여 국회 세종 이전과 행정수도 완성을 위한 단계별 로드맵을 발표하며 시민들의 큰 관심과 지지를 받았습니다.",
    gradientFrom: "from-accent/15",
    gradientTo: "to-amber-200/30",
  },
  {
    id: 3,
    title: "시민과 함께하는 5대 공약 토론회 개최 안내",
    date: "2026.02.12",
    category: "공지사항",
    summary:
      "오는 2월 28일 세종컨벤션센터 대강당에서 시민 참여 공약 토론회가 개최됩니다. 세종시의 미래를 함께 논의할 시민 여러분의 많은 참여를 바랍니다.",
    gradientFrom: "from-emerald-100/50",
    gradientTo: "to-teal-100/40",
  },
  {
    id: 4,
    title: "세종시 어린이집 확충 및 돌봄 체계 강화 공약 발표",
    date: "2026.02.10",
    category: "활동 소식",
    summary:
      "급증하는 세종시 영유아 인구에 대응하여 국공립 어린이집 50개소 추가 설립과 24시간 긴급돌봄 센터 운영 등 종합적인 돌봄 정책을 발표했습니다.",
    gradientFrom: "from-rose-100/40",
    gradientTo: "to-pink-100/30",
  },
  {
    id: 5,
    title: "대전일보 - \"이춘희, 세종-대전 광역교통망 연결 구상 밝혀\"",
    date: "2026.02.08",
    category: "언론 보도",
    summary:
      "대전일보와의 인터뷰에서 세종-대전 간 광역급행철도(GTX) 추진과 통합 교통카드 도입 등 양 도시 간 교통 협력 강화 방안을 구체적으로 밝혔습니다.",
    gradientFrom: "from-indigo-100/40",
    gradientTo: "to-blue-100/30",
  },
  {
    id: 6,
    title: "세종시 청년 창업 지원센터 방문 및 청년 정책 간담회",
    date: "2026.02.05",
    category: "활동 소식",
    summary:
      "세종시 청년 창업 지원센터를 방문하여 청년 창업가들과 간담회를 갖고, 창업 초기 자금 지원 확대와 청년 주거 안정 방안에 대한 의견을 나누었습니다.",
    gradientFrom: "from-violet-100/40",
    gradientTo: "to-purple-100/30",
  },
  {
    id: 7,
    title: "선거사무소 개소식 및 자원봉사자 모집 안내",
    date: "2026.02.02",
    category: "공지사항",
    summary:
      "이춘희 후보 선거사무소가 세종시 나성동에 공식 개소했습니다. 선거운동 기간 동안 함께할 자원봉사자를 모집하오니 많은 관심과 참여 부탁드립니다.",
    gradientFrom: "from-sky-100/40",
    gradientTo: "to-cyan-100/30",
  },
  {
    id: 8,
    title: "세종시 어르신 복지관 방문 - 노인 복지 확대 의지 밝혀",
    date: "2026.01.28",
    category: "활동 소식",
    summary:
      "세종시 내 주요 어르신 복지관을 방문하여 현장 목소리를 경청하고, 어르신 맞춤형 건강관리 시스템 도입과 경로당 현대화 사업 추진을 약속했습니다.",
    gradientFrom: "from-orange-100/40",
    gradientTo: "to-yellow-100/30",
  },
];

function getCategoryStyle(category: string) {
  switch (category) {
    case "활동 소식":
      return "bg-primary/10 text-primary";
    case "언론 보도":
      return "bg-accent/10 text-accent";
    case "공지사항":
      return "bg-emerald-500/10 text-emerald-700";
    default:
      return "bg-gray-100 text-gray-600";
  }
}

function getIconForCategory(category: string) {
  switch (category) {
    case "활동 소식":
      return (
        <svg
          className="w-8 h-8 text-primary/40"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"
          />
        </svg>
      );
    case "언론 보도":
      return (
        <svg
          className="w-8 h-8 text-accent/40"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z"
          />
        </svg>
      );
    case "공지사항":
      return (
        <svg
          className="w-8 h-8 text-emerald-500/40"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z"
          />
        </svg>
      );
    default:
      return null;
  }
}

export default function NewsPage() {
  const [activeCategory, setActiveCategory] = useState<Category>("전체");

  const filteredNews =
    activeCategory === "전체"
      ? newsItems
      : newsItems.filter((item) => item.category === activeCategory);

  return (
    <>
      {/* Page Header */}
      <section className="relative bg-gradient-to-br from-primary via-primary-dark to-[#0f2557] text-white overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-64 h-64 bg-white rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-10 w-80 h-80 bg-accent rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
          <div className="text-center">
            <p className="text-accent-light font-semibold text-sm uppercase tracking-wider mb-3">
              News & Activities
            </p>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-4">
              소식 / 활동
            </h1>
            <p className="text-lg sm:text-xl text-white/70 max-w-2xl mx-auto">
              이춘희 후보의 최신 활동 소식과 언론 보도, 공지사항을 확인하세요.
            </p>
          </div>
        </div>

        {/* Wave Separator */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg
            viewBox="0 0 1440 80"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full"
          >
            <path
              d="M0 80L60 73.3C120 66.7 240 53.3 360 46.7C480 40 600 40 720 43.3C840 46.7 960 53.3 1080 56.7C1200 60 1320 60 1380 60L1440 60V80H1380C1320 80 1200 80 1080 80C960 80 840 80 720 80C600 80 480 80 360 80C240 80 120 80 60 80H0Z"
              fill="#F8FAFC"
            />
          </svg>
        </div>
      </section>

      {/* Category Filter + News List */}
      <section className="bg-surface py-12 sm:py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Category Filter Tabs */}
          <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-10 sm:mb-14">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all ${
                  activeCategory === category
                    ? "bg-primary text-white shadow-lg shadow-primary/25"
                    : "bg-white text-text-light border border-border hover:border-primary/30 hover:text-primary hover:bg-primary/5"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* News Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {filteredNews.map((news) => (
              <article
                key={news.id}
                className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1.5 border border-border"
              >
                {/* Placeholder Image */}
                <div
                  className={`relative h-48 sm:h-52 bg-gradient-to-br ${news.gradientFrom} ${news.gradientTo} flex items-center justify-center overflow-hidden`}
                >
                  {/* Decorative circles */}
                  <div className="absolute -top-6 -right-6 w-24 h-24 bg-white/10 rounded-full" />
                  <div className="absolute -bottom-4 -left-4 w-20 h-20 bg-white/10 rounded-full" />

                  <div className="relative text-center">
                    <div className="w-16 h-16 bg-white/60 backdrop-blur-sm rounded-2xl flex items-center justify-center mx-auto mb-2 group-hover:scale-110 transition-transform duration-300">
                      {getIconForCategory(news.category)}
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5 sm:p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <span
                      className={`px-2.5 py-0.5 text-xs font-semibold rounded-full ${getCategoryStyle(
                        news.category
                      )}`}
                    >
                      {news.category}
                    </span>
                    <span className="text-xs text-text-light">{news.date}</span>
                  </div>
                  <h3 className="font-bold text-text mb-3 leading-snug group-hover:text-primary transition-colors duration-200 line-clamp-2">
                    {news.title}
                  </h3>
                  <p className="text-sm text-text-light leading-relaxed line-clamp-3">
                    {news.summary}
                  </p>

                  {/* Read more indicator */}
                  <div className="mt-4 flex items-center text-sm font-semibold text-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    자세히 보기
                    <svg
                      className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform duration-300"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Empty state */}
          {filteredNews.length === 0 && (
            <div className="text-center py-16">
              <div className="w-20 h-20 bg-border/50 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg
                  className="w-10 h-10 text-text-light/50"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z"
                  />
                </svg>
              </div>
              <p className="text-text-light text-lg">
                해당 카테고리의 소식이 없습니다.
              </p>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
