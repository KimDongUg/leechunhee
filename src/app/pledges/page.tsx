"use client";

import { useState } from "react";
import Link from "next/link";

/* ───────────────────────────── data ───────────────────────────── */

const corePledges = [
  {
    number: 1,
    icon: "\u{1F3DB}\uFE0F",
    title: "행정수도 완성",
    subtitle: "실질적 행정수도 기능 강화 및 국회 이전 추진",
    color: "from-blue-600 to-primary",
    lightBg: "bg-blue-50",
    borderColor: "border-blue-200",
    badgeColor: "bg-blue-100 text-blue-700",
    problem: {
      label: "문제 인식",
      items: [
        "행정기관 이전은 완료되었으나 국회 등 헌법기관 이전이 지연되어 실질적 행정수도 기능이 미완성 상태",
        "세종-서울 간 이원화된 행정체계로 정책 결정 지연 및 업무 비효율 발생",
        "행정수도로서의 위상 부족으로 인재 유치와 도시 성장에 한계",
      ],
    },
    solution: {
      label: "해결책",
      items: [
        "국회 세종 분원 설치를 넘어 본회의장 이전을 위한 법적·제도적 기반 마련",
        "헌법기관 및 주요 공공기관의 단계적 세종 이전 로드맵 수립",
        "행정수도 완성 특별법 제정 추진으로 중앙정부와의 협력 체계 강화",
        "세종시 국제회의 및 외교 기능 유치를 통한 명실상부한 수도 기능 확보",
      ],
    },
    effect: {
      label: "기대 효과",
      items: [
        "행정수도 완성으로 세종시의 국가적 위상 확립 및 도시 브랜드 가치 상승",
        "행정 효율성 향상으로 정책 결정 속도 개선 및 시민 서비스 질 향상",
        "인구 유입 가속화 및 고급 인재 정착으로 지역 경제 활성화 촉진",
      ],
    },
  },
  {
    number: 2,
    icon: "\u{1F68C}",
    title: "교통 혁신",
    subtitle: "광역교통망 확충, BRT 노선 확대, 교통 인프라 고도화",
    color: "from-emerald-600 to-emerald-800",
    lightBg: "bg-emerald-50",
    borderColor: "border-emerald-200",
    badgeColor: "bg-emerald-100 text-emerald-700",
    problem: {
      label: "문제 인식",
      items: [
        "급격한 인구 증가에 비해 대중교통 인프라 확충이 뒤처져 극심한 출퇴근 교통 체증 발생",
        "BRT 노선이 도심 일부 구간에 한정되어 신도시 외곽 지역 주민의 이동 불편 심각",
        "세종-대전-천안 등 인접 도시와의 광역교통망 부족으로 생활권 연결성 취약",
      ],
    },
    solution: {
      label: "해결책",
      items: [
        "BRT 노선을 현재 대비 2배 이상 확대하여 생활권 전역 커버리지 확보",
        "세종-대전 간 광역급행버스(M-버스) 신설 및 배차 간격 단축",
        "자율주행 셔틀 시범 운행을 통한 스마트 교통 체계 도입",
        "자전거 도로 및 보행 네트워크 확충으로 친환경 교통 수단 활성화",
        "세종역(KTX) 조기 착공 추진을 통한 전국 접근성 대폭 개선",
      ],
    },
    effect: {
      label: "기대 효과",
      items: [
        "평균 출퇴근 시간 30% 단축으로 시민 삶의 질 대폭 향상",
        "대중교통 이용률 증가로 탄소 배출 감소 및 친환경 도시 실현",
        "광역교통망 개선으로 세종 생활권 확대 및 인구 유입 촉진",
      ],
    },
  },
  {
    number: 3,
    icon: "\u{1F4BC}",
    title: "경제 활성화",
    subtitle: "지역 경제 자립 기반 구축, 기업 유치, 일자리 창출",
    color: "from-amber-600 to-amber-800",
    lightBg: "bg-amber-50",
    borderColor: "border-amber-200",
    badgeColor: "bg-amber-100 text-amber-700",
    problem: {
      label: "문제 인식",
      items: [
        "공무원 중심의 인구 구성으로 민간 경제 기반이 취약하고 자영업 생태계 불안정",
        "청년층 일자리 부족으로 인해 세종에서 성장한 청년들의 외지 유출 심화",
        "지역 내 산업 다양성 부족으로 경기 변동에 취약한 경제 구조",
      ],
    },
    solution: {
      label: "해결책",
      items: [
        "첨단산업 특화단지 조성을 통한 IT·바이오·AI 기업 집중 유치",
        "청년 창업 지원센터 확대 및 창업 자금 지원 규모 2배 확대",
        "지역 소상공인 디지털 전환 지원 및 공동 마케팅 플랫폼 구축",
        "세종시 공공기관 연계 산학협력 프로그램 활성화로 양질의 일자리 창출",
        "전통시장 현대화 및 로컬 브랜드 육성을 통한 지역 상권 활성화",
      ],
    },
    effect: {
      label: "기대 효과",
      items: [
        "5년 내 민간 일자리 2만 개 이상 창출로 경제 자립 기반 확보",
        "청년 인구 정착률 향상으로 도시의 활력과 지속 가능한 성장 동력 확보",
        "지역 내 소비 순환 구조 강화로 자영업자 매출 증가 및 경제 생태계 선순환",
      ],
    },
  },
  {
    number: 4,
    icon: "\u{1F3E0}",
    title: "주거 안정",
    subtitle: "공공주택 공급 확대, 주거비 부담 완화, 신규 택지 개발",
    color: "from-rose-600 to-rose-800",
    lightBg: "bg-rose-50",
    borderColor: "border-rose-200",
    badgeColor: "bg-rose-100 text-rose-700",
    problem: {
      label: "문제 인식",
      items: [
        "급격한 인구 유입으로 주택 수요가 공급을 초과하여 집값 및 전월세 가격 급등",
        "신혼부부·청년층의 내 집 마련이 어려워 주거 불안정으로 인한 생활 스트레스 증가",
        "기존 택지 개발 완료 후 신규 공급 계획 부재로 중장기 주택난 우려",
      ],
    },
    solution: {
      label: "해결책",
      items: [
        "공공임대주택 5,000호 추가 공급 및 청년·신혼부부 특화 주거단지 조성",
        "주거비 부담 완화를 위한 전월세 안정 지원금 확대 및 보증금 지원 프로그램 신설",
        "세종 6·7생활권 등 신규 택지지구 조기 개발 추진",
        "노후 아파트 리모델링 지원 및 주거환경 개선 사업 확대",
        "1인 가구 맞춤형 소형 주택 공급 확대로 다양한 주거 수요 대응",
      ],
    },
    effect: {
      label: "기대 효과",
      items: [
        "안정적인 주택 공급으로 주거비 부담 경감 및 시민 생활 안정",
        "청년·신혼부부의 세종 정착률 향상으로 균형 잡힌 인구 구조 형성",
        "쾌적한 주거환경 조성으로 도시 만족도 및 삶의 질 향상",
      ],
    },
  },
  {
    number: 5,
    icon: "\u2764\uFE0F",
    title: "복지 강화",
    subtitle: "생애주기별 맞춤 복지, 돌봄 체계 강화, 어르신 지원",
    color: "from-purple-600 to-purple-800",
    lightBg: "bg-purple-50",
    borderColor: "border-purple-200",
    badgeColor: "bg-purple-100 text-purple-700",
    problem: {
      label: "문제 인식",
      items: [
        "영유아·아동 돌봄 시설이 수요 대비 부족하여 맞벌이 가정의 돌봄 공백 심각",
        "급속한 고령화 진행에 비해 어르신 복지 인프라 및 프로그램이 부족",
        "장애인, 한부모 가정 등 취약계층에 대한 맞춤형 지원 체계 미흡",
      ],
    },
    solution: {
      label: "해결책",
      items: [
        "국공립 어린이집 확충 및 긴급 돌봄 서비스 24시간 운영 체계 구축",
        "어르신 건강관리 센터 권역별 설치 및 AI 기반 독거노인 안심 돌봄 시스템 도입",
        "생애주기별(영유아-청소년-청년-중장년-노년) 맞춤형 복지 로드맵 수립",
        "장애인 이동권 보장 강화 및 장애인 고용 촉진을 위한 사회적 기업 육성",
        "마을 단위 커뮤니티 케어 시스템 구축으로 주민 주도 복지 실현",
      ],
    },
    effect: {
      label: "기대 효과",
      items: [
        "돌봄 공백 해소로 맞벌이 가정의 양육 부담 경감 및 출산율 향상 기여",
        "어르신 건강 수명 연장 및 독거노인 고독사 예방으로 안전한 노후 보장",
        "촘촘한 사회 안전망 구축으로 누구도 소외되지 않는 포용적 세종 실현",
      ],
    },
  },
];

