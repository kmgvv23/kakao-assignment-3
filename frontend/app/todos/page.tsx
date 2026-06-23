import Link from "next/link";
import { Suspense } from "react";
import DateNavigator from "@/components/DateNavigator";
import FilterTabs from "@/components/FilterTabs";
import SearchBar from "@/components/SearchBar";
import TodoList from "@/components/TodoList";
import WeekView from "@/components/WeekView";
import { getTodos } from "@/app/actions";
import { addDays, parseDateKey, startOfWeek, toDateKey } from "@/lib/date";
import type { FilterValue } from "@/lib/types";

interface TodosPageProps {
  searchParams: Promise<{
    date?: string;
    week?: string;
    filter?: string;
    search?: string;
  }>;
}

export default async function TodosPage({ searchParams }: TodosPageProps) {
  const params = await searchParams;

  const selectedDate = params.date ?? toDateKey(new Date());
  const weekBaseDate = params.week ?? toDateKey(startOfWeek(parseDateKey(selectedDate)));
  const filter = (params.filter ?? "all") as FilterValue;
  const search = params.search ?? "";

  // 선택한 날짜의 (필터/검색 적용된) 목록 + 주간 카운트용 목록을 서버에서 조회
  const weekEnd = toDateKey(addDays(parseDateKey(weekBaseDate), 6));
  const [todos, weekTodos] = await Promise.all([
    getTodos({ date: selectedDate, filter, search }),
    getTodos({ start: weekBaseDate, end: weekEnd }),
  ]);

  const selectedTotal = weekTodos.filter((todo) => todo.date === selectedDate).length;
  const completedTotal = weekTodos.filter(
    (todo) => todo.date === selectedDate && todo.completed,
  ).length;

  return (
    <main className="flex min-h-screen justify-center px-4 py-10">
      <section className="h-fit w-full max-w-[480px] rounded-2xl bg-white px-7 py-8 shadow-[0_4px_24px_rgba(103,43,224,0.1)]">
        <header className="mb-6 flex items-center justify-between">
          <h1 className="text-3xl font-bold text-[#672be0]">Todo</h1>
          <Link
            className="rounded-lg bg-[#672be0] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#531ec0]"
            href={`/todos/new?date=${selectedDate}`}
          >
            + 새 할 일
          </Link>
        </header>

        <Suspense fallback={null}>
          <WeekView
            weekBaseDate={weekBaseDate}
            selectedDate={selectedDate}
            weekTodos={weekTodos}
          />
          <DateNavigator selectedDate={selectedDate} />
          <SearchBar initialSearch={search} />
          <FilterTabs currentFilter={filter} />
        </Suspense>

        <div className="mb-3 flex justify-end gap-3 text-xs text-gray-400">
          <span>전체 {selectedTotal}개</span>
          <span>완료 {completedTotal}개</span>
        </div>

        <TodoList todos={todos} />
      </section>
    </main>
  );
}
