export default function Loading() {
  return (
    <main className="flex min-h-screen justify-center px-4 py-10">
      <section className="h-fit w-full max-w-[480px] rounded-2xl bg-white px-7 py-8 shadow-[0_4px_24px_rgba(103,43,224,0.1)]">
        <h1 className="mb-6 text-3xl font-bold text-[#672be0]">Todo</h1>
        <div className="space-y-3">
          <div className="h-[66px] animate-pulse rounded-[10px] bg-[#f0ebfc]" />
          <div className="h-12 animate-pulse rounded-[10px] bg-[#f0ebfc]" />
          <div className="h-12 animate-pulse rounded-[10px] bg-[#f0ebfc]" />
        </div>
        <p className="mt-6 text-center text-sm text-gray-400">불러오는 중...</p>
      </section>
    </main>
  );
}
