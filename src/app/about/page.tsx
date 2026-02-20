import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "후보 소개",
  description:
    "이춘희 세종특별자치시장 후보를 소개합니다. 세종시의 시작을 함께한 초대·2대 시장으로서 행정수도의 완성을 위해 다시 도전합니다.",
};

const achievements = [
  {
    icon: "🚍",
    title: "BRT 간선급행버스체계 구축",
    description:
      "세종시 최초의 BRT 시스템을 도입하여 시민의 이동권을 혁신적으로 개선하고, 대중교통 중심의 도시 교통 체계를 확립했습니다.",
    color: "bg-blue-50 border-blue-200",
  },
  {
    icon: "🏛️",
    title: "공공기관 이전 완료",
    description:
      "중앙행정기관 및 국책연구기관의 세종시 이전을 성공적으로 완료하여 실질적 행정수도의 기반을 마련했습니다.",
    color: "bg-emerald-50 border-emerald-200",
  },
  {
    icon: "🏗️",
    title: "도시 기반 인프라 확충",
    description:
      "도로, 상하수도, 공원, 문화시설 등 도시 기반 인프라를 체계적으로 구축하여 시민 삶의 질을 높였습니다.",
    color: "bg-amber-50 border-amber-200",
  },
  {
    icon: "👥",
    title: "세종시 인구 30만 달성 기여",
    description:
      "정주 여건 개선과 일자리 창출을 통해 세종시 인구 30만 시대를 열었으며, 대한민국에서 가장 빠르게 성장하는 도시로 만들었습니다.",
    color: "bg-rose-50 border-rose-200",
  },
];

const timeline = [
  { year: "2014 ~ 2022", role: "세종특별자치시장 (초대·2대)", highlight: true },
  { year: "2012 ~ 2014", role: "행정중심복합도시건설청 자문위원" },
  { year: "2008 ~ 2012", role: "충청남도 행정부지사" },
  { year: "2004 ~ 2008", role: "대통령비서실 지역균형발전비서관" },
  { year: "2000 ~ 2004", role: "충청남도 기획관리실장" },
  { year: "1980", role: "충남대학교 행정학과 졸업" },
];

