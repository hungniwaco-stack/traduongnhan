"use client";

import { useState, type ReactNode } from "react";
import { needs as needOptions, type Need } from "@/data/site";

type Item = { id: string; text: string; needs: Need[]; card: ReactNode };

// Lowercase + strip Vietnamese diacritics so "dep da" matches "Đẹp da".
const fold = (value: string) =>
  value.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d");

export default function SearchFilter({ items, className, label }: { items: Item[]; className: string; label: string }) {
  const [query, setQuery] = useState("");
  const [need, setNeed] = useState<Need | null>(null);
  const q = fold(query.trim());
  const visible = items.filter((item) => (!need || item.needs.includes(need)) && fold(item.text).includes(q));

  return (
    <>
      <input
        type="search"
        className="search-input"
        aria-label={label}
        placeholder={label}
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <div className="filter-row" role="group" aria-label="Lọc theo nhu cầu">
        <button type="button" className="filter-chip" aria-pressed={need === null} onClick={() => setNeed(null)}>Tất cả</button>
        {needOptions.map((option) => (
          <button
            key={option.id}
            type="button"
            className="filter-chip"
            aria-pressed={need === option.id}
            onClick={() => setNeed(need === option.id ? null : option.id)}
          >
            {option.label}
          </button>
        ))}
      </div>
      <p aria-live="polite">
        {visible.length > 0 ? `Đang hiển thị ${visible.length}/${items.length} kết quả.` : "Không tìm thấy kết quả phù hợp. Hãy thử từ khóa khác."}
      </p>
      <div className={className}>{visible.map((item) => item.card)}</div>
    </>
  );
}
