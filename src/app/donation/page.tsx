import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "후원 안내",
  description: "이춘희 후보 후원금 안내. 공직선거법을 준수한 합법적 후원 방법을 확인하세요.",
};

export default function DonationPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary via-primary-dark to-[#0f2557] text-white py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-accent-light font-semibold text-sm uppercase tracking-wider mb-3">Donation Guide</p>
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">후원 안내</h1>
          <p className="text-lg sm:text-xl text-white/80 max-w-2xl mx-auto">
            세종시의 미래를 함께 만들어가는 소중한 후원에 감사드립니다.
          </p>
        </div>
      </section>

      {/* 법적 고지 배너 */}
      <section className="bg-amber-50 border-b border-amber-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-start gap-3">
            <svg className="w-6 h-6 text-amber-600 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
            </svg>
            <p className="text-sm text-amber-800">
              <strong>법적 안내:</strong> 본 후원 안내는 공직선거법 제111조~제116조에 따라 운영됩니다.
              후원금은 선거관리위원회의 규정에 따라 투명하게 관리됩니다.
            </p>
          </div>
        </div>
      </section>

      {/* 후원 한도 안내 */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-text mb-4">법적 후원 한도 안내</h2>
            <p className="text-text-light text-lg max-w-2xl mx-auto">
              공직선거법에 따른 후원금 한도를 안내드립니다.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <div className="bg-surface rounded-2xl p-8 border border-border text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">👤</span>
              </div>
              <h3 className="font-bold text-lg text-text mb-2">개인 후원</h3>
              <p className="text-3xl font-bold text-primary mb-2">연 500만원</p>
              <p className="text-sm text-text-light">1회 120만원 이내</p>
            </div>

            <div className="bg-surface rounded-2xl p-8 border border-border text-center">
              <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">📋</span>
              </div>
              <h3 className="font-bold text-lg text-text mb-2">기부금 영수증</h3>
              <p className="text-3xl font-bold text-accent mb-2">세액공제</p>
              <p className="text-sm text-text-light">10만원까지 전액 공제</p>
            </div>

            <div className="bg-surface rounded-2xl p-8 border border-border text-center">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">⚠️</span>
              </div>
              <h3 className="font-bold text-lg text-text mb-2">익명 후원</h3>
              <p className="text-3xl font-bold text-red-600 mb-2">불가</p>
              <p className="text-sm text-text-light">실명 확인 필수</p>
            </div>
          </div>
        </div>
      </section>

      {/* 후원 방법 */}
      <section className="py-16 sm:py-24 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-text mb-4">후원 계좌 및 방법</h2>
          </div>

          <div className="max-w-2xl mx-auto space-y-6">
            {/* 계좌 정보 */}
            <div className="bg-white rounded-2xl p-8 border border-border shadow-sm">
              <h3 className="font-bold text-lg text-primary mb-4 flex items-center gap-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                </svg>
                후원 계좌
              </h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between py-3 border-b border-border">
                  <span className="text-text-light">은행</span>
                  <span className="font-semibold text-text">선거관리위원회 지정 계좌</span>
                </div>
                <div className="flex items-center justify-between py-3 border-b border-border">
                  <span className="text-text-light">계좌번호</span>
                  <span className="font-semibold text-text">선관위 확인 후 안내 예정</span>
                </div>
                <div className="flex items-center justify-between py-3">
                  <span className="text-text-light">예금주</span>
                  <span className="font-semibold text-text">이춘희 후원회</span>
                </div>
              </div>
            </div>

            {/* 후원 절차 */}
            <div className="bg-white rounded-2xl p-8 border border-border shadow-sm">
              <h3 className="font-bold text-lg text-primary mb-4">후원 절차</h3>
              <ol className="space-y-4">
                {[
                  "선거관리위원회 후원회 기탁금 계좌로 입금",
                  "입금 시 실명 확인 (성명 + 주민등록번호 앞자리)",
                  "후원금 영수증 자동 발급 (연말정산 세액공제 가능)",
                  "후원 내역은 선거관리위원회에서 투명하게 관리",
                ].map((step, i) => (
                  <li key={i} className="flex items-start gap-4">
                    <span className="w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center shrink-0 font-bold text-sm">
                      {i + 1}
                    </span>
                    <span className="text-text pt-1">{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            {/* 기부금 영수증 */}
            <div className="bg-white rounded-2xl p-8 border border-border shadow-sm">
              <h3 className="font-bold text-lg text-primary mb-4">기부금 영수증 발급 안내</h3>
              <ul className="space-y-3 text-text">
                <li className="flex items-start gap-2">
                  <svg className="w-5 h-5 text-primary shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  10만원 이하: 전액 세액공제 (110/100)
                </li>
                <li className="flex items-start gap-2">
                  <svg className="w-5 h-5 text-primary shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  10만원 초과: 15% 세액공제
                </li>
                <li className="flex items-start gap-2">
                  <svg className="w-5 h-5 text-primary shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  영수증은 선거관리위원회에서 발급
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 후원 불가 대상 */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-red-50 rounded-2xl p-8 border border-red-200">
            <h3 className="font-bold text-lg text-red-800 mb-4 flex items-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636" />
              </svg>
              후원 불가 대상 (공직선거법 준수)
            </h3>
            <ul className="space-y-2 text-red-700">
              {[
                "외국인 및 외국 법인",
                "국내 법인 및 단체",
                "국가·지방자치단체 기관",
                "특정 보조금을 받는 단체",
                "누적 기부 한도 초과자",
                "타인 명의 후원",
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="text-red-500 font-bold">✕</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="text-center mt-8">
            <p className="text-text-light text-sm">
              후원 관련 문의는 선거사무소로 연락 부탁드립니다.
            </p>
            <Link
              href="/office"
              className="inline-flex items-center text-primary font-semibold mt-2 hover:text-primary-light transition-colors"
            >
              선거사무소 안내
              <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
