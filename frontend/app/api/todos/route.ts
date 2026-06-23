import { NextRequest, NextResponse } from "next/server";

const BACKEND_URL = process.env.BACKEND_URL ?? "http://localhost:8000";

// GET /api/todos -> FastAPI 목록 조회 (쿼리 파라미터 그대로 전달)
export async function GET(request: NextRequest) {
  const search = request.nextUrl.search;
  const res = await fetch(`${BACKEND_URL}/todos${search}`, {
    cache: "no-store",
  });
  const data = await res.json();
  return NextResponse.json(data, { status: res.status });
}

// POST /api/todos -> FastAPI에 새 Todo 생성 요청 전달
export async function POST(request: NextRequest) {
  const body = await request.json();
  const res = await fetch(`${BACKEND_URL}/todos`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const data = await res.json();
  return NextResponse.json(data, { status: res.status });
}
