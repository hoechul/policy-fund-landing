export type Suitability = "상" | "중" | "하";

export interface CategoryResult {
  name: string;
  description: string;
  suitability: Suitability;
}

export interface DiagnosisResult {
  bizNoFormatted: string;
  ceoName: string;
  fitScore: number; // 0-100
  fitLabel: string;
  limitLabel: string;
  difficultyLabel: string;
  insights: string[];
  categories: CategoryResult[];
}

const BIZ_NO_PATTERN = /^\d{3}-?\d{2}-?\d{5}$/;

export function formatBizNoInput(raw: string): string {
  const digits = raw.replace(/\D/g, "").slice(0, 10);
  const parts = [digits.slice(0, 3), digits.slice(3, 5), digits.slice(5, 10)].filter(Boolean);
  return parts.join("-");
}

export function isValidBizNo(value: string): boolean {
  return BIZ_NO_PATTERN.test(value.trim());
}

export function isValidCeoName(value: string): boolean {
  const trimmed = value.trim();
  return trimmed.length >= 2 && trimmed.length <= 20;
}

function seedFromString(value: string): number {
  let hash = 0;
  for (let i = 0; i < value.length; i += 1) {
    hash = (hash * 31 + value.charCodeAt(i)) >>> 0;
  }
  return hash;
}

const LIMIT_TIERS = [
  "최대 1억원 내외 추정",
  "최대 3억원 내외 추정",
  "최대 5억원 내외 추정",
  "최대 7억원 내외 추정",
];

const DIFFICULTY_TIERS = ["비교적 간단 · 기본 서류 중심", "보통 · 재무제표 등 일부 서류 필요", "다소 서류 준비 필요 · 사전 검토 권장"];

const CATEGORY_POOL: Array<Omit<CategoryResult, "suitability">> = [
  {
    name: "중소벤처기업 정책자금 (운전·시설자금)",
    description: "중소벤처기업진흥공단이 운영하는 저리 정책자금으로, 운전자금과 시설자금 용도로 활용됩니다.",
  },
  {
    name: "신용보증기금 연계 보증대출",
    description: "신용보증기금의 보증서를 기반으로 시중은행에서 대출을 받는 구조로, 담보력이 낮은 법인에 적합합니다.",
  },
  {
    name: "지역신용보증재단 특례보증",
    description: "지역 소재 중소법인을 대상으로 한 특례성 보증 상품으로, 지역 정책 방향에 따라 조건이 달라집니다.",
  },
  {
    name: "기술보증기금 기술평가 보증",
    description: "보유 기술력·사업모델을 평가해 보증한도를 산정하는 상품으로, 기술 기반 법인에 적합할 수 있습니다.",
  },
  {
    name: "고용안정 연계 지원자금",
    description: "고용 유지·창출 계획과 연계되는 지원자금으로, 인력 운용 계획이 있는 법인에 참고가 될 수 있습니다.",
  },
];

const INSIGHT_POOL = [
  "법인 형태 및 사업 운영 기간을 기준으로 정책자금 매칭 대상 범주에 포함될 가능성이 있습니다.",
  "법인보험 가입 이력은 재무 안정성 및 자금 운용 계획을 보여주는 참고 지표로 활용될 수 있습니다.",
  "대표자 명의의 신용 및 법인 매출 규모에 따라 적용 가능한 자금 유형이 달라질 수 있습니다.",
  "동일 조건이라도 신청 시점의 정책자금 예산 소진 여부에 따라 결과가 달라질 수 있습니다.",
  "정확한 한도·금리·상환조건은 전문 컨설턴트의 서류 검토 이후 확정됩니다.",
];

export function generateDiagnosis(bizNoRaw: string, ceoNameRaw: string): DiagnosisResult {
  const bizNoFormatted = formatBizNoInput(bizNoRaw);
  const ceoName = ceoNameRaw.trim();
  const seed = seedFromString(bizNoFormatted.replace(/-/g, "") + ceoName);

  const fitScore = 62 + (seed % 34); // 62 ~ 95
  const fitLabel = fitScore >= 85 ? "적합도 높음" : fitScore >= 72 ? "적합도 양호" : "적합도 보통";
  const limitLabel = LIMIT_TIERS[seed % LIMIT_TIERS.length];
  const difficultyLabel = DIFFICULTY_TIERS[(seed >>> 2) % DIFFICULTY_TIERS.length];

  const dropIndex = seed % CATEGORY_POOL.length;
  const candidateCategories = CATEGORY_POOL.filter((_, idx) => idx !== dropIndex);

  const categories: CategoryResult[] = candidateCategories.map((category, idx) => {
    const localSeed = (seed >>> (idx + 1)) % 10;
    const suitability: Suitability = localSeed >= 6 ? "상" : localSeed >= 3 ? "중" : "하";
    return { ...category, suitability };
  });

  categories.sort((a, b) => {
    const rank: Record<Suitability, number> = { 상: 0, 중: 1, 하: 2 };
    return rank[a.suitability] - rank[b.suitability];
  });

  const leadIndices = [0, 1, 2, 3];
  const i1 = seed % leadIndices.length;
  const i2 = (i1 + 1 + ((seed >>> 3) % (leadIndices.length - 1))) % leadIndices.length;
  const insights = [INSIGHT_POOL[leadIndices[i1]], INSIGHT_POOL[leadIndices[i2]], INSIGHT_POOL[4]];

  return {
    bizNoFormatted,
    ceoName,
    fitScore,
    fitLabel,
    limitLabel,
    difficultyLabel,
    insights,
    categories,
  };
}
