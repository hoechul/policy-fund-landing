"use client";

import { useState } from "react";
import { useDiagnosis } from "@/components/diagnosis/diagnosis-context";
import { formatBizNoInput } from "@/lib/diagnosis";
import { IconArrowRight, IconShieldCheck } from "@/components/icons";

export function DiagnosisForm() {
  const { status, fieldErrors, submit } = useDiagnosis();
  const [bizNo, setBizNo] = useState("");
  const [ceoName, setCeoName] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [agreeError, setAgreeError] = useState(false);

  const isLoading = status === "loading";

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!agreed) {
      setAgreeError(true);
      return;
    }
    setAgreeError(false);
    submit(bizNo, ceoName);
  }

  return (
    <div
      id="hero-form"
      className="w-full rounded-2xl bg-white p-6 shadow-[0_20px_60px_-15px_rgba(10,20,40,0.35)] ring-1 ring-navy-900/5 sm:p-8"
    >
      <div className="mb-5 flex items-center gap-2">
        <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-brand-50 text-brand-600">
          <IconShieldCheck className="h-4.5 w-4.5" />
        </span>
        <p className="text-sm font-semibold text-navy-800">무료 사전진단 · 소요시간 약 3분</p>
      </div>

      <h3 className="text-xl font-bold text-navy-900 sm:text-2xl">우리 회사에 맞는 정책자금 가능성 진단</h3>
      <p className="mt-1.5 text-sm leading-relaxed text-slate-500">
        사업자번호만 입력하면 빠르게 확인할 수 있습니다. 전문 컨설턴트 검토 전 참고용 사전 결과입니다.
      </p>

      <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
        <div>
          <label htmlFor="bizNo" className="mb-1.5 block text-sm font-medium text-navy-800">
            사업자등록번호
          </label>
          <input
            id="bizNo"
            name="bizNo"
            type="text"
            inputMode="numeric"
            placeholder="123-45-67890"
            value={bizNo}
            onChange={(e) => setBizNo(formatBizNoInput(e.target.value))}
            className={`w-full rounded-xl border bg-white px-4 py-3 text-base text-navy-900 outline-none transition focus:ring-2 focus:ring-brand-500/30 ${
              fieldErrors.bizNo ? "border-red-400 focus:border-red-400" : "border-slate-200 focus:border-brand-500"
            }`}
            maxLength={12}
          />
          {fieldErrors.bizNo && <p className="mt-1.5 text-xs font-medium text-red-500">{fieldErrors.bizNo}</p>}
        </div>

        <div>
          <label htmlFor="ceoName" className="mb-1.5 block text-sm font-medium text-navy-800">
            대표자 성함
          </label>
          <input
            id="ceoName"
            name="ceoName"
            type="text"
            placeholder="홍길동"
            value={ceoName}
            onChange={(e) => setCeoName(e.target.value)}
            className={`w-full rounded-xl border bg-white px-4 py-3 text-base text-navy-900 outline-none transition focus:ring-2 focus:ring-brand-500/30 ${
              fieldErrors.ceoName ? "border-red-400 focus:border-red-400" : "border-slate-200 focus:border-brand-500"
            }`}
            maxLength={20}
          />
          {fieldErrors.ceoName && <p className="mt-1.5 text-xs font-medium text-red-500">{fieldErrors.ceoName}</p>}
        </div>

        <label className="flex cursor-pointer items-start gap-2.5 text-xs leading-relaxed text-slate-500">
          <input
            type="checkbox"
            checked={agreed}
            onChange={(e) => {
              setAgreed(e.target.checked);
              if (e.target.checked) setAgreeError(false);
            }}
            className="mt-0.5 h-4 w-4 shrink-0 rounded border-slate-300 text-brand-600 focus:ring-brand-500/40"
          />
          <span>
            <span className={agreeError ? "font-semibold text-red-500" : ""}>[필수] </span>
            사전진단을 위한 개인(정보) 수집·이용에 동의합니다. 진단 목적 외 용도로 사용되지 않습니다.
          </span>
        </label>

        <button
          type="submit"
          disabled={isLoading}
          className="group flex w-full items-center justify-center gap-2 rounded-xl bg-brand-600 px-6 py-3.5 text-base font-bold text-white shadow-lg shadow-brand-600/25 transition hover:bg-brand-500 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {isLoading ? "진단 결과 분석 중…" : "맞춤 정책자금 조회"}
          {!isLoading && <IconArrowRight className="h-4.5 w-4.5 transition group-hover:translate-x-0.5" />}
        </button>

        <p className="text-center text-[11px] text-slate-400">
          본 진단은 참고용 사전 안내이며, 정책자금 승인·한도를 보장하지 않습니다.
        </p>
      </form>
    </div>
  );
}
