"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { addDays, formatKoreanDate, parseDateKey, toDateKey } from "@/lib/date";

interface DateNavigatorProps {
  selectedDate: string;
}

export default function DateNavigator({ selectedDate }: DateNavigatorProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const moveDate = (amount: number) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("date", toDateKey(addDays(parseDateKey(selectedDate), amount)));
    router.push(`/todos?${params.toString()}`);
  };

  return (
    <section className="mb-5 flex items-center justify-between rounded-[10px] bg-[#f0ebfc] px-4 py-3">
      <button
        className="px-2 text-3xl leading-none text-[#672be0] transition hover:opacity-60"
        type="button"
        onClick={() => moveDate(-1)}
        aria-label="이전 날짜"
      >
        ‹
      </button>
      <h2 className="text-center text-base font-semibold text-gray-800">
        {formatKoreanDate(selectedDate)}
      </h2>
      <button
        className="px-2 text-3xl leading-none text-[#672be0] transition hover:opacity-60"
        type="button"
        onClick={() => moveDate(1)}
        aria-label="다음 날짜"
      >
        ›
      </button>
    </section>
  );
}
