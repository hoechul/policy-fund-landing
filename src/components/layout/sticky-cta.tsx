import { siteConfig } from "@/lib/site-config";
import { IconPhone } from "@/components/icons";

export function StickyCTA() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-slate-200 bg-white/95 px-4 py-3 shadow-[0_-8px_24px_-12px_rgba(10,20,40,0.15)] backdrop-blur lg:hidden">
      <div className="mx-auto flex max-w-6xl items-center gap-3">
        <a
          href={siteConfig.phoneHref}
          aria-label="전화 상담"
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-navy-900 text-white"
        >
          <IconPhone className="h-5 w-5" />
        </a>
        <a
          href="#hero-form"
          className="flex flex-1 items-center justify-center rounded-xl bg-brand-600 py-3.5 text-sm font-bold text-white shadow-lg shadow-brand-600/25"
        >
          무료 정책자금 진단 시작하기
        </a>
      </div>
    </div>
  );
}
