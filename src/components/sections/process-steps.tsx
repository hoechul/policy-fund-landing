const steps = [
  {
    step: "01",
    title: "기본 정보 입력",
    body: "사업자등록번호와 대표자 성함을 입력합니다. 별도 서류 제출 없이 바로 시작할 수 있습니다.",
  },
  {
    step: "02",
    title: "자동 사전 진단",
    body: "입력 정보를 기준으로 정책자금 카테고리별 적합도와 예상 한도를 자동으로 정리합니다.",
  },
  {
    step: "03",
    title: "전문 컨설턴트 서류 검토",
    body: "재무제표, 법인보험 가입 내역 등 증빙 자료를 바탕으로 컨설턴트가 상세 검토를 진행합니다.",
  },
  {
    step: "04",
    title: "맞춤 자금전략 안내",
    body: "검토 결과를 바탕으로 신청 가능한 상품과 절차를 안내하고, 신청 과정을 함께 지원합니다.",
  },
];

export function ProcessSteps() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
      <div className="max-w-2xl">
        <p className="text-sm font-bold text-brand-600">PROCESS</p>
        <h2 className="mt-2 text-2xl font-black leading-snug text-navy-900 sm:text-3xl">진단부터 신청까지, 4단계로 진행됩니다</h2>
        <p className="mt-3 text-base leading-relaxed text-slate-500">
          복잡한 절차 없이, 입력부터 전문가 상담까지 순서대로 안내해드립니다.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((s, idx) => (
          <div key={s.step} className="relative rounded-2xl border border-slate-100 bg-white p-6 shadow-sm shadow-slate-900/[0.02]">
            <span className="text-2xl font-black text-brand-100">{s.step}</span>
            <h3 className="mt-3 text-base font-bold text-navy-900">{s.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-500">{s.body}</p>
            {idx < steps.length - 1 && (
              <span className="absolute -right-3 top-1/2 hidden h-px w-6 -translate-y-1/2 bg-slate-200 lg:block" />
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