type CategoryKey = "교통" | "경제" | "주거" | "교육" | "복지";

interface CategoryPledge {
  title: string;
  description: string;
}

const categoryPledges: Record<CategoryKey, CategoryPledge[]> = {
  교통: [
    {
      title: "BRT 2단계 노선 확대",
      description:
        "기존 BRT 노선을 5-1·5-2생활권까지 연장하고 배차 간격을 최대 5분으로 단축하여 대중교통 접근성을 획기적으로 개선합니다.",
    },
    {
      title: "세종역(KTX) 조기 착공",
      description:
        "수도권 및 전국 주요 도시와의 접근성을 높이기 위해 세종역 KTX 정차 조기 실현을 추진합니다.",
    },
    {
      title: "광역급행버스(M-버스) 신설",
      description:
        "세종-대전, 세종-천안, 세종-청주 간 광역급행노선을 신설하여 생활권 연결성을 대폭 강화합니다.",
    },
    {
      title: "자율주행 셔틀 도입",
      description:
        "첨단교통 시범도시로서 자율주행 셔틀을 운영하여 교통 사각지대를 해소하고 스마트시티 위상을 확립합니다.",
    },
    {
      title: "보행·자전거 친화도시 조성",
      description:
        "도심 내 자전거 전용도로 50km 추가 건설 및 보행 네트워크 확충으로 친환경 교통 문화를 선도합니다.",
    },
  ],
  경제: [
    {
      title: "첨단산업 특화단지 조성",
      description:
        "AI, 바이오, 반도체 등 미래 핵심 산업 기업을 유치하기 위한 특화단지를 조성하고 세제 혜택을 제공합니다.",
    },
    {
      title: "청년 창업 지원 허브",
      description:
        "창업 인큐베이팅 센터 3개소 추가 설치 및 최대 5천만 원 무이자 창업자금 지원 프로그램을 운영합니다.",
    },
    {
      title: "소상공인 디지털 전환 지원",
      description:
        "소상공인의 온라인 판로 개척을 위한 공동 플랫폼 구축 및 디지털 마케팅 교육을 지원합니다.",
    },
    {
      title: "지역화폐 활성화",
      description:
        "세종사랑 지역화폐 캐시백 비율 확대 및 가맹점 확충으로 지역 내 소비 순환을 촉진합니다.",
    },
    {
      title: "산학협력 일자리 플랫폼",
      description:
        "지역 대학 및 공공기관과 연계한 인턴십·취업 연계 프로그램을 통해 양질의 일자리를 창출합니다.",
    },
  ],
  주거: [
    {
      title: "공공임대주택 5,000호 공급",
      description:
        "청년·신혼부부·고령층 등 다양한 주거 수요에 맞춘 공공임대주택을 집중 공급합니다.",
    },
    {
      title: "전월세 안정 지원금",
      description:
        "저소득 가구 대상 전월세 보증금 지원 및 월세 보조금을 확대하여 주거비 부담을 완화합니다.",
    },
    {
      title: "신규 택지지구 개발",
      description:
        "세종 6·7생활권 등 신규 택지 조기 개발을 추진하여 중장기 주택 공급 안정성을 확보합니다.",
    },
    {
      title: "주거환경 개선 사업",
      description:
        "노후 아파트 리모델링 지원, 에너지 효율화 사업을 통해 기존 주거단지의 품질을 높입니다.",
    },
    {
      title: "1인 가구 맞춤 주거",
      description:
        "증가하는 1인 가구를 위한 소형 주택 및 셰어하우스 공급을 확대합니다.",
    },
  ],
  교육: [
    {
      title: "공교육 경쟁력 강화",
      description:
        "우수 교원 확보 및 학교 시설 현대화를 통해 사교육 없이도 질 높은 교육을 받을 수 있는 환경을 조성합니다.",
    },
    {
      title: "글로벌 교육 특구 지정",
      description:
        "국제학교 유치 및 외국어 교육 강화 프로그램을 통해 세종을 글로벌 인재 양성의 거점으로 육성합니다.",
    },
    {
      title: "평생학습 도시 구축",
      description:
        "시민 누구나 접근 가능한 평생학습 센터를 권역별로 설치하고 온라인 교육 플랫폼을 구축합니다.",
    },
    {
      title: "돌봄교실 확대",
      description:
        "초등 방과후 돌봄교실을 전 학교에 확대 운영하고, 양질의 프로그램을 제공하여 교육과 돌봄을 동시에 해결합니다.",
    },
    {
      title: "직업교육·진로 체험 센터",
      description:
        "청소년 진로 체험 센터를 확대하고 지역 산업 연계 직업교육 프로그램을 강화합니다.",
    },
  ],
  복지: [
    {
      title: "국공립 어린이집 확충",
      description:
        "생활권별 국공립 어린이집을 추가 설치하고 운영 시간을 연장하여 맞벌이 가정의 돌봄 공백을 해소합니다.",
    },
    {
      title: "어르신 건강관리 센터",
      description:
        "권역별 어르신 전용 건강관리 센터를 설치하여 만성질환 관리, 재활 프로그램 등을 종합적으로 제공합니다.",
    },
    {
      title: "AI 기반 독거노인 돌봄",
      description:
        "AI 스피커 및 IoT 센서를 활용한 독거노인 안심 돌봄 시스템을 구축하여 고독사를 예방합니다.",
    },
    {
      title: "장애인 이동권 보장",
      description:
        "저상버스 비율 100% 달성 및 장애인 콜택시 확대 운영으로 장애인의 이동 편의를 보장합니다.",
    },
    {
      title: "커뮤니티 케어 확대",
      description:
        "마을 단위 돌봄 공동체를 육성하여 주민 스스로 돌봄과 나눔을 실천하는 자치 복지 모델을 구축합니다.",
    },
  ],
};

