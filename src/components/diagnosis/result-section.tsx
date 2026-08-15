"use client";

import { useDiagnosis, LOADING_STEPS } from "@/components/diagnosis/diagnosis-context";
import type { CategoryResult, Suitability } from "@/lib/diagnosis";
import { IconArrowRight, IconCalendarClock, IconDocumentCheck, IconScale, IconShieldCheck, IconSpark } from "@/components/icons";

const SUITABILITY_STYLE: Record<Suitability, string> = {
  상: "bg-emerald-50 text-emerald-600 ring-emerald-200",
  중: "bg-amber-50 text-amber-600 ring-amber-200",
  하: "bg-slate-100 text-slate-500 ring-slate-200",
};

const SAMPLE_CATEGORIES: CategoryResult[] = [
  { name: "중소벤처기업 정책자금 (운전·시설자금)", description: "저리 정책자금으로 운전자금·시설자금 용도로 활용됩니다.", suitability: "상" },
  { name: "신용보증기금 연계 보증대출", description: "보증서 기반 대출로 담보력이 낮은 법인에 적합합니다.", suitability: "상" },
  { name: "기술보증기금 기술평가 보증", description: "보유 기술력·사업모델을 평가해 보증한도를 산정합니다.", suitability: "중" },
];

function StatBadge({
  icon: Icon,
  label,
  value,
  accent,
}: {
  icon: typeof IconScale;
  label: string;
  value: string;
  accent?: boolean;
}) {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-slate-100 bg-white px-4 py-3.5 shadow-sm shadow-slate-900/[0.02]">
      <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${accent ? "bg-brand-600 text-white" : "bg-brand-50 text-brand-600"}`}>
        <Icon className="h-5 w-5" />
      </span>
      <div>
        <p className="text-xs font-medium text-slate-400">{label}</p>
        <p className="text-sm font-bold text-navy-900">{value}</p>
      </div>
    </div>
  );
}

function CategoryCard({ category }: { category: CategoryResult }) {
  return (
    <div className="rounded-xl border border-slate-100 bg-white p-5 shadow-sm shadow-slate-900/[0.02]">
      <div className="flex items-start justify-between gap-3">
        <h4 className="text-sm font-bold leading-snug text-navy-900">{category.name}</h4>
        <span className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] font-bold ring-1 ${SUITABILITY_STYLE[category.suitability]}`}>
          적합도 {category.suitability}
        </span>
      </div>
      <p className="mt-2 text-xs leading-relaxed text-slate-500">{category.description}</p>
    </div>
  );
}

