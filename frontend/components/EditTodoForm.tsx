"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import type { Todo } from "@/lib/types";

interface EditTodoFormProps {
  todo: Todo;
}

export default function EditTodoForm({ todo }: EditTodoFormProps) {
  const router = useRouter();
  const [text, setText] = useState(todo.text);
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const goBack = () => {
    router.push(`/todos?date=${todo.date}`);
    router.refresh();
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();

    if (!text.trim()) {
      setMessage("내용을 입력해 주세요.");
      return;
    }

    setIsSubmitting(true);
    const res = await fetch(`/api/todos/${todo.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text: text.trim() }),
    });
    setIsSubmitting(false);

    if (!res.ok) {
      setMessage("수정에 실패했어요. 다시 시도해 주세요.");
      return;
    }

    goBack();
  };

  return (
    <form className="space-y-3" onSubmit={handleSubmit}>
      <input
        className="min-h-11 w-full rounded-lg border-2 border-[#672be0] px-3.5 text-[0.95rem] outline-none"
        value={text}
        onChange={(event) => setText(event.target.value)}
        autoFocus
      />
      {message && <p className="pl-1 text-sm text-red-600">{message}</p>}
      <div className="flex gap-2">
        <button
          className="min-h-11 flex-1 rounded-lg bg-[#672be0] px-4 text-sm font-semibold text-white transition hover:bg-[#531ec0] disabled:opacity-60"
          type="submit"
          disabled={isSubmitting}
        >
          {isSubmitting ? "저장 중..." : "저장"}
        </button>
        <button
          className="min-h-11 rounded-lg bg-[#e0d6f7] px-4 text-sm font-semibold text-[#672be0] transition hover:opacity-75"
          type="button"
          onClick={goBack}
        >
          취소
        </button>
      </div>
    </form>
  );
}
