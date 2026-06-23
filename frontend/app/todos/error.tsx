"use client";

interface ErrorProps {
  error: Error;
  reset: () => void;
}

export default function Error({ error, reset }: ErrorProps) {
  return (
    <main className="flex min-h-screen justify-center px-4 py-10">
      <section className="h-fit w-full max-w-[480px] rounded-2xl bg-white px-7 py-8 text-center shadow-[0_4px_24px_rgba(103,43,224,0.1)]">
        <h1 className="mb-3 text-xl font-bold text-[#672be0]">문제가 발생했어요</h1>
        <p className="mb-6 text-sm text-gray-500">
          {error.message || "할 일을 불러오는 중 오류가 발생했어요."}
        </p>
        <button
          className="rounded-lg bg-[#672be0] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#531ec0]"
          type="button"
          onClick={reset}
        >
          다시 시도
        </button>
      </section>
    </main>
  );
}
