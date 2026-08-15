"use client";

import { createContext, useCallback, useContext, useMemo, useRef, useState } from "react";
import {
  type DiagnosisResult,
  formatBizNoInput,
  generateDiagnosis,
  isValidBizNo,
  isValidCeoName,
} from "@/lib/diagnosis";

type Status = "idle" | "loading" | "done";

const LOADING_STEPS = [
  "사업자 정보 형식 확인 중…",
  "정책자금 카테고리 매칭 중…",
  "적합도 · 한도 산정 중…",
];

interface DiagnosisContextValue {
  status: Status;
  loadingStepIndex: number;
  result: DiagnosisResult | null;
  fieldErrors: { bizNo?: string; ceoName?: string };
  submit: (bizNo: string, ceoName: string) => void;
  reset: () => void;
  isConsultOpen: boolean;
  openConsult: () => void;
  closeConsult: () => void;
  consultSubmitting: boolean;
  consultSubmitted: boolean;
  consultError: string;
  consultPhone: string;
  submitConsult: (phone: string, timeSlot: string) => Promise<void>;
  resetConsult: () => void;
}

const DiagnosisContext = createContext<DiagnosisContextValue | null>(null);

export function DiagnosisProvider({ children }: { children: React.ReactNode }) {
  const [status, setStatus] = useState<Status>("idle");
  const [loadingStepIndex, setLoadingStepIndex] = useState(0);
  const [result, setResult] = useState<DiagnosisResult | null>(null);
  const [fieldErrors, setFieldErrors] = useState<{ bizNo?: string; ceoName?: string }>({});
  const [isConsultOpen, setConsultOpen] = useState(false);
  const [consultSubmitting, setConsultSubmitting] = useState(false);
  const [consultSubmitted, setConsultSubmitted] = useState(false);
  const [consultError, setConsultError] = useState("");
  const [consultPhone, setConsultPhone] = useState("");
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  const clearTimers = () => {
    timers.current.forEach((t) => clearTimeout(t));
    timers.current = [];
  };

  const submit = useCallback((bizNoRaw: string, ceoNameRaw: string) => {
    const bizNo = formatBizNoInput(bizNoRaw);
    const ceoName = ceoNameRaw.trim();
    const errors: { bizNo?: string; ceoName?: string } = {};

    if (!isValidBizNo(bizNo)) {
      errors.bizNo = "사업자번호 10자리를 정확히 입력해주세요. (예: 123-45-67890)";
    }
    if (!isValidCeoName(ceoName)) {
      errors.ceoName = "대표자 성함을 2자 이상 입력해주세요.";
    }

    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) {
      return;
    }

    clearTimers();
    setStatus("loading");
    setLoadingStepIndex(0);
    setResult(null);

    LOADING_STEPS.forEach((_, idx) => {
      if (idx === 0) return;
      const t = setTimeout(() => setLoadingStepIndex(idx), idx * 480);
      timers.current.push(t);
    });

    const finalTimer = setTimeout(() => {
      const diagnosis = generateDiagnosis(bizNo, ceoName);
      setResult(diagnosis);
      setStatus("done");
      requestAnimationFrame(() => {
        document.getElementById("diagnosis-result")?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }, LOADING_STEPS.length * 480 + 200);
    timers.current.push(finalTimer);
  }, []);

  const reset = useCallback(() => {
    clearTimers();
    setStatus("idle");
    setResult(null);
    setFieldErrors({});
  }, []);

  const openConsult = useCallback(() => setConsultOpen(true), []);
  const closeConsult = useCallback(() => setConsultOpen(false), []);
  const submitConsult = useCallback(
    async (phone: string, timeSlot: string) => {
      if (!result) return;
      setConsultSubmitting(true);
      setConsultError("");
      try {
        const res = await fetch("/api/consult", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            phone,
            timeSlot,
            bizNo: result.bizNoFormatted,
            ceoName: result.ceoName,
            fitScore: result.fitScore,
            fitLabel: result.fitLabel,
            limitLabel: result.limitLabel,
            difficultyLabel: result.difficultyLabel,
          }),
        });
        if (!res.ok) {
          const data = await res.json().catch(() => null);
          throw new Error(data?.error || "상담 신청 접수에 실패했습니다. 잠시 후 다시 시도해주세요.");
        }
        setConsultPhone(phone);
        setConsultSubmitted(true);
      } catch (err) {
        setConsultError(err instanceof Error ? err.message : "상담 신청 접수에 실패했습니다. 잠시 후 다시 시도해주세요.");
      } finally {
        setConsultSubmitting(false);
      }
    },
    [result],
  );
  const resetConsult = useCallback(() => {
    setConsultSubmitted(false);
    setConsultOpen(false);
    setConsultPhone("");
    setConsultError("");
  }, []);

  const value = useMemo(
    () => ({
      status,
      loadingStepIndex,
      result,
      fieldErrors,
      submit,
      reset,
      isConsultOpen,
      openConsult,
      closeConsult,
      consultSubmitting,
      consultSubmitted,
      consultError,
      consultPhone,
      submitConsult,
      resetConsult,
    }),
    [
      status,
      loadingStepIndex,
      result,
      fieldErrors,
      submit,
      reset,
      isConsultOpen,
      openConsult,
      closeConsult,
      consultSubmitting,
      consultSubmitted,
      consultError,
      consultPhone,
      submitConsult,
      resetConsult,
    ],
  );

  return <DiagnosisContext.Provider value={value}>{children}</DiagnosisContext.Provider>;
}

export function useDiagnosis() {
  const ctx = useContext(DiagnosisContext);
  if (!ctx) {
    throw new Error("useDiagnosis must be used within DiagnosisProvider");
  }
  return ctx;
}

export { LOADING_STEPS };
