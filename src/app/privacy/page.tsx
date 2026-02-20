import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "개인정보처리방침",
  description: "이춘희 선거사무소 개인정보처리방침",
};

export default function PrivacyPage() {
  return (
    <section className="py-16 sm:py-24 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl sm:text-4xl font-bold text-text mb-8">개인정보처리방침</h1>

        <div className="prose prose-lg max-w-none text-text space-y-8">
          <div>
            <h2 className="text-xl font-bold text-text mb-3">1. 개인정보의 수집 및 이용 목적</h2>
            <p className="text-text-light leading-relaxed">
              이춘희 선거사무소(이하 &ldquo;사무소&rdquo;)는 다음의 목적을 위하여 개인정보를 처리합니다.
              처리하고 있는 개인정보는 다음의 목적 이외의 용도로는 이용되지 않으며,
              이용 목적이 변경되는 경우에는 별도의 동의를 받는 등 필요한 조치를 이행할 예정입니다.
            </p>
            <ul className="list-disc list-inside text-text-light mt-3 space-y-1">
              <li>지지 선언 및 자원봉사 신청 접수</li>
              <li>시민 의견 접수 및 회신</li>
              <li>선거 관련 안내 및 소식 전달</li>
            </ul>
          </div>

          <div>
            <h2 className="text-xl font-bold text-text mb-3">2. 수집하는 개인정보 항목</h2>
            <ul className="list-disc list-inside text-text-light space-y-1">
              <li>필수항목: 이름, 연락처(휴대전화번호), 거주지역</li>
              <li>선택항목: 응원 메시지, 의견 내용</li>
            </ul>
          </div>

          <div>
            <h2 className="text-xl font-bold text-text mb-3">3. 개인정보의 보유 및 이용 기간</h2>
            <p className="text-text-light leading-relaxed">
              수집된 개인정보는 선거 종료 후 지체 없이 파기합니다.
              다만, 법령에 따라 보존이 필요한 경우에는 해당 기간 동안 보존합니다.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-text mb-3">4. 개인정보의 제3자 제공</h2>
            <p className="text-text-light leading-relaxed">
              사무소는 원칙적으로 정보주체의 개인정보를 제3자에게 제공하지 않습니다.
              다만, 정보주체의 동의가 있거나 법률의 특별한 규정이 있는 경우에 한해 제공할 수 있습니다.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-text mb-3">5. 개인정보의 파기</h2>
            <p className="text-text-light leading-relaxed">
              사무소는 개인정보 보유기간의 경과, 처리목적 달성 등 개인정보가 불필요하게 되었을 때에는
              지체 없이 해당 개인정보를 파기합니다.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-text mb-3">6. 정보주체의 권리·의무</h2>
            <p className="text-text-light leading-relaxed">
              정보주체는 언제든지 개인정보 열람·정정·삭제·처리정지를 요구할 수 있으며,
              개인정보 보호 관련 문의는 아래 연락처로 문의하시기 바랍니다.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-text mb-3">7. 개인정보 보호책임자</h2>
            <div className="bg-surface rounded-xl p-6 border border-border">
              <ul className="text-text-light space-y-2">
                <li><strong className="text-text">담당자:</strong> 이춘희 선거사무소 개인정보 보호 담당</li>
                <li><strong className="text-text">연락처:</strong> 044-123-4567</li>
                <li><strong className="text-text">주소:</strong> 세종특별자치시 한누리대로 2130</li>
              </ul>
            </div>
          </div>

          <div className="border-t border-border pt-6">
            <p className="text-sm text-text-light">
              본 개인정보처리방침은 2026년 2월 20일부터 시행됩니다.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