export function ResultSection() {
  const { status, result, loadingStepIndex, openConsult } = useDiagnosis();

  const isDone = status === "done" && result;
  const isLoading = status === "loading";

  return (
    <section id="diagnosis-result" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-16 sm:px-8 sm:py-20">
      <div className="max-w-2xl">
        <p className="text-sm font-bold text-brand-600">DIAGNOSIS PREVIEW</p>
        <h2 className="mt-2 text-2xl font-black leading-snug text-navy-900 sm:text-3xl">맞춤 진단 결과 미리보기</h2>
        <p className="mt-3 text-base leading-relaxed text-slate-500">
          {isDone
            ? `${result!.ceoName} 대표님의 입력 정보를 기반으로 한 사전 진단 결과입니다.`
            : "사업자번호와 대표자명을 입력하면 아래와 같은 형태로 결과를 확인하실 수 있습니다."}
        </p>
      </div>

      <div className="relative mt-8">
        {!isDone && (
          <span className="absolute -top-3 right-0 z-10 rounded-full bg-navy-900 px-3 py-1 text-[11px] font-bold text-white sm:right-4">
            {isLoading ? "분석 중" : "예시 화면"}
          </span>
        )}

        <div
          className={`rounded-2xl border p-6 transition sm:p-8 ${
            isDone ? "border-brand-200 bg-white shadow-lg shadow-brand-600/[0.06]" : "border-dashed border-slate-200 bg-slate-50/60"
          }`}
        >
          {isLoading && (
            <div className="flex min-h-[220px] flex-col items-center justify-center gap-4 py-10 text-center">
              <span className="h-9 w-9 animate-spin rounded-full border-[3px] border-brand-100 border-t-brand-600" />
              <div className="space-y-1.5">
                {LOADING_STEPS.map((step, idx) => (
                  <p
                    key={step}
                    className={`text-sm font-medium transition ${
                      idx === loadingStepIndex ? "text-navy-900" : idx < loadingStepIndex ? "text-slate-400 line-through" : "text-slate-300"
                    }`}
                  >
                    {step}
                  </p>
                ))}
              </div>
            </div>
          )}

          {!isLoading && (
            <div className={!isDone ? "pointer-events-none select-none opacity-60" : ""}>
              {/* 1) 회사 기본 진단 요약 */}
              <div className="flex flex-col gap-4 border-b border-slate-100 pb-6 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-xs font-semibold text-slate-400">회사 기본 진단 요약</p>
                  <p className="mt-1 text-lg font-bold text-navy-900">
                    {isDone ? `${result!.ceoName} 대표님` : "OOO 대표님"}
                    <span className="ml-2 text-sm font-medium text-slate-400">
                      ({isDone ? result!.bizNoFormatted : "123-45-67890"})
                    </span>
                  </p>
                </div>
                <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-600 ring-1 ring-emerald-200">
                  <IconShieldCheck className="h-3.5 w-3.5" /> 사전진단 완료
                </span>
              </div>

              <ul className="mt-5 space-y-2.5">
                {(isDone ? result!.insights : [
                  "법인 형태 및 사업 운영 기간을 기준으로 정책자금 매칭 대상 범주에 포함될 가능성이 있습니다.",
                  "법인보험 가입 이력은 재무 안정성을 보여주는 참고 지표로 활용될 수 있습니다.",
                  "정확한 한도·금리·상환조건은 전문 컨설턴트의 서류 검토 이후 확정됩니다.",
                ]).map((insight) => (
                  <li key={insight} className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-600">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500" />
                    {insight}
                  </li>
                ))}
              </ul>

              {/* 3) 요약 배지 */}
              <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-3">
                <StatBadge icon={IconScale} label="예상 한도" value={isDone ? result!.limitLabel : "최대 3억원 내외 추정"} accent />
                <StatBadge icon={IconSpark} label="종합 적합도" value={isDone ? `${result!.fitLabel} (${result!.fitScore}점)` : "적합도 양호 (78점)"} />
                <StatBadge icon={IconCalendarClock} label="진행 난이도" value={isDone ? result!.difficultyLabel : "보통 · 재무제표 등 일부 서류 필요"} />
              </div>

              {/* 2) 추천 정책자금 카테고리 */}
              <div className="mt-8">
                <p className="mb-3 text-xs font-semibold text-slate-400">추천 가능한 정책자금 유형</p>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {(isDone ? result!.categories : SAMPLE_CATEGORIES).map((category) => (
                    <CategoryCard key={category.name} category={category} />
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* 4) 상담 CTA */}
          {!isLoading && (
            <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-xl bg-navy-900 p-5 sm:flex-row sm:items-center sm:p-6">
              <div>
                <p className="text-sm font-bold text-white">
                  {isDone ? "전문 컨설턴트 검토 후 맞춤 안내를 받아보세요" : "먼저 위에서 정보를 입력하고 진단을 받아보세요"}
                </p>
                <p className="mt-1 text-xs text-slate-300">서류 확인부터 신청까지, 담당 컨설턴트가 함께합니다.</p>
              </div>
              {isDone ? (
                <button
                  onClick={openConsult}
                  className="group flex w-full shrink-0 items-center justify-center gap-1.5 rounded-lg bg-brand-500 px-5 py-3 text-sm font-bold text-white transition hover:bg-brand-400 sm:w-auto"
                >
                  전문 컨설턴트 상담 신청
                  <IconArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
                </button>
              ) : (
                <a
                  href="#hero-form"
                  className="flex w-full shrink-0 items-center justify-center gap-1.5 rounded-lg bg-white/10 px-5 py-3 text-sm font-bold text-white ring-1 ring-white/20 transition hover:bg-white/15 sm:w-auto"
                >
                  <IconDocumentCheck className="h-4 w-4" /> 지금 바로 조회하기
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
