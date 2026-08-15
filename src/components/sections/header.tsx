import { siteConfig } from "@/lib/site-config";
import { IconBuilding, IconPhone } from "@/components/icons";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-navy-900/5 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3 sm:px-8">
        <div className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-navy-900 text-white">
            <IconBuilding className="h-4.5 w-4.5" />
          </span>
          <div className="leading-tight">
            <p className="text-sm font-extrabold text-navy-900">{siteConfig.name}</p>
            <p className="hidden text-[11px] text-slate-400 sm:block">{siteConfig.tagline}</p>
          </div>
        </div>

        <div className="flex items-center gap-2.5 sm:gap-3">
          <a
            href={siteConfig.phoneHref}
            className="hidden items-center gap-1.5 text-sm font-semibold text-navy-700 sm:flex"
          >
            <IconPhone className="h-4 w-4 text-brand-600" />
            {siteConfig.phone}
          </a>
          <a
            href="#hero-form"
            className="rounded-lg bg-brand-600 px-4 py-2 text-sm font-bold text-white shadow-sm transition hover:bg-brand-500"
          >
            무료 진단
          </a>
        </div>
      </div>
    </header>
  );
}
