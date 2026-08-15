import { IconCalendarClock, IconScale, IconShieldCheck } from "@/components/icons";

const reasons = [
  {
    icon: IconCalendarClock,
    title: "정책자금 예산은 한정적입니다",
    body: "연간 배정된 예산이 소진되면 조기 마감되며, 시기를 놓치면 다음 회차 공고까지 기다려야 할 수 있습니다.",
  },
  {
    icon: IconScale,
    title: "조건은 매년 달라집니다",
    body: "대상 업종, 한도, 금리 조건이 매년 개편됩니다. 같은 회사라도 신청 시점에 따라 결과가 달라질 수 있습니다.",
  },
  {
    icon: IconShieldCheck,
    title: "법인보험 가입 이력도 평가 요소가 됩니다",
    body: "법인보험은 재무 안정성과 리스크 관리 역량을 보여주는 참고 지표로, 자금 전략 수립에 함께 활용될 수 있습니다.",
  },
];

export function WhyNow() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
      <div className="max-w-2xl">
        <p className="text-sm font-bold text-brand-600">WHY NOW</p>
        <h2 className="mt-2 text-2xl font-black leading-snug text-navy-900 sm:text-3xl">
          정책자금은 매년 예산과 조건이 바뀝니다
        </h2>
        <p className="mt-3 text-base leading-relaxed text-slate-500">
          같은 업종, 같은 매출 규모라도 신청 시점과 준비 상태에 따라 받을 수 있는 자금과 한도가 달라집니다.
          정보를 놓치면 활용할 수 있었던 기회를 놓치게 됩니다.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-3">
        {reasons.map(({ icon: Icon, title, body }) => (
          <div key={title} className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm shadow-slate-900/[0.02]">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
              <Icon className="h-5.5 w-5.5" />
            </span>
            <h3 className="mt-4 text-base font-bold text-navy-900">{title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-500">{body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
