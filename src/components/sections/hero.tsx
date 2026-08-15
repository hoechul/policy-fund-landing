import { DiagnosisForm } from "@/components/diagnosis/diagnosis-form";
import { IconShieldCheck, IconSpark, IconTrendUp } from "@/components/icons";

const trustPoints = [
  { icon: IconShieldCheck, text: "법인보험 제휴 컨설턴트 검토" },
  { icon: IconTrendUp, text: "정책자금 최신 공고 기준 매칭" },
  { icon: IconSpark, text: "전국 법인 대상 온라인 진단" },
];

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-hero-glow pb-16 pt-14 sm:pb-24 sm:pt-20">
      <div className="pointer-events-none absolute inset-0 bg-dot-grid opacity-40" />
      <div className="relative mx-auto grid max-w-6xl grid-cols-1 gap-10 px-5 sm:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-14">
        <div className="text-white">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-brand-400 ring-1 ring-white/15">
            법인보험 가입기업 전용 · 무료 사전진단
          </span>

          <h1 className="mt-5 text-3xl font-black leading-[1.25] tracking-tight sm:text-4xl lg:text-[2.75rem]">
            우리 회사에 맞는
            <br />
            <span className="text-brand-400">정책자금 가능성</span>, 지금 진단받아보세요
          </h1>

          <p className="mt-5 max-w-lg text-base leading-relaxed text-slate-300 sm:text-lg">
            사업자번호만 입력하면 빠르게 확인할 수 있습니다. 법인보험 데이터를 함께 활용해 전문가 검토 후
            맞춤 정책자금 전략을 안내해드립니다.
          </p>

          <dl className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3 lg:max-w-lg">
            {trustPoints.map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-2 rounded-xl bg-white/5 px-3.5 py-3 ring-1 ring-white/10">
                <Icon className="h-4.5 w-4.5 shrink-0 text-brand-400" />
                <span className="text-xs font-medium leading-snug text-slate-200">{text}</span>
              </div>
            ))}
          </dl>
        </div>

        <div className="lg:justify-self-end lg:w-full lg:max-w-md">
          <DiagnosisForm />
        </div>
      </div>
    </section>
  );
}
