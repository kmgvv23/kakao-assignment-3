"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

interface SearchBarProps {
  initialSearch: string;
}

export default function SearchBar({ initialSearch }: SearchBarProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [keyword, setKeyword] = useState(initialSearch);
  const isFirstRender = useRef(true);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    // 입력이 멈춘 뒤에만 요청을 보내 호출 횟수를 줄인다 (debounce)
    const timer = setTimeout(() => {
      const params = new URLSearchParams(searchParams.toString());
      if (keyword.trim()) {
        params.set("search", keyword.trim());
      } else {
        params.delete("search");
      }
      router.push(`/todos?${params.toString()}`);
    }, 300);

    return () => clearTimeout(timer);
  }, [keyword, router, searchParams]);

  return (
    <input
      className="mb-3 min-h-10 w-full rounded-lg border-2 border-[#e0d6f7] px-3.5 text-[0.9rem] outline-none transition focus:border-[#672be0]"
      type="text"
      value={keyword}
      onChange={(event) => setKeyword(event.target.value)}
      placeholder="할 일 검색"
    />
  );
}
