import Link from "next/link";
import EditTodoForm from "@/components/EditTodoForm";
import { getTodo } from "@/app/actions";
import { formatKoreanDate } from "@/lib/date";

interface EditTodoPageProps {
  params: Promise<{ todoId: string }>;
}

export default async function EditTodoPage({ params }: EditTodoPageProps) {
  const { todoId } = await params;
  const todo = await getTodo(todoId);

  return (
    <main className="flex min-h-screen justify-center px-4 py-10">
      <section className="h-fit w-full max-w-[480px] rounded-2xl bg-white px-7 py-8 shadow-[0_4px_24px_rgba(103,43,224,0.1)]">
        <header className="mb-2 flex items-center gap-3">
          <Link className="text-2xl leading-none text-[#672be0] hover:opacity-60" href={`/todos?date=${todo.date}`}>
            ‹
          </Link>
          <h1 className="text-2xl font-bold text-[#672be0]">할 일 수정</h1>
        </header>
        <p className="mb-6 pl-9 text-sm text-gray-500">{formatKoreanDate(todo.date)}</p>
        <EditTodoForm todo={todo} />
      </section>
    </main>
  );
}
