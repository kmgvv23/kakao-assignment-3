import Link from "next/link";
import TodoForm from "@/components/TodoForm";
import { formatKoreanDate } from "@/lib/date";
import { toDateKey } from "@/lib/date";

interface NewTodoPageProps {
  searchParams: Promise<{ date?: string }>;
}

export default async function NewTodoPage({ searchParams }: NewTodoPageProps) {
  const params = await searchParams;
  const date = params.date ?? toDateKey(new Date());

  return (
    <main className="flex min-h-screen justify-center px-4 py-10">
      <section className="h-fit w-full max-w-[480px] rounded-2xl bg-white px-7 py-8 shadow-[0_4px_24px_rgba(103,43,224,0.1)]">
        <header className="mb-2 flex items-center gap-3">
          <Link className="text-2xl leading-none text-[#672be0] hover:opacity-60" href={`/todos?date=${date}`}>
            ‹
          </Link>
          <h1 className="text-2xl font-bold text-[#672be0]">새 할 일</h1>
        </header>
        <p className="mb-6 pl-9 text-sm text-gray-500">{formatKoreanDate(date)}</p>
        <TodoForm date={date} />
      </section>
    </main>
  );
}
