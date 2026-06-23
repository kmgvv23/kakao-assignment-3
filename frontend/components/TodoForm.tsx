"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

interface TodoFormProps {
  date: string;
}

export default function TodoForm({ date }: TodoFormProps) {
  const router = useRouter();
  const [text, setText] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();

    if (!text.trim()) {
      setMessage("할 일을 입력한 다음 추가해 주세요.");
      return;
    }

    setIsSubmitting(true);
    const res = await fetch("/api/todos", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text: text.trim(), date }),
    });
    setIsSubmitting(false);

    if (!res.ok) {
      setMessage("저장에 실패했어요. 다시 시도해 주세요.");
      return;
    }

    router.push(`/todos?date=${date}`);
    router.refresh();
  };

  return (
    <form className="space-y-3" onSubmit={handleSubmit}>
      <input
        className="min-h-11 w-full rounded-lg border-2 border-[#e0d6f7] px-3.5 text-[0.95rem] outline-none transition focus:border-[#672be0]"
        type="text"
        value={text}
        onChange={(event) => setText(event.target.value)}
        placeholder="새로운 할 일을 입력하세요"
        autoFocus
      />
      {message && <p className="pl-1 text-sm text-red-600">{message}</p>}
      <div className="flex gap-2">
        <button
          className="min-h-11 flex-1 rounded-lg bg-[#672be0] px-4 text-sm font-semibold text-white transition hover:bg-[#531ec0] disabled:opacity-60"
          type="submit"
          disabled={isSubmitting}
        >
          {isSubmitting ? "저장 중..." : "추가"}
        </button>
        <button
          className="min-h-11 rounded-lg bg-[#e0d6f7] px-4 text-sm font-semibold text-[#672be0] transition hover:opacity-75"
          type="button"
          onClick={() => router.push(`/todos?date=${date}`)}
        >
          취소
        </button>
      </div>
    </form>
  );
}