const categories: { key: CategoryKey; icon: string; label: string }[] = [
  { key: "교통", icon: "\u{1F68C}", label: "교통" },
  { key: "경제", icon: "\u{1F4BC}", label: "경제" },
  { key: "주거", icon: "\u{1F3E0}", label: "주거" },
  { key: "교육", icon: "\u{1F4DA}", label: "교육" },
  { key: "복지", icon: "\u2764\uFE0F", label: "복지" },
];

/* ──────────────────────── sub-components ───────────────────────── */

function SectionBadge({ text }: { text: string }) {
  return (
    <span className="inline-block px-3 py-1 text-xs font-bold uppercase tracking-wider text-accent bg-accent/10 rounded-full">
      {text}
    </span>
  );
}

function DetailBlock({
  icon,
  label,
  items,
  accentClass,
}: {
  icon: React.ReactNode;
  label: string;
  items: string[];
  accentClass: string;
}) {
  return (
    <div className="space-y-3">
      <h4 className={`flex items-center gap-2 font-bold text-base ${accentClass}`}>
        {icon}
        {label}
      </h4>
      <ul className="space-y-2 pl-1">
        {items.map((item, i) => (
          <li key={i} className="flex items-start gap-2 text-sm text-text leading-relaxed">
            <span className={`mt-1.5 w-1.5 h-1.5 rounded-full shrink-0 ${accentClass.replace("text-", "bg-")}`} />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ──────────── client component: category tabs ─────────────────── */

function CategoryTabs() {
  const [active, setActive] = useState<CategoryKey>("교통");

  return (
    <section className="py-16 sm:py-24 bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* heading */}
        <div className="text-center mb-12 sm:mb-16">
          <SectionBadge text="Category Pledges" />
          <h2 className="text-3xl sm:text-4xl font-bold text-text mt-3 mb-4">
            분야별 세부 공약
          </h2>
          <p className="text-text-light text-lg max-w-2xl mx-auto">
            각 분야를 선택하시면 이춘희 후보의 세부 공약을 확인하실 수 있습니다.
          </p>
        </div>

        {/* tab buttons */}
        <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-10">
          {categories.map((cat) => (
            <button
              key={cat.key}
              onClick={() => setActive(cat.key)}
              className={`inline-flex items-center gap-2 px-5 py-2.5 sm:px-6 sm:py-3 rounded-full font-semibold text-sm sm:text-base transition-all ${
                active === cat.key
                  ? "bg-primary text-white shadow-lg shadow-primary/25 scale-105"
                  : "bg-white text-text border border-border hover:border-primary/30 hover:text-primary"
              }`}
            >
              <span className="text-lg">{cat.icon}</span>
              {cat.label}
            </button>
          ))}
        </div>

        {/* pledge cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categoryPledges[active].map((pledge, idx) => (
            <div
              key={`${active}-${idx}`}
              className="bg-white rounded-2xl border border-border p-6 hover:shadow-lg hover:-translate-y-1 transition-all group"
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="flex items-center justify-center w-9 h-9 rounded-full bg-primary/10 text-primary font-bold text-sm">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <h4 className="font-bold text-text group-hover:text-primary transition-colors">
                  {pledge.title}
                </h4>
              </div>
              <p className="text-sm text-text-light leading-relaxed">{pledge.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ──────────────────────── main page ───────────────────────────── */

export default function PledgesPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary via-primary-dark to-[#0f2557] text-white overflow-hidden">
        {/* background decorations */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-72 h-72 bg-white rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-accent rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 lg:py-32">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-sm mb-6">
              <span className="w-2 h-2 bg-accent rounded-full mr-2 animate-pulse" />
              Core Pledges
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight tracking-tight mb-6">
              핵심 공약
            </h1>
            <p className="text-lg sm:text-xl text-white/80 max-w-2xl mx-auto leading-relaxed">
              세종시의 완성과 시민의 삶의 질 향상을 위한
              <br className="hidden sm:block" />
              이춘희의 다섯 가지 핵심 약속을 소개합니다.
            </p>
          </div>
        </div>

        {/* wave separator */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
            <path
              d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z"
              fill="white"
            />
          </svg>
        </div>
      </section>

      {/* 5대 핵심 공약 */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* section header */}
          <div className="text-center mb-12 sm:mb-20">
            <SectionBadge text="5 Core Pledges" />
            <h2 className="text-3xl sm:text-4xl font-bold text-text mt-3 mb-4">5대 핵심 공약</h2>
            <p className="text-text-light text-lg max-w-2xl mx-auto">
              이춘희가 반드시 실현할 다섯 가지 핵심 공약입니다.
              <br className="hidden sm:block" />
              문제 인식부터 해결책, 기대 효과까지 투명하게 공개합니다.
            </p>
          </div>

          {/* pledge cards */}
          <div className="space-y-12 lg:space-y-16">
            {corePledges.map((pledge) => (
              <div
                key={pledge.number}
                id={`pledge-${pledge.number}`}
                className="scroll-mt-28"
              >
                {/* card */}
                <div className={`rounded-3xl border-2 ${pledge.borderColor} overflow-hidden`}>
                  {/* card header */}
                  <div className={`bg-gradient-to-r ${pledge.color} text-white p-6 sm:p-8`}>
                    <div className="flex items-center gap-4">
                      <span className="text-4xl sm:text-5xl">{pledge.icon}</span>
                      <div>
                        <span className="inline-block px-3 py-0.5 bg-white/20 rounded-full text-xs font-bold tracking-wider mb-1">
                          공약 {pledge.number}
                        </span>
                        <h3 className="text-2xl sm:text-3xl font-bold">{pledge.title}</h3>
                        <p className="text-white/80 text-sm sm:text-base mt-1">{pledge.subtitle}</p>
                      </div>
                    </div>
                  </div>

                  {/* card body */}
                  <div className={`${pledge.lightBg} p-6 sm:p-8`}>
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                      {/* 문제 인식 */}
                      <DetailBlock
                        icon={
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                        }
                        label={pledge.problem.label}
                        items={pledge.problem.items}
                        accentClass="text-red-600"
                      />

                      {/* 해결책 */}
                      <DetailBlock
                        icon={
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                          </svg>
                        }
                        label={pledge.solution.label}
                        items={pledge.solution.items}
                        accentClass="text-primary"
                      />

                      {/* 기대 효과 */}
                      <DetailBlock
                        icon={
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                          </svg>
                        }
                        label={pledge.effect.label}
                        items={pledge.effect.items}
                        accentClass="text-emerald-600"
                      />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 분야별 세부 공약 (interactive tabs) */}
      <CategoryTabs />

      {/* CTA section */}
      <section className="py-16 sm:py-24 bg-gradient-to-r from-primary to-primary-light text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            함께 만들어가는 세종의 미래
          </h2>
          <p className="text-lg sm:text-xl text-white/80 mb-8 max-w-2xl mx-auto">
            이춘희의 공약에 대한 시민 여러분의 소중한 의견을 기다립니다.
            <br className="hidden sm:block" />
            더 나은 세종을 위해 함께 고민하고 실천하겠습니다.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/participate#opinion"
              className="inline-flex items-center justify-center px-8 py-4 bg-white text-primary font-bold rounded-full hover:bg-gray-100 transition-all shadow-lg hover:shadow-xl"
            >
              시민 의견 보내기
            </Link>
            <Link
              href="/participate"
              className="inline-flex items-center justify-center px-8 py-4 bg-accent text-white font-bold rounded-full hover:bg-accent-light transition-all shadow-lg hover:shadow-xl"
            >
              지지 선언하기
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
