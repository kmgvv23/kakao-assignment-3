import "server-only";

import type { Todo } from "@/lib/types";

const BACKEND_URL = process.env.BACKEND_URL ?? "http://localhost:8000";

interface GetTodosParams {
  date?: string;
  start?: string;
  end?: string;
  filter?: string;
  search?: string;
}

export async function getTodos(params: GetTodosParams = {}): Promise<Todo[]> {
  const query = new URLSearchParams();
  if (params.date) query.set("date", params.date);
  if (params.start) query.set("start", params.start);
  if (params.end) query.set("end", params.end);
  if (params.filter) query.set("filter", params.filter);
  if (params.search) query.set("search", params.search);

  const res = await fetch(`${BACKEND_URL}/todos?${query.toString()}`, {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("할 일 목록을 불러오지 못했어요.");
  }

  return res.json();
}

export async function getTodo(id: string): Promise<Todo> {
  const res = await fetch(`${BACKEND_URL}/todos/${id}`, { cache: "no-store" });

  if (!res.ok) {
    throw new Error("할 일을 불러오지 못했어요.");
  }

  return res.json();
}
