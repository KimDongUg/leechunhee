import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "세종시 비전",
  description: "이춘희가 그리는 세종시의 미래 비전과 도시 발전 계획을 확인하세요.",
};

const roadmap = [
  {
    year: "2026",
    title: "기반 재정비",
    items: ["행정수도 기능 강화 로드맵 수립", "광역교통 마스터플랜 확정", "시민 소통 플랫폼 구축"],
  },
  {
    year: "2027",
    title: "본격 추진",
    items: ["국회 세종 이전 본격 추진", "BRT 3개 노선 신규 착공", "스마트시티 인프라 구축"],
  },
  {
    year: "2028",
    title: "성과 가시화",
    items: ["주요 국가기관 추가 이전", "자족도시 기반 산업단지 조성", "공공주택 1만 호 공급"],
  },
  {
    year: "2029",
    title: "완성 단계",
    items: ["실질적 행정수도 기능 완성", "세종시 인구 50만 시대", "자립형 경제 기반 확립"],
  },
];

const visionAreas = [
  {
    icon: "🏛️",
    title: "행정수도 완성",
    description: "국회를 비롯한 주요 국가기관의 세종 이전을 추진하여 실질적 행정수도로서의 위상을 확립합니다.",
    details: [
      "국회 세종의사당 건립 추진",
      "헌법재판소, 중앙선거관리위원회 이전",
      "정부세종청사 2단계 확장",
      "국제기구 유치 추진",
    ],
  },
  {
    icon: "🌆",
    title: "자족도시 실현",
    description: "베드타운을 넘어 일하고, 즐기고, 성장하는 자족적 도시를 만듭니다.",
    details: [
      "첨단산업 클러스터 조성",
      "지역 특화 일자리 5만 개 창출",
      "문화예술 인프라 확충",
      "대학·연구기관 유치",
    ],
  },
  {
    icon: "🚄",
    title: "광역 교통 허브",
    description: "KTX, BRT, 트램을 연계한 광역교통 네트워크로 수도권과의 접근성을 획기적으로 개선합니다.",
    details: [
      "세종역 KTX 연결",
      "BRT 노선 5개 확대",
      "도시철도(트램) 도입",
      "수도권 30분 생활권 실현",
    ],
  },
  {
    icon: "🌳",
    title: "친환경 스마트도시",
    description: "첨단 기술과 자연이 공존하는 미래형 친환경 스마트도시를 구현합니다.",
    details: [
      "탄소중립 도시 선언",
      "스마트 교통·에너지 시스템",
      "도시공원 확충 (1인당 녹지 30%↑)",
      "AI 기반 도시 관리 체계",
    ],
  },
];

export default function VisionPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary via-primary-dark to-[#0f2557] text-white py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-accent-light font-semibold text-sm uppercase tracking-wider mb-3">Vision for Sejong</p>
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">세종시 비전</h1>
          <p className="text-lg sm:text-xl text-white/80 max-w-2xl mx-auto">
            대한민국의 중심, 세종. 이춘희가 그리는 세종시의 미래입니다.
          </p>
        </div>
      </section>

      {/* 미래 비전 영역 */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-text mb-4">4대 미래 전략</h2>
            <p className="text-text-light text-lg max-w-2xl mx-auto">
              세종시를 대한민국 최고의 도시로 만들기 위한 이춘희의 4대 전략입니다.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {visionAreas.map((area, index) => (
              <div
                key={index}
                className="bg-surface rounded-2xl p-8 border border-border hover:shadow-lg transition-shadow"
              >
                <div className="text-4xl mb-4">{area.icon}</div>
                <h3 className="text-xl font-bold text-text mb-3">{area.title}</h3>
                <p className="text-text-light mb-5 leading-relaxed">{area.description}</p>
                <ul className="space-y-2">
                  {area.details.map((detail, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-text">
                      <svg className="w-5 h-5 text-primary shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      {detail}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 로드맵 */}
      <section className="py-16 sm:py-24 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16">
            <p className="text-accent font-semibold text-sm uppercase tracking-wider mb-2">Roadmap</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-text mb-4">장기 로드맵</h2>
            <p className="text-text-light text-lg max-w-2xl mx-auto">
              세종시 완성을 향한 단계별 추진 계획입니다.
            </p>
          </div>

          <div className="relative">
            {/* Timeline Line */}
            <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-primary/20 -translate-x-1/2" />

            <div className="space-y-8 md:space-y-0">
              {roadmap.map((phase, index) => (
                <div key={index} className={`md:flex items-center ${index % 2 === 0 ? "" : "md:flex-row-reverse"} mb-8`}>
                  <div className={`md:w-1/2 ${index % 2 === 0 ? "md:pr-12 md:text-right" : "md:pl-12"}`}>
                    <div className="bg-white rounded-2xl p-6 shadow-sm border border-border inline-block w-full">
                      <div className="flex items-center gap-3 mb-3">
                        <span className="px-3 py-1 bg-primary text-white text-sm font-bold rounded-full">
                          {phase.year}
                        </span>
                        <h3 className="font-bold text-lg text-text">{phase.title}</h3>
                      </div>
                      <ul className={`space-y-2 ${index % 2 === 0 ? "md:text-left" : ""}`}>
                        {phase.items.map((item, i) => (
                          <li key={i} className="flex items-start gap-2 text-sm text-text-light">
                            <span className="text-accent mt-0.5">&#9679;</span>
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Timeline Dot */}
                  <div className="hidden md:flex w-8 h-8 bg-primary rounded-full items-center justify-center shrink-0 relative z-10 shadow-lg">
                    <div className="w-3 h-3 bg-white rounded-full" />
                  </div>

                  <div className="md:w-1/2" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 도시 발전 계획 지도 */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-text mb-4">도시 발전 계획</h2>
            <p className="text-text-light text-lg max-w-2xl mx-auto">
              세종시 주요 개발 거점과 인프라 계획을 한눈에 확인하세요.
            </p>
          </div>

          {/* Map Placeholder */}
          <div className="bg-gradient-to-br from-primary/5 to-sub-accent/5 rounded-2xl border-2 border-dashed border-primary/20 p-12 sm:p-20 text-center">
            <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-10 h-10 text-primary/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-text mb-2">세종시 개발 계획 지도</h3>
            <p className="text-text-light">
              주요 개발 거점, 교통 인프라, 공공시설 위치를 표시한 인터랙티브 지도가 준비 중입니다.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
