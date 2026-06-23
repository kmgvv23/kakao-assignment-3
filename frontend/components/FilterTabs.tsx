"use client";

import { useRouter, useSearchParams } from "next/navigation";
import type { FilterValue } from "@/lib/types";

const FILTERS: { value: FilterValue; label: string }[] = [
  { value: "all", label: "전체" },
  { value: "active", label: "진행 중" },
  { value: "completed", label: "완료" },
];

interface FilterTabsProps {
  currentFilter: FilterValue;
}

export default function FilterTabs({ currentFilter }: FilterTabsProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const setFilter = (value: FilterValue) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("filter", value);
    router.push(`/todos?${params.toString()}`);
  };

  return (
    <section className="mb-4 flex gap-1.5">
      {FILTERS.map((item) => (
        <button
          key={item.value}
          className={`flex-1 rounded-lg border-2 px-3 py-2 text-sm font-semibold transition ${
            currentFilter === item.value
              ? "border-[#672be0] bg-[#672be0] text-white"
              : "border-[#e0d6f7] text-gray-500 hover:border-[#672be0] hover:text-[#672be0]"
          }`}
          type="button"
          onClick={() => setFilter(item.value)}
        >
          {item.label}
        </button>
      ))}
    </section>
  );
}
