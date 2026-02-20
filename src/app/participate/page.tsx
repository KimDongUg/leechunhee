"use client";

import { useState, FormEvent } from "react";

const sejongDistricts = [
  "조치원읍",
  "연기면",
  "연동면",
  "부강면",
  "금남면",
  "장군면",
  "전의면",
  "전동면",
  "소정면",
  "한솔동",
  "새롬동",
  "나성동",
  "다정동",
  "어진동",
  "대평동",
  "보람동",
  "아름동",
  "종촌동",
  "고운동",
  "도담동",
  "해밀동",
  "반곡동",
  "집현동",
  "소담동",
];

const volunteerTimeSlots = [
  "평일 오전 (09:00~12:00)",
  "평일 오후 (12:00~18:00)",
  "평일 저녁 (18:00~21:00)",
  "주말 오전 (09:00~12:00)",
  "주말 오후 (12:00~18:00)",
  "주말 저녁 (18:00~21:00)",
];

const volunteerTasks = [
  "유세 지원",
  "전화 홍보",
  "현장 안내",
  "자료 배포",
  "사무 보조",
  "차량 지원",
  "기타",
];

export default function ParticipatePage() {
  // Support Declaration Form State
  const [supportForm, setSupportForm] = useState({
    name: "",
    phone: "",
    district: "",
    message: "",
    privacyAgreed: false,
  });
  const [supportErrors, setSupportErrors] = useState<Record<string, string>>({});
  const [supportSubmitted, setSupportSubmitted] = useState(false);

  // Volunteer Form State
  const [volunteerForm, setVolunteerForm] = useState({
    name: "",
    phone: "",
    timeSlots: [] as string[],
    tasks: [] as string[],
    privacyAgreed: false,
  });
  const [volunteerErrors, setVolunteerErrors] = useState<Record<string, string>>({});
  const [volunteerSubmitted, setVolunteerSubmitted] = useState(false);

  // Opinion Form State
  const [opinionForm, setOpinionForm] = useState({
    category: "정책 제안",
    name: "",
    contact: "",
    title: "",
    content: "",
    privacyAgreed: false,
  });
  const [opinionErrors, setOpinionErrors] = useState<Record<string, string>>({});
  const [opinionSubmitted, setOpinionSubmitted] = useState(false);

  // Support Form Handlers
  const validateSupportForm = () => {
    const errors: Record<string, string> = {};
    if (!supportForm.name.trim()) errors.name = "이름을 입력해 주세요.";
    if (!supportForm.phone.trim()) errors.phone = "연락처를 입력해 주세요.";
    else if (!/^01[016789]-?\d{3,4}-?\d{4}$/.test(supportForm.phone.replace(/\s/g, "")))
      errors.phone = "올바른 휴대폰 번호를 입력해 주세요.";
    if (!supportForm.district) errors.district = "거주 지역을 선택해 주세요.";
    if (!supportForm.privacyAgreed) errors.privacyAgreed = "개인정보 수집에 동의해 주세요.";
    return errors;
  };

  const handleSupportSubmit = (e: FormEvent) => {
    e.preventDefault();
    const errors = validateSupportForm();
    setSupportErrors(errors);
    if (Object.keys(errors).length === 0) {
      alert("지지 선언이 완료되었습니다. 이춘희 후보를 응원해 주셔서 감사합니다!");
      setSupportSubmitted(true);
      setSupportForm({ name: "", phone: "", district: "", message: "", privacyAgreed: false });
    }
  };

  // Volunteer Form Handlers
  const validateVolunteerForm = () => {
    const errors: Record<string, string> = {};
    if (!volunteerForm.name.trim()) errors.name = "이름을 입력해 주세요.";
    if (!volunteerForm.phone.trim()) errors.phone = "연락처를 입력해 주세요.";
    else if (!/^01[016789]-?\d{3,4}-?\d{4}$/.test(volunteerForm.phone.replace(/\s/g, "")))
      errors.phone = "올바른 휴대폰 번호를 입력해 주세요.";
    if (volunteerForm.timeSlots.length === 0) errors.timeSlots = "가능한 시간대를 하나 이상 선택해 주세요.";
    if (volunteerForm.tasks.length === 0) errors.tasks = "가능한 업무를 하나 이상 선택해 주세요.";
    if (!volunteerForm.privacyAgreed) errors.privacyAgreed = "개인정보 수집에 동의해 주세요.";
    return errors;
  };

  const handleVolunteerSubmit = (e: FormEvent) => {
    e.preventDefault();
    const errors = validateVolunteerForm();
    setVolunteerErrors(errors);
    if (Object.keys(errors).length === 0) {
      alert("자원봉사 신청이 완료되었습니다. 담당자가 빠른 시일 내에 연락드리겠습니다.");
      setVolunteerSubmitted(true);
      setVolunteerForm({ name: "", phone: "", timeSlots: [], tasks: [], privacyAgreed: false });
    }
  };

  const toggleVolunteerTimeSlot = (slot: string) => {
    setVolunteerForm((prev) => ({
      ...prev,
      timeSlots: prev.timeSlots.includes(slot)
        ? prev.timeSlots.filter((s) => s !== slot)
        : [...prev.timeSlots, slot],
    }));
  };

  const toggleVolunteerTask = (task: string) => {
    setVolunteerForm((prev) => ({
      ...prev,
      tasks: prev.tasks.includes(task)
        ? prev.tasks.filter((t) => t !== task)
        : [...prev.tasks, task],
    }));
  };

  // Opinion Form Handlers
  const validateOpinionForm = () => {
    const errors: Record<string, string> = {};
    if (!opinionForm.name.trim()) errors.name = "이름을 입력해 주세요.";
    if (!opinionForm.contact.trim()) errors.contact = "연락처를 입력해 주세요.";
    if (!opinionForm.title.trim()) errors.title = "제목을 입력해 주세요.";
    if (!opinionForm.content.trim()) errors.content = "내용을 입력해 주세요.";
    if (!opinionForm.privacyAgreed) errors.privacyAgreed = "개인정보 수집에 동의해 주세요.";
    return errors;
  };

  const handleOpinionSubmit = (e: FormEvent) => {
    e.preventDefault();
    const errors = validateOpinionForm();
    setOpinionErrors(errors);
    if (Object.keys(errors).length === 0) {
      alert("소중한 의견이 접수되었습니다. 정책 수립에 적극 반영하겠습니다. 감사합니다!");
      setOpinionSubmitted(true);
      setOpinionForm({ category: "정책 제안", name: "", contact: "", title: "", content: "", privacyAgreed: false });
    }
  };

  return (
    <>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary via-primary-dark to-[#0f2557] text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-64 h-64 bg-white rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-10 w-80 h-80 bg-accent rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 text-center">
          <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-sm mb-6">
            <span className="w-2 h-2 bg-accent rounded-full mr-2 animate-pulse" />
            Participation
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight tracking-tight mb-4">
            시민 참여
          </h1>
          <p className="text-lg sm:text-xl text-white/80 max-w-2xl mx-auto">
            세종시의 미래를 함께 만들어 갈 시민 여러분의 소중한 참여를 기다립니다.
            <br className="hidden sm:block" />
            지지 선언, 자원봉사, 시민 의견까지 다양한 방법으로 함께해 주세요.
          </p>
        </div>
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
            <path
              d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z"
              fill="white"
            />
          </svg>
        </div>
      </section>

      {/* Quick Navigation */}
      <section className="bg-white border-b border-border sticky top-16 sm:top-20 z-40">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center gap-2 sm:gap-4 py-3">
            <a
              href="#support"
              className="px-4 py-2 text-sm font-semibold text-primary bg-primary/5 rounded-full hover:bg-primary/10 transition-colors"
            >
              지지 선언
            </a>
            <a
              href="#volunteer"
              className="px-4 py-2 text-sm font-semibold text-text-light hover:text-primary hover:bg-primary/5 rounded-full transition-colors"
            >
              자원봉사 신청
            </a>
            <a
              href="#opinion"
              className="px-4 py-2 text-sm font-semibold text-text-light hover:text-primary hover:bg-primary/5 rounded-full transition-colors"
            >
              시민 의견 접수
            </a>
          </div>
        </div>
      </section>

      {/* Section 1: 지지 선언 */}
      <section id="support" className="py-16 sm:py-24 bg-white scroll-mt-32">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="text-center mb-10 sm:mb-14">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-2xl mb-5">
              <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                />
              </svg>
            </div>
            <p className="text-accent font-semibold text-sm uppercase tracking-wider mb-2">Support Declaration</p>
            <h2 className="text-2xl sm:text-3xl font-bold text-text mb-3">지지 선언</h2>
            <p className="text-text-light max-w-xl mx-auto">
              이춘희 후보에 대한 지지를 선언해 주세요.
              여러분의 한 표 한 표가 세종시의 미래를 바꿉니다.
            </p>
          </div>

          {/* Support Form */}
          {supportSubmitted ? (
            <div className="bg-green-50 border border-green-200 rounded-2xl p-8 text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
                <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-green-800 mb-2">지지 선언이 완료되었습니다!</h3>
              <p className="text-green-700 mb-6">이춘희 후보를 응원해 주셔서 진심으로 감사드립니다.</p>
              <button
                onClick={() => setSupportSubmitted(false)}
                className="px-6 py-2.5 bg-primary text-white font-semibold rounded-full hover:bg-primary-light transition-colors"
              >
                다시 작성하기
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSupportSubmit}
              noValidate
              className="bg-surface border border-border rounded-2xl p-6 sm:p-8 lg:p-10 shadow-sm"
            >
              {/* 이름 */}
              <div className="mb-6">
                <label htmlFor="support-name" className="block text-sm font-semibold text-text mb-2">
                  이름 <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  id="support-name"
                  value={supportForm.name}
                  onChange={(e) => setSupportForm({ ...supportForm, name: e.target.value })}
                  placeholder="이름을 입력해 주세요"
                  className={`w-full px-4 py-3 bg-white border rounded-xl text-text placeholder:text-text-light/60 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors ${
                    supportErrors.name ? "border-red-400 bg-red-50/50" : "border-border"
                  }`}
                />
                {supportErrors.name && (
                  <p className="mt-1.5 text-sm text-red-500 flex items-center gap-1">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    {supportErrors.name}
                  </p>
                )}
              </div>

              {/* 연락처 */}
              <div className="mb-6">
                <label htmlFor="support-phone" className="block text-sm font-semibold text-text mb-2">
                  연락처 <span className="text-red-500">*</span>
                </label>
                <input
                  type="tel"
                  id="support-phone"
                  value={supportForm.phone}
                  onChange={(e) => setSupportForm({ ...supportForm, phone: e.target.value })}
                  placeholder="010-0000-0000"
                  className={`w-full px-4 py-3 bg-white border rounded-xl text-text placeholder:text-text-light/60 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors ${
                    supportErrors.phone ? "border-red-400 bg-red-50/50" : "border-border"
                  }`}
                />
                {supportErrors.phone && (
                  <p className="mt-1.5 text-sm text-red-500 flex items-center gap-1">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    {supportErrors.phone}
                  </p>
                )}
              </div>

              {/* 거주 지역 */}
              <div className="mb-6">
                <label htmlFor="support-district" className="block text-sm font-semibold text-text mb-2">
                  거주 지역 <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <select
                    id="support-district"
                    value={supportForm.district}
                    onChange={(e) => setSupportForm({ ...supportForm, district: e.target.value })}
                    className={`w-full px-4 py-3 bg-white border rounded-xl text-text appearance-none focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors ${
                      !supportForm.district ? "text-text-light/60" : ""
                    } ${supportErrors.district ? "border-red-400 bg-red-50/50" : "border-border"}`}
                  >
                    <option value="">세종시 읍면동을 선택해 주세요</option>
                    <optgroup label="읍면">
                      {sejongDistricts.slice(0, 9).map((d) => (
                        <option key={d} value={d}>
                          {d}
                        </option>
                      ))}
                    </optgroup>
                    <optgroup label="동">
                      {sejongDistricts.slice(9).map((d) => (
                        <option key={d} value={d}>
                          {d}
                        </option>
                      ))}
                    </optgroup>
                  </select>
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
                    <svg className="w-5 h-5 text-text-light" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </div>
                {supportErrors.district && (
                  <p className="mt-1.5 text-sm text-red-500 flex items-center gap-1">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    {supportErrors.district}
                  </p>
                )}
              </div>

              {/* 응원 메시지 */}
              <div className="mb-6">
                <label htmlFor="support-message" className="block text-sm font-semibold text-text mb-2">
                  응원 메시지 <span className="text-text-light text-xs font-normal">(선택사항)</span>
                </label>
                <textarea
                  id="support-message"
                  value={supportForm.message}
                  onChange={(e) => setSupportForm({ ...supportForm, message: e.target.value })}
                  placeholder="이춘희 후보에게 응원의 한마디를 남겨 주세요"
                  rows={4}
                  maxLength={500}
                  className="w-full px-4 py-3 bg-white border border-border rounded-xl text-text placeholder:text-text-light/60 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors resize-none"
                />
                <p className="mt-1 text-xs text-text-light text-right">
                  {supportForm.message.length}/500
                </p>
              </div>

              {/* 개인정보 동의 */}
              <div className="mb-8">
                <div className="bg-white border border-border rounded-xl p-4">
                  <label className="flex items-start gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={supportForm.privacyAgreed}
                      onChange={(e) => setSupportForm({ ...supportForm, privacyAgreed: e.target.checked })}
                      className="mt-0.5 w-5 h-5 rounded border-border text-primary focus:ring-primary/30 accent-primary"
                    />
                    <div>
                      <p className="text-sm font-semibold text-text">
                        개인정보 수집 및 이용 동의 <span className="text-red-500">*</span>
                      </p>
                      <p className="text-xs text-text-light mt-1 leading-relaxed">
                        수집 항목: 이름, 연락처, 거주 지역 | 수집 목적: 지지 선언 확인 및 선거 운동 안내 |
                        보유 기간: 선거일 이후 30일까지 보관 후 파기 |
                        동의를 거부할 수 있으며, 거부 시 지지 선언이 제한됩니다.
                      </p>
                    </div>
                  </label>
                </div>
                {supportErrors.privacyAgreed && (
                  <p className="mt-1.5 text-sm text-red-500 flex items-center gap-1">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    {supportErrors.privacyAgreed}
                  </p>
                )}
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full py-4 bg-primary text-white font-bold text-lg rounded-xl hover:bg-primary-light transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0"
              >
                지지 선언하기
              </button>
            </form>
          )}
        </div>
      </section>

      {/* Divider */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <hr className="border-border" />
      </div>

      {/* Section 2: 자원봉사 신청 */}
      <section id="volunteer" className="py-16 sm:py-24 bg-white scroll-mt-32">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="text-center mb-10 sm:mb-14">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-accent/10 rounded-2xl mb-5">
              <svg className="w-8 h-8 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                />
              </svg>
            </div>
            <p className="text-accent font-semibold text-sm uppercase tracking-wider mb-2">Volunteer</p>
            <h2 className="text-2xl sm:text-3xl font-bold text-text mb-3">자원봉사 신청</h2>
            <p className="text-text-light max-w-xl mx-auto">
              이춘희 후보와 함께 뛰어주실 자원봉사자를 모집합니다.
              여러분의 작은 도움이 큰 변화를 만듭니다.
            </p>
          </div>

          {/* Volunteer Form */}
          {volunteerSubmitted ? (
            <div className="bg-green-50 border border-green-200 rounded-2xl p-8 text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
                <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-green-800 mb-2">자원봉사 신청이 완료되었습니다!</h3>
              <p className="text-green-700 mb-6">담당자가 빠른 시일 내에 연락드리겠습니다. 감사합니다.</p>
              <button
                onClick={() => setVolunteerSubmitted(false)}
                className="px-6 py-2.5 bg-accent text-white font-semibold rounded-full hover:bg-accent-light transition-colors"
              >
                다시 작성하기
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleVolunteerSubmit}
              noValidate
              className="bg-surface border border-border rounded-2xl p-6 sm:p-8 lg:p-10 shadow-sm"
            >
              {/* 이름 */}
              <div className="mb-6">
                <label htmlFor="volunteer-name" className="block text-sm font-semibold text-text mb-2">
                  이름 <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  id="volunteer-name"
                  value={volunteerForm.name}
                  onChange={(e) => setVolunteerForm({ ...volunteerForm, name: e.target.value })}
                  placeholder="이름을 입력해 주세요"
                  className={`w-full px-4 py-3 bg-white border rounded-xl text-text placeholder:text-text-light/60 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors ${
                    volunteerErrors.name ? "border-red-400 bg-red-50/50" : "border-border"
                  }`}
                />
                {volunteerErrors.name && (
                  <p className="mt-1.5 text-sm text-red-500 flex items-center gap-1">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    {volunteerErrors.name}
                  </p>
                )}
              </div>

              {/* 연락처 */}
              <div className="mb-6">
                <label htmlFor="volunteer-phone" className="block text-sm font-semibold text-text mb-2">
                  연락처 <span className="text-red-500">*</span>
                </label>
                <input
                  type="tel"
                  id="volunteer-phone"
                  value={volunteerForm.phone}
                  onChange={(e) => setVolunteerForm({ ...volunteerForm, phone: e.target.value })}
                  placeholder="010-0000-0000"
                  className={`w-full px-4 py-3 bg-white border rounded-xl text-text placeholder:text-text-light/60 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors ${
                    volunteerErrors.phone ? "border-red-400 bg-red-50/50" : "border-border"
                  }`}
                />
                {volunteerErrors.phone && (
                  <p className="mt-1.5 text-sm text-red-500 flex items-center gap-1">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    {volunteerErrors.phone}
                  </p>
                )}
              </div>

              {/* 가능 시간대 */}
              <div className="mb-6">
                <p className="block text-sm font-semibold text-text mb-3">
                  가능 시간대 <span className="text-red-500">*</span>
                  <span className="text-text-light text-xs font-normal ml-2">(복수 선택 가능)</span>
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {volunteerTimeSlots.map((slot) => (
                    <label
                      key={slot}
                      className={`flex items-center gap-3 px-4 py-3 rounded-xl border cursor-pointer transition-all ${
                        volunteerForm.timeSlots.includes(slot)
                          ? "border-primary bg-primary/5 text-primary"
                          : "border-border bg-white text-text hover:border-primary/30"
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={volunteerForm.timeSlots.includes(slot)}
                        onChange={() => toggleVolunteerTimeSlot(slot)}
                        className="w-4 h-4 rounded border-border text-primary focus:ring-primary/30 accent-primary"
                      />
                      <span className="text-sm">{slot}</span>
                    </label>
                  ))}
                </div>
                {volunteerErrors.timeSlots && (
                  <p className="mt-1.5 text-sm text-red-500 flex items-center gap-1">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    {volunteerErrors.timeSlots}
                  </p>
                )}
              </div>

              {/* 가능 업무 */}
              <div className="mb-6">
                <p className="block text-sm font-semibold text-text mb-3">
                  가능 업무 <span className="text-red-500">*</span>
                  <span className="text-text-light text-xs font-normal ml-2">(복수 선택 가능)</span>
                </p>
                <div className="flex flex-wrap gap-2.5">
                  {volunteerTasks.map((task) => (
                    <label
                      key={task}
                      className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full border cursor-pointer transition-all text-sm ${
                        volunteerForm.tasks.includes(task)
                          ? "border-accent bg-accent/10 text-accent font-semibold"
                          : "border-border bg-white text-text hover:border-accent/30"
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={volunteerForm.tasks.includes(task)}
                        onChange={() => toggleVolunteerTask(task)}
                        className="sr-only"
                      />
                      {volunteerForm.tasks.includes(task) && (
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      )}
                      {task}
                    </label>
                  ))}
                </div>
                {volunteerErrors.tasks && (
                  <p className="mt-1.5 text-sm text-red-500 flex items-center gap-1">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    {volunteerErrors.tasks}
                  </p>
                )}
              </div>

              {/* 개인정보 동의 */}
              <div className="mb-8">
                <div className="bg-white border border-border rounded-xl p-4">
                  <label className="flex items-start gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={volunteerForm.privacyAgreed}
                      onChange={(e) => setVolunteerForm({ ...volunteerForm, privacyAgreed: e.target.checked })}
                      className="mt-0.5 w-5 h-5 rounded border-border text-primary focus:ring-primary/30 accent-primary"
                    />
                    <div>
                      <p className="text-sm font-semibold text-text">
                        개인정보 수집 및 이용 동의 <span className="text-red-500">*</span>
                      </p>
                      <p className="text-xs text-text-light mt-1 leading-relaxed">
                        수집 항목: 이름, 연락처 | 수집 목적: 자원봉사 배치 및 연락 |
                        보유 기간: 선거일 이후 30일까지 보관 후 파기 |
                        동의를 거부할 수 있으며, 거부 시 자원봉사 신청이 제한됩니다.
                      </p>
                    </div>
                  </label>
                </div>
                {volunteerErrors.privacyAgreed && (
                  <p className="mt-1.5 text-sm text-red-500 flex items-center gap-1">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    {volunteerErrors.privacyAgreed}
                  </p>
                )}
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full py-4 bg-accent text-white font-bold text-lg rounded-xl hover:bg-accent-light transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0"
              >
                자원봉사 신청하기
              </button>
            </form>
          )}
        </div>
      </section>

      {/* Divider */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <hr className="border-border" />
      </div>

      {/* Section 3: 시민 의견 접수 */}
      <section id="opinion" className="py-16 sm:py-24 bg-white scroll-mt-32">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="text-center mb-10 sm:mb-14">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-sub-accent/10 rounded-2xl mb-5">
              <svg className="w-8 h-8 text-sub-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"
                />
              </svg>
            </div>
            <p className="text-sub-accent font-semibold text-sm uppercase tracking-wider mb-2">Citizen Opinion</p>
            <h2 className="text-2xl sm:text-3xl font-bold text-text mb-3">시민 의견 접수</h2>
            <p className="text-text-light max-w-xl mx-auto">
              세종시를 위한 정책 제안이나 건의사항을 자유롭게 작성해 주세요.
              시민 여러분의 목소리가 정책의 시작입니다.
            </p>
          </div>

          {/* Opinion Form */}
          {opinionSubmitted ? (
            <div className="bg-green-50 border border-green-200 rounded-2xl p-8 text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
                <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-green-800 mb-2">의견이 접수되었습니다!</h3>
              <p className="text-green-700 mb-6">소중한 의견 감사합니다. 정책 수립에 적극 반영하겠습니다.</p>
              <button
                onClick={() => setOpinionSubmitted(false)}
                className="px-6 py-2.5 bg-sub-accent text-white font-semibold rounded-full hover:opacity-90 transition-colors"
              >
                다시 작성하기
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleOpinionSubmit}
              noValidate
              className="bg-surface border border-border rounded-2xl p-6 sm:p-8 lg:p-10 shadow-sm"
            >
              {/* 의견 분류 */}
              <div className="mb-6">
                <label htmlFor="opinion-category" className="block text-sm font-semibold text-text mb-2">
                  분류
                </label>
                <div className="flex gap-3">
                  {["정책 제안", "건의사항", "기타"].map((cat) => (
                    <label
                      key={cat}
                      className={`flex-1 text-center px-4 py-2.5 rounded-xl border cursor-pointer transition-all text-sm font-medium ${
                        opinionForm.category === cat
                          ? "border-sub-accent bg-sub-accent/10 text-sub-accent"
                          : "border-border bg-white text-text-light hover:border-sub-accent/30"
                      }`}
                    >
                      <input
                        type="radio"
                        name="opinion-category"
                        value={cat}
                        checked={opinionForm.category === cat}
                        onChange={(e) => setOpinionForm({ ...opinionForm, category: e.target.value })}
                        className="sr-only"
                      />
                      {cat}
                    </label>
                  ))}
                </div>
              </div>

              {/* 이름 & 연락처 */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                <div>
                  <label htmlFor="opinion-name" className="block text-sm font-semibold text-text mb-2">
                    이름 <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="opinion-name"
                    value={opinionForm.name}
                    onChange={(e) => setOpinionForm({ ...opinionForm, name: e.target.value })}
                    placeholder="이름"
                    className={`w-full px-4 py-3 bg-white border rounded-xl text-text placeholder:text-text-light/60 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors ${
                      opinionErrors.name ? "border-red-400 bg-red-50/50" : "border-border"
                    }`}
                  />
                  {opinionErrors.name && (
                    <p className="mt-1.5 text-sm text-red-500 flex items-center gap-1">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      {opinionErrors.name}
                    </p>
                  )}
                </div>
                <div>
                  <label htmlFor="opinion-contact" className="block text-sm font-semibold text-text mb-2">
                    연락처 <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="opinion-contact"
                    value={opinionForm.contact}
                    onChange={(e) => setOpinionForm({ ...opinionForm, contact: e.target.value })}
                    placeholder="전화번호 또는 이메일"
                    className={`w-full px-4 py-3 bg-white border rounded-xl text-text placeholder:text-text-light/60 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors ${
                      opinionErrors.contact ? "border-red-400 bg-red-50/50" : "border-border"
                    }`}
                  />
                  {opinionErrors.contact && (
                    <p className="mt-1.5 text-sm text-red-500 flex items-center gap-1">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      {opinionErrors.contact}
                    </p>
                  )}
                </div>
              </div>

              {/* 제목 */}
              <div className="mb-6">
                <label htmlFor="opinion-title" className="block text-sm font-semibold text-text mb-2">
                  제목 <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  id="opinion-title"
                  value={opinionForm.title}
                  onChange={(e) => setOpinionForm({ ...opinionForm, title: e.target.value })}
                  placeholder="의견의 제목을 입력해 주세요"
                  className={`w-full px-4 py-3 bg-white border rounded-xl text-text placeholder:text-text-light/60 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors ${
                    opinionErrors.title ? "border-red-400 bg-red-50/50" : "border-border"
                  }`}
                />
                {opinionErrors.title && (
                  <p className="mt-1.5 text-sm text-red-500 flex items-center gap-1">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    {opinionErrors.title}
                  </p>
                )}
              </div>

              {/* 내용 */}
              <div className="mb-6">
                <label htmlFor="opinion-content" className="block text-sm font-semibold text-text mb-2">
                  내용 <span className="text-red-500">*</span>
                </label>
                <textarea
                  id="opinion-content"
                  value={opinionForm.content}
                  onChange={(e) => setOpinionForm({ ...opinionForm, content: e.target.value })}
                  placeholder="세종시를 위한 정책 제안이나 건의사항을 자유롭게 작성해 주세요"
                  rows={8}
                  maxLength={2000}
                  className={`w-full px-4 py-3 bg-white border rounded-xl text-text placeholder:text-text-light/60 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors resize-none ${
                    opinionErrors.content ? "border-red-400 bg-red-50/50" : "border-border"
                  }`}
                />
                <p className="mt-1 text-xs text-text-light text-right">
                  {opinionForm.content.length}/2000
                </p>
                {opinionErrors.content && (
                  <p className="mt-1.5 text-sm text-red-500 flex items-center gap-1">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    {opinionErrors.content}
                  </p>
                )}
              </div>

              {/* 개인정보 동의 */}
              <div className="mb-8">
                <div className="bg-white border border-border rounded-xl p-4">
                  <label className="flex items-start gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={opinionForm.privacyAgreed}
                      onChange={(e) => setOpinionForm({ ...opinionForm, privacyAgreed: e.target.checked })}
                      className="mt-0.5 w-5 h-5 rounded border-border text-primary focus:ring-primary/30 accent-primary"
                    />
                    <div>
                      <p className="text-sm font-semibold text-text">
                        개인정보 수집 및 이용 동의 <span className="text-red-500">*</span>
                      </p>
                      <p className="text-xs text-text-light mt-1 leading-relaxed">
                        수집 항목: 이름, 연락처 | 수집 목적: 의견 확인 및 회신 |
                        보유 기간: 의견 처리 완료 후 90일까지 보관 후 파기 |
                        동의를 거부할 수 있으며, 거부 시 의견 접수가 제한됩니다.
                      </p>
                    </div>
                  </label>
                </div>
                {opinionErrors.privacyAgreed && (
                  <p className="mt-1.5 text-sm text-red-500 flex items-center gap-1">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    {opinionErrors.privacyAgreed}
                  </p>
                )}
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full py-4 bg-sub-accent text-white font-bold text-lg rounded-xl hover:opacity-90 transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0"
              >
                의견 제출하기
              </button>
            </form>
          )}
        </div>
      </section>

      {/* Contact Info Banner */}
      <section className="py-12 sm:py-16 bg-surface border-t border-border">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h3 className="text-lg font-bold text-text mb-2">추가 문의사항이 있으신가요?</h3>
          <p className="text-text-light mb-6">
            선거사무소로 직접 연락해 주시면 친절하게 안내해 드리겠습니다.
          </p>
          <div className="inline-flex flex-col sm:flex-row items-center gap-4 sm:gap-8">
            <div className="flex items-center gap-2 text-primary">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              <span className="font-semibold">044-123-4567</span>
            </div>
            <div className="flex items-center gap-2 text-primary">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span className="font-semibold">평일 09:00 ~ 18:00</span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
