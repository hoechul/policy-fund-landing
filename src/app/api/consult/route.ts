import { NextResponse } from "next/server";
import { getDb } from "@/db";
import { consultRequests } from "@/db/schema";
import { isValidBizNo, isValidCeoName } from "@/lib/diagnosis";

const PHONE_PATTERN = /^01[0-9]-?\d{3,4}-?\d{4}$/;

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);

  if (!body || typeof body !== "object") {
    return NextResponse.json({ error: "잘못된 요청입니다." }, { status: 400 });
  }

  const { phone, timeSlot, bizNo, ceoName, fitScore, fitLabel, limitLabel, difficultyLabel } = body as Record<string, unknown>;

  if (typeof phone !== "string" || !PHONE_PATTERN.test(phone.trim())) {
    return NextResponse.json({ error: "연락 가능한 휴대폰 번호를 정확히 입력해주세요." }, { status: 400 });
  }
  if (typeof bizNo !== "string" || !isValidBizNo(bizNo)) {
    return NextResponse.json({ error: "사업자번호가 올바르지 않습니다." }, { status: 400 });
  }
  if (typeof ceoName !== "string" || !isValidCeoName(ceoName)) {
    return NextResponse.json({ error: "대표자 성함이 올바르지 않습니다." }, { status: 400 });
  }
  if (
    typeof timeSlot !== "string" ||
    typeof fitLabel !== "string" ||
    typeof limitLabel !== "string" ||
    typeof difficultyLabel !== "string" ||
    typeof fitScore !== "number"
  ) {
    return NextResponse.json({ error: "진단 정보가 누락되었습니다." }, { status: 400 });
  }

  await getDb().insert(consultRequests).values({
    phone: phone.trim(),
    timeSlot,
    bizNo,
    ceoName,
    fitScore,
    fitLabel,
    limitLabel,
    difficultyLabel,
  });

  return NextResponse.json({ ok: true });
}