const galleryItems = [
  {
    title: "세종시 BRT 개통식",
    subtitle: "시민과 함께한 BRT 개통 현장",
    gradient: "from-primary to-primary-light",
  },
  {
    title: "공공기관 이전 기념식",
    subtitle: "행정수도 기반 완성의 순간",
    gradient: "from-primary-dark to-primary",
  },
  {
    title: "시민과의 대화",
    subtitle: "현장에서 듣는 시민의 목소리",
    gradient: "from-sub-accent to-primary-light",
  },
  {
    title: "세종시 도시 전경",
    subtitle: "함께 만들어온 세종의 오늘",
    gradient: "from-accent to-accent-light",
  },
  {
    title: "교통 인프라 현장 점검",
    subtitle: "시민 교통 편의를 위한 발걸음",
    gradient: "from-primary-light to-sub-accent",
  },
  {
    title: "지역 주민 간담회",
    subtitle: "소통하는 리더십",
    gradient: "from-primary to-accent",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary via-primary-dark to-[#0f2557] text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 right-20 w-80 h-80 bg-accent rounded-full blur-3xl" />
          <div className="absolute bottom-10 left-10 w-64 h-64 bg-white rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 lg:py-36">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-sm mb-6">
              <span className="w-2 h-2 bg-accent rounded-full mr-2" />
              후보 소개
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight tracking-tight mb-6">
              세종의 시작과 함께한
              <br />
              <span className="text-accent-light">이춘희</span>입니다
            </h1>
            <p className="text-lg sm:text-xl text-white/80 max-w-2xl mx-auto leading-relaxed">
              초대·2대 세종특별자치시장으로서 행정수도의 기반을 다졌습니다.
              <br className="hidden sm:block" />
              이제 세종의 완성을 위해 다시 도전합니다.
            </p>
          </div>
        </div>

        {/* Wave Separator */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg
            viewBox="0 0 1440 120"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full"
            aria-hidden="true"
          >
            <path
              d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z"
              fill="white"
            />
          </svg>
        </div>
      </section>

      {/* 인사말 (Greeting) */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10 sm:mb-14">
            <p className="text-accent font-semibold text-sm uppercase tracking-wider mb-2">
              Greeting
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-text">
              인사말
            </h2>
          </div>

          <div className="relative bg-surface rounded-3xl p-8 sm:p-12 border border-border">
            {/* Decorative quote mark */}
            <div
              className="absolute top-4 left-6 sm:top-6 sm:left-10 text-6xl sm:text-8xl text-primary/10 font-serif leading-none select-none"
              aria-hidden="true"
            >
              &ldquo;
            </div>

            <blockquote className="relative z-10">
              <p className="text-lg sm:text-xl lg:text-2xl text-text leading-relaxed sm:leading-loose font-medium text-center">
                사랑하는 세종시민 여러분,
                <br />
                세종의 시작을 함께 했던 이춘희입니다.
                <br />
                <span className="text-primary font-bold">
                  이제 세종의 완성을 위해 다시 도전합니다.
                </span>
              </p>
            </blockquote>

            <div className="mt-8 flex items-center justify-center gap-4">
              <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br from-primary to-primary-light rounded-full flex items-center justify-center shadow-lg">
                <span className="text-white font-bold text-lg sm:text-xl">
                  춘희
                </span>
              </div>
              <div className="text-left">
                <p className="font-bold text-text text-lg sm:text-xl">
                  이춘희
                </p>
                <p className="text-text-light text-sm sm:text-base">
                  세종특별자치시장 후보
                </p>
              </div>
            </div>
          </div>

          <p className="mt-8 sm:mt-12 text-base sm:text-lg text-text-light leading-relaxed sm:leading-loose text-center max-w-3xl mx-auto">
            저 이춘희는 세종특별자치시의 초대·2대 시장으로서 행정중심복합도시의
            기반을 구축하고, 세종시를 대한민국의 실질적 행정수도로 성장시키기 위해
            온 힘을 다해 왔습니다. BRT 교통 체계 도입, 공공기관 이전 완료, 도시
            기반 인프라 확충 등 세종시의 뼈대를 세우는 데 함께했습니다. 이제 그
            경험과 열정을 바탕으로 세종시의 완성을 위해 다시 한번 시민 여러분 앞에
            섰습니다.
          </p>
        </div>
      </section>

      {/* 약력 (Career Timeline) */}
      <section className="py-16 sm:py-24 bg-surface">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16">
            <p className="text-accent font-semibold text-sm uppercase tracking-wider mb-2">
              Career
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-text mb-4">
              약력
            </h2>
            <p className="text-text-light text-lg max-w-2xl mx-auto">
              공직 생활과 세종시 발전을 위한 헌신의 기록
            </p>
          </div>

          {/* Key Positions */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-12">
            <div className="bg-white rounded-2xl p-6 sm:p-8 border-2 border-primary/20 shadow-sm">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                  <span className="text-xl" role="img" aria-label="관공서">
                    🏛️
                  </span>
                </div>
                <span className="text-sm font-semibold text-primary bg-primary/10 px-3 py-1 rounded-full">
                  핵심 경력
                </span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-text mb-1">
                전 세종특별자치시장
              </h3>
              <p className="text-text-light text-base sm:text-lg">
                초대·2대 (2014~2022)
              </p>
            </div>

            <div className="bg-white rounded-2xl p-6 sm:p-8 border-2 border-accent/20 shadow-sm">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-accent/10 rounded-full flex items-center justify-center">
                  <span className="text-xl" role="img" aria-label="건설">
                    🏗️
                  </span>
                </div>
                <span className="text-sm font-semibold text-accent bg-accent/10 px-3 py-1 rounded-full">
                  대표 성과
                </span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-text mb-1">
                행정중심복합도시 기반 구축
              </h3>
              <p className="text-text-light text-base sm:text-lg">
                행정수도 기반 조성
              </p>
            </div>
          </div>

          {/* Timeline */}
          <div className="relative">
            {/* Vertical Line */}
            <div
              className="absolute left-4 sm:left-8 top-0 bottom-0 w-0.5 bg-border"
              aria-hidden="true"
            />

            <ol className="space-y-6" aria-label="경력 타임라인">
              {timeline.map((item, index) => (
                <li key={index} className="relative pl-12 sm:pl-20">
                  {/* Dot */}
                  <div
                    className={`absolute left-2.5 sm:left-6.5 top-1.5 w-3 h-3 rounded-full border-2 ${
                      item.highlight
                        ? "bg-primary border-primary shadow-md"
                        : "bg-white border-text-light"
                    }`}
                    aria-hidden="true"
                  />

                  <div
                    className={`rounded-xl p-4 sm:p-5 ${
                      item.highlight
                        ? "bg-primary/5 border border-primary/20"
                        : "bg-white border border-border"
                    }`}
                  >
                    <span
                      className={`text-sm font-semibold ${
                        item.highlight ? "text-primary" : "text-text-light"
                      }`}
                    >
                      {item.year}
                    </span>
                    <p
                      className={`text-base sm:text-lg font-medium mt-1 ${
                        item.highlight ? "text-text font-bold" : "text-text"
                      }`}
                    >
                      {item.role}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* 주요 성과 (Key Achievements) */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16">
            <p className="text-accent font-semibold text-sm uppercase tracking-wider mb-2">
              Achievements
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-text mb-4">
              주요 성과
            </h2>
            <p className="text-text-light text-lg max-w-2xl mx-auto">
              세종시 초대·2대 시장으로서 이룬 핵심 성과를 소개합니다.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 lg:gap-8">
            {achievements.map((item, index) => (
              <article
                key={index}
                className={`group p-6 sm:p-8 rounded-2xl border-2 ${item.color} hover:shadow-lg transition-all hover:-translate-y-1`}
              >
                <div
                  className="text-4xl sm:text-5xl mb-4"
                  role="img"
                  aria-label={item.title}
                >
                  {item.icon}
                </div>
                <h3 className="font-bold text-xl sm:text-2xl text-text mb-3">
                  {item.title}
                </h3>
                <p className="text-base sm:text-lg text-text-light leading-relaxed">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 사진/영상 갤러리 */}
      <section className="py-16 sm:py-24 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16">
            <p className="text-accent font-semibold text-sm uppercase tracking-wider mb-2">
              Gallery
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-text mb-4">
              사진 갤러리
            </h2>
            <p className="text-text-light text-lg max-w-2xl mx-auto">
              세종시와 함께한 발걸음을 사진으로 돌아봅니다.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {galleryItems.map((item, index) => (
              <figure
                key={index}
                className="group relative rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all hover:-translate-y-1 border border-border bg-white"
              >
                {/* Gradient placeholder for photo */}
                <div
                  className={`aspect-[4/3] bg-gradient-to-br ${item.gradient} flex items-center justify-center relative`}
                >
                  <div className="absolute inset-0 bg-black/5 group-hover:bg-black/0 transition-colors" />
                  <div className="text-center z-10 px-4">
                    <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center mx-auto mb-3">
                      <svg
                        className="w-8 h-8 text-white/80"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={1.5}
                          d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                        />
                      </svg>
                    </div>
                    <p className="text-white/90 text-sm font-medium">
                      사진 준비중
                    </p>
                  </div>
                </div>
                <figcaption className="p-4 sm:p-5">
                  <h3 className="font-bold text-text text-base sm:text-lg group-hover:text-primary transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-sm text-text-light mt-1">
                    {item.subtitle}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* CTA 배너 */}
      <section className="py-16 sm:py-24 bg-gradient-to-r from-primary to-primary-light text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            세종의 완성, 함께 만들어 갑시다
          </h2>
          <p className="text-lg sm:text-xl text-white/80 mb-8 max-w-2xl mx-auto">
            경험과 실력으로 검증된 이춘희와 함께
            <br className="hidden sm:block" />
            세종시의 내일을 완성해 주십시오.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/pledges"
              className="inline-flex items-center justify-center px-8 py-4 bg-white text-primary font-bold text-lg rounded-full hover:bg-gray-100 transition-all shadow-lg hover:shadow-xl"
            >
              공약 보기
              <svg
                className="w-5 h-5 ml-2"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </Link>
            <Link
              href="/participate"
              className="inline-flex items-center justify-center px-8 py-4 bg-accent text-white font-bold text-lg rounded-full hover:bg-accent-light transition-all shadow-lg hover:shadow-xl"
            >
              지지하기
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
