"use client";

import { useRouter, useSearchParams } from "next/navigation";
import type { Todo } from "@/lib/types";
import { addDays, getWeekDates, parseDateKey, toDateKey } from "@/lib/date";

const DAY_NAMES = ["월", "화", "수", "목", "금", "토", "일"];

interface WeekViewProps {
  weekBaseDate: string;
  selectedDate: string;
  weekTodos: Todo[];
}

export default function WeekView({ weekBaseDate, selectedDate, weekTodos }: WeekViewProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const weekDates = getWeekDates(weekBaseDate);
  const today = toDateKey(new Date());

  const countByDate = (dateKey: string) =>
    weekTodos.filter((todo) => todo.date === dateKey).length;

  const updateParams = (next: Record<string, string>) => {
    const params = new URLSearchParams(searchParams.toString());
    Object.entries(next).forEach(([key, value]) => params.set(key, value));
    router.push(`/todos?${params.toString()}`);
  };

  const moveWeek = (amount: number) => {
    updateParams({ week: toDateKey(addDays(parseDateKey(weekBaseDate), amount)) });
  };

  return (
    <section className="mb-3 flex items-center gap-1">
      <button
        className="shrink-0 px-1 text-3xl leading-none text-[#672be0] transition hover:opacity-60"
        type="button"
        onClick={() => moveWeek(-7)}
        aria-label="이전 주"
      >
        ‹
      </button>
      <div className="grid flex-1 grid-cols-7 gap-1">
        {weekDates.map((dateKey, index) => {
          const isSelected = dateKey === selectedDate;
          const isToday = dateKey === today;
          const todoCount = countByDate(dateKey);

          return (
            <button
              key={dateKey}
              className={`flex min-h-[66px] flex-col items-center justify-center gap-0.5 rounded-[10px] border-2 px-1 py-2 text-center transition ${
                isSelected
                  ? "border-[#672be0] bg-[#672be0] text-white"
                  : isToday
                    ? "border-[#672be0] bg-[#f5f4fa] text-[#672be0]"
                    : "border-transparent bg-[#f5f4fa] text-gray-700 hover:border-[#672be0]"
              }`}
              type="button"
              onClick={() => updateParams({ date: dateKey })}
            >
              <span className={`text-[0.7rem] ${isSelected ? "text-white" : "text-gray-400"}`}>
                {DAY_NAMES[index]}
              </span>
              <span className="text-sm font-bold">{Number(dateKey.split("-")[2])}</span>
              <span className={`min-h-4 text-[0.68rem] ${isSelected ? "text-white" : "text-gray-400"}`}>
                {todoCount > 0 ? `${todoCount}개` : ""}
              </span>
            </button>
          );
        })}
      </div>
      <button
        className="shrink-0 px-1 text-3xl leading-none text-[#672be0] transition hover:opacity-60"
        type="button"
        onClick={() => moveWeek(7)}
        aria-label="다음 주"
      >
        ›
      </button>
    </section>
  );
}
