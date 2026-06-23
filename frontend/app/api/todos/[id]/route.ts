import { NextRequest, NextResponse } from "next/server";

const BACKEND_URL = process.env.BACKEND_URL ?? "http://localhost:8000";

interface RouteContext {
  params: Promise<{ id: string }>;
}

// PUT /api/todos/:id -> FastAPI 수정 요청 전달
export async function PUT(request: NextRequest, { params }: RouteContext) {
  const { id } = await params;
  const body = await request.json();
  const res = await fetch(`${BACKEND_URL}/todos/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const data = await res.json();
  return NextResponse.json(data, { status: res.status });
}

// DELETE /api/todos/:id -> FastAPI 삭제 요청 전달
export async function DELETE(_request: NextRequest, { params }: RouteContext) {
  const { id } = await params;
  const res = await fetch(`${BACKEND_URL}/todos/${id}`, { method: "DELETE" });
  return new NextResponse(null, { status: res.status });
}
