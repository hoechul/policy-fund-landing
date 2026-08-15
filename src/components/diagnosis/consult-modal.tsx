"use client";

import { useState } from "react";
import { useDiagnosis } from "@/components/diagnosis/diagnosis-context";
import { IconClose, IconPhone, IconShieldCheck } from "@/components/icons";
import { siteConfig } from "@/lib/site-config";

const PHONE_PATTERN = /^01[0-9]-?\d{3,4}-?\d{4}$/;
const TIME_SLOTS = ["오전 (09~12시)", "오후 (12~18시)", "시간 무관"];

export function ConsultModal() {
  const {
    isConsultOpen,
    closeConsult,
    consultSubmitting,
    consultSubmitted,
    consultError,
    consultPhone,
    submitConsult,
    resetConsult,
    result,
  } = useDiagnosis();
  const [phone, setPhone] = useState("");
  const [timeSlot, setTimeSlot] = useState(TIME_SLOTS[0]);
  const [error, setError] = useState("");

  if (!isConsultOpen) return null;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!PHONE_PATTERN.test(phone.trim())) {
      setError("연락 가능한 휴대폰 번호를 정확히 입력해주세요.");
      return;
    }
    setError("");
    await submitConsult(phone.trim(), timeSlot);
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-navy-950/60 px-0 backdrop-blur-sm sm:items-center sm:px-4">
      <div className="w-full max-w-md rounded-t-2xl bg-white p-6 shadow-2xl sm:rounded-2xl sm:p-7">
        {consultSubmitted ? (
          <div className="flex flex-col items-center py-4 text-center">
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 text-emerald-500">
              <IconShieldCheck className="h-7 w-7" />
            </span>
            <h3 className="mt-4 text-lg font-bold text-navy-900">상담 신청이 접수되었습니다</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-500">
              <span className="font-semibold text-navy-800">{consultPhone}</span>로 담당 컨설턴트가 1~2 영업일 내 연락드립니다.
              <br />
              급하신 경우 {siteConfig.phone}로 문의해주세요.
            </p>
            <button
              onClick={resetConsult}
              className="mt-6 w-full rounded-xl bg-navy-900 py-3 text-sm font-bold text-white transition hover:bg-navy-800"
            >
              확인
            </button>
          </div>
        ) : (
          <>
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-lg font-bold text-navy-900">전문 컨설턴트 상담 신청</h3>
                <p className="mt-1 text-sm text-slate-500">
                  {result ? `${result.ceoName} 대표님의 진단 결과` : "진단 결과"}를 바탕으로 담당 컨설턴트가 연락드립니다.
                </p>
              </div>
              <button
                onClick={closeConsult}
                aria-label="닫기"
                className="rounded-full p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-600"
              >
                <IconClose className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="mt-5 space-y-4" noValidate>
              <div>
                <label htmlFor="consult-phone" className="mb-1.5 block text-sm font-medium text-navy-800">
                  연락처
                </label>
                <div className="flex items-center gap-2 rounded-xl border border-slate-200 px-3.5 focus-within:border-brand-500 focus-within:ring-2 focus-within:ring-brand-500/30">
                  <IconPhone className="h-4 w-4 shrink-0 text-slate-400" />
                  <input
                    id="consult-phone"
                    type="tel"
                    placeholder="010-1234-5678"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-transparent py-3 text-base text-navy-900 outline-none"
                  />
                </div>
                {error && <p className="mt-1.5 text-xs font-medium text-red-500">{error}</p>}
              </div>

              <div>
                <p className="mb-1.5 text-sm font-medium text-navy-800">희망 통화 시간</p>
                <div className="grid grid-cols-3 gap-2">
                  {TIME_SLOTS.map((slot) => (
                    <button
                      type="button"
                      key={slot}
                      onClick={() => setTimeSlot(slot)}
                      className={`rounded-lg px-2 py-2.5 text-xs font-semibold transition ${
                        timeSlot === slot ? "bg-brand-600 text-white" : "bg-slate-100 text-slate-500 hover:bg-slate-200"
                      }`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>

              {consultError && <p className="text-center text-xs font-medium text-red-500">{consultError}</p>}

              <button
                type="submit"
                disabled={consultSubmitting}
                className="w-full rounded-xl bg-brand-600 py-3.5 text-sm font-bold text-white shadow-lg shadow-brand-600/25 transition hover:bg-brand-500 disabled:cursor-not-allowed disabled:opacity-70"
              >
                {consultSubmitting ? "접수 중…" : "상담 신청하기"}
              </button>
              <p className="text-center text-[11px] text-slate-400">상담 신청은 무료이며, 특정 상품 가입을 강요하지 않습니다.</p>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
