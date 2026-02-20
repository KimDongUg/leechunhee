import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "선거사무소 안내",
  description: "이춘희 선거사무소 위치, 연락처, 운영시간 안내",
};

export default function OfficePage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary via-primary-dark to-[#0f2557] text-white py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-accent-light font-semibold text-sm uppercase tracking-wider mb-3">Campaign Office</p>
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">선거사무소 안내</h1>
          <p className="text-lg sm:text-xl text-white/80 max-w-2xl mx-auto">
            이춘희 선거사무소를 방문해 주세요.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* 정보 */}
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-text mb-8">찾아오시는 길</h2>

              <div className="space-y-6">
                {/* 주소 */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center shrink-0">
                    <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-bold text-text mb-1">주소</h3>
                    <p className="text-text-light">세종특별자치시 한누리대로 2130</p>
                    <p className="text-sm text-text-light mt-1">(우) 30151</p>
                  </div>
                </div>

                {/* 전화 */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center shrink-0">
                    <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-bold text-text mb-1">전화</h3>
                    <p className="text-text-light">044-123-4567</p>
                  </div>
                </div>

                {/* 운영시간 */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center shrink-0">
                    <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-bold text-text mb-1">운영 시간</h3>
                    <div className="text-text-light space-y-1">
                      <p>평일: 09:00 ~ 18:00</p>
                      <p>토요일: 09:00 ~ 13:00</p>
                      <p className="text-red-500">일요일 및 공휴일: 휴무</p>
                    </div>
                  </div>
                </div>

                {/* SNS */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center shrink-0">
                    <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-bold text-text mb-1">온라인 문의</h3>
                    <p className="text-text-light">카카오톡 채널에서도 문의하실 수 있습니다.</p>
                    <button className="mt-2 px-4 py-2 bg-[#FEE500] text-[#3C1E1E] font-semibold rounded-lg text-sm hover:bg-[#F5DC00] transition-colors">
                      카카오톡 채널 바로가기
                    </button>
                  </div>
                </div>
              </div>

              {/* 교통 안내 */}
              <div className="mt-10 bg-surface rounded-2xl p-6 border border-border">
                <h3 className="font-bold text-text mb-4">교통 안내</h3>
                <div className="space-y-3 text-sm">
                  <div className="flex items-start gap-3">
                    <span className="px-2 py-0.5 bg-green-100 text-green-700 font-semibold rounded text-xs shrink-0">
                      버스
                    </span>
                    <p className="text-text-light">BRT 990, 세종교통 301번 - 정부세종청사 하차 후 도보 5분</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="px-2 py-0.5 bg-blue-100 text-blue-700 font-semibold rounded text-xs shrink-0">
                      자가용
                    </span>
                    <p className="text-text-light">세종시청 방면 한누리대로 직진 - 건물 앞 주차 가능</p>
                  </div>
                </div>
              </div>
            </div>

            {/* 지도 */}
            <div>
              <div className="bg-gradient-to-br from-primary/5 to-sub-accent/5 rounded-2xl border-2 border-dashed border-primary/20 h-[400px] lg:h-full min-h-[400px] flex items-center justify-center">
                <div className="text-center p-8">
                  <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-10 h-10 text-primary/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                    </svg>
                  </div>
                  <h3 className="text-lg font-bold text-text mb-2">지도</h3>
                  <p className="text-text-light text-sm">
                    카카오맵 또는 네이버지도가<br />이 영역에 표시됩니다.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
