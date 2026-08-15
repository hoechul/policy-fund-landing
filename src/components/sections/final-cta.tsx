import { siteConfig } from "@/lib/site-config";
import { IconArrowRight, IconPhone } from "@/components/icons";

export function FinalCTA() {
  return (
    <section className="relative overflow-hidden bg-hero-glow py-16 sm:py-20">
      <div className="pointer-events-none absolute inset-0 bg-dot-grid opacity-30" />
      <div className="relative mx-auto flex max-w-4xl flex-col items-center gap-6 px-5 text-center sm:px-8">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-brand-400 ring-1 ring-white/15">
          사업자번호만 입력하면 빠르게 확인
        </span>
        <h2 className="text-2xl font-black leading-snug text-white sm:text-3xl">
          지금, 우리 회사의 정책자금 가능성을 진단받아보세요
        </h2>
        <p className="max-w-lg text-sm leading-relaxed text-slate-300 sm:text-base">
          입력은 3분이면 충분합니다. 이후 전문 컨설턴트가 서류를 검토하고 맞춤 자금전략을 안내해드립니다.
        </p>

        <div className="mt-2 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <a
            href="#hero-form"
            className="group flex items-center justify-center gap-2 rounded-xl bg-brand-600 px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-brand-600/30 transition hover:bg-brand-500"
          >
            무료 정책자금 진단 시작하기
            <IconArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
          </a>
          <a
            href={siteConfig.phoneHref}
            className="flex items-center justify-center gap-2 rounded-xl bg-white/10 px-7 py-3.5 text-sm font-bold text-white ring-1 ring-white/20 transition hover:bg-white/15"
          >
            <IconPhone className="h-4 w-4" />
            {siteConfig.phone} 전화 상담
          </a>
        </div>
      </div>
    </section>
  );
}
