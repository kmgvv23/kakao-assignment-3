"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import Link from "next/link";
import type { Todo } from "@/lib/types";

interface TodoListProps {
  todos: Todo[];
}

export default function TodoList({ todos }: TodoListProps) {
  const router = useRouter();
  const [pendingId, setPendingId] = useState<number | null>(null);
  const [, startTransition] = useTransition();

  const toggleTodo = async (todo: Todo) => {
    setPendingId(todo.id);
    await fetch(`/api/todos/${todo.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ completed: !todo.completed }),
    });
    setPendingId(null);
    startTransition(() => router.refresh());
  };

  const deleteTodo = async (id: number) => {
    setPendingId(id);
    await fetch(`/api/todos/${id}`, { method: "DELETE" });
    setPendingId(null);
    startTransition(() => router.refresh());
  };

  if (todos.length === 0) {
    return <p className="mt-6 text-center text-sm text-gray-400">할 일이 없어요</p>;
  }

  return (
    <ul className="flex list-none flex-col gap-2.5">
      {todos.map((todo) => (
        <li
          key={todo.id}
          className={`rounded-[10px] border-2 p-3 transition hover:shadow-[0_2px_8px_rgba(103,43,224,0.08)] ${
            todo.completed ? "border-gray-200 bg-[#f5f4fa]" : "border-[#e0d6f7] bg-[#fafafa]"
          } ${pendingId === todo.id ? "opacity-50" : ""}`}
        >
          <div className="flex items-center gap-3">
            <input
              className="h-[18px] w-[18px] shrink-0 accent-[#672be0]"
              type="checkbox"
              checked={todo.completed}
              onChange={() => toggleTodo(todo)}
              aria-label="완료 처리"
            />
            <span
              className={`flex-1 break-all text-[0.95rem] ${
                todo.completed ? "text-gray-400 line-through" : "text-gray-900"
              }`}
            >
              {todo.text}
            </span>
            <Link
              className="rounded-md bg-[#e0d6f7] px-2.5 py-1.5 text-xs font-semibold text-[#672be0] hover:opacity-75"
              href={`/todos/${todo.id}`}
            >
              수정
            </Link>
            <button
              className="rounded-md bg-[#fde8e8] px-2.5 py-1.5 text-xs font-semibold text-red-600 hover:opacity-75"
              type="button"
              onClick={() => deleteTodo(todo.id)}
            >
              삭제
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
}
