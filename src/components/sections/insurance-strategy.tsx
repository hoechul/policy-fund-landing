const rows = [
  {
    label: "재무 안정성 어필",
    solo: "매출·재무제표 위주로만 소명",
    linked: "법인보험 가입 이력을 리스크 관리 근거로 함께 제시",
  },
  {
    label: "준비 서류 부담",
    solo: "필요 서류를 개별적으로 확인·준비",
    linked: "컨설턴트가 보유 서류 기준으로 체크리스트 정리",
  },
  {
    label: "컨설팅 지원",
    solo: "셀프 신청 · 별도 안내 없음",
    linked: "전문 컨설턴트의 1:1 서류 검토 및 방향 제안",
  },
  {
    label: "사후 관리",
    solo: "신청 이후 별도 관리 없음",
    linked: "자금 집행 이후 보장·자금 전략 재점검 지원",
  },
];

export function InsuranceStrategy() {
  return (
    <section className="bg-brand-50/40 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-bold text-brand-600">CORPORATE INSURANCE STRATEGY</p>
          <h2 className="mt-2 text-2xl font-black leading-snug text-navy-900 sm:text-3xl">
            법인보험, 보장을 넘어 자금 전략의 자산이 됩니다
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-500">
            경영인정기보험 등 법인보험은 리스크 대비 수단이자, 법인의 재무 안정성과 계획성을 보여주는
            지표이기도 합니다. 이를 정책자금 진단과 함께 검토하면 더 폭넓은 자금 전략을 세울 수 있습니다.
          </p>
        </div>

        <div className="mt-10 overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm shadow-slate-900/[0.02]">
          <table className="w-full min-w-[560px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50/70">
                <th className="px-5 py-4 font-semibold text-slate-500">구분</th>
                <th className="px-5 py-4 font-semibold text-slate-500">정책자금 단독 신청</th>
                <th className="px-5 py-4 font-bold text-brand-600">법인보험 연계 진단</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row, idx) => (
                <tr key={row.label} className={idx !== rows.length - 1 ? "border-b border-slate-100" : ""}>
                  <td className="px-5 py-4 font-semibold text-navy-800">{row.label}</td>
                  <td className="px-5 py-4 text-slate-500">{row.solo}</td>
                  <td className="px-5 py-4 font-medium text-navy-900">{row.linked}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
