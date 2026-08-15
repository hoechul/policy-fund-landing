const faqs = [
  {
    q: "사전 진단만으로 정확한 한도와 승인 여부를 알 수 있나요?",
    a: "아니요. 사전 진단은 입력하신 정보와 공개된 정책자금 기준을 바탕으로 한 참고용 가능성 진단입니다. 실제 한도·금리·승인 여부는 전문 컨설턴트의 서류 검토와 취급 기관의 심사를 거쳐 확정됩니다.",
  },
  {
    q: "사업자번호를 입력하면 안전한가요?",
    a: "입력하신 정보는 사전 진단 및 상담 목적 외에는 사용되지 않으며, 관련 법령에 따라 관리됩니다. 자세한 내용은 개인정보처리방침을 참고해주세요.",
  },
  {
    q: "법인보험에 가입되어 있지 않아도 진단을 받을 수 있나요?",
    a: "네, 가능합니다. 다만 법인보험 가입 이력이 있는 경우 재무 안정성 관련 참고 자료로 함께 활용해 더 폭넓은 자금 전략을 검토해드릴 수 있습니다.",
  },
  {
    q: "진단과 상담 신청에 비용이 발생하나요?",
    a: "사전 진단과 컨설턴트 상담 신청은 무료로 제공됩니다. 이후 실제 상품 진행 여부는 전적으로 대표님의 선택입니다.",
  },
  {
    q: "진단 이후 상담은 언제 받을 수 있나요?",
    a: "상담 신청 접수 후 담당 컨설턴트가 통상 1~2 영업일 내로 연락드립니다. 입력하신 희망 통화 시간대를 우선 반영합니다.",
  },
  {
    q: "어떤 업종이나 규모의 법인도 신청할 수 있나요?",
    a: "대부분의 중소법인이 대상이 될 수 있으나, 업종·설립연차·매출 규모에 따라 적용 가능한 정책자금 유형이 달라질 수 있습니다. 정확한 대상 여부는 서류 검토 후 안내드립니다.",
  },
];

export function FAQ() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
      <div className="max-w-2xl">
        <p className="text-sm font-bold text-brand-600">FAQ</p>
        <h2 className="mt-2 text-2xl font-black leading-snug text-navy-900 sm:text-3xl">자주 묻는 질문</h2>
      </div>

      <div className="mt-8 divide-y divide-slate-100 rounded-2xl border border-slate-100 bg-white shadow-sm shadow-slate-900/[0.02]">
        {faqs.map((item) => (
          <details key={item.q} className="group px-5 py-1 sm:px-7">
            <summary className="flex cursor-pointer items-center justify-between gap-4 py-4 text-sm font-bold text-navy-900 sm:text-base">
              {item.q}
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-500 transition group-open:rotate-45 group-open:bg-brand-50 group-open:text-brand-600">
                +
              </span>
            </summary>
            <p className="pb-5 text-sm leading-relaxed text-slate-500">{item.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
