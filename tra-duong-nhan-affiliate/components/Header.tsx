"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { withBasePath } from "@/lib/withBasePath";

export default function Header() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLElement>(null);

  const closeAll = () => {
    setOpen(false);
    ref.current?.querySelectorAll("details[open]").forEach((d) => d.removeAttribute("open"));
  };

  useEffect(() => {
    const onPointer = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) closeAll();
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeAll();
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <header className="site-header" ref={ref}>
      <div className="container nav">
        <Link href="/" className="brand" aria-label="Trà Dưỡng Nhan - Trang chủ" onClick={closeAll}>
          <img className="brand-image" src={withBasePath("/images/brand/logo.png")} alt="Logo Trà Dưỡng Nhan" width={56} height={56} loading="eager" decoding="async" />
          <span className="brand-label">TRÀ DƯỠNG NHAN</span>
        </Link>
        <button
          type="button"
          className="nav-toggle"
          aria-expanded={open}
          aria-controls="main-nav"
          aria-label={open ? "Đóng menu" : "Mở menu"}
          onClick={() => setOpen(!open)}
        >
          {open ? "✕" : "☰"}
        </button>
        <nav
          id="main-nav"
          aria-label="Menu chính"
          className={open ? "main-nav is-open" : "main-nav"}
          onClick={(e) => {
            if ((e.target as HTMLElement).closest("a")) closeAll();
          }}
        >
          <Link href="/san-pham">Sản phẩm</Link>
          <Link href="/tra-duong-nhan">Trà dưỡng nhan</Link>
          <Link href="/review-tra-duong-nhan">Review trà</Link>
          <Link href="/routine-dep-da">Routine đẹp da</Link>
          <details className="nav-more">
            <summary>Khám phá</summary>
            <div className="nav-more-menu">
              <Link href="/bai-viet">Tất cả bài viết</Link>
              <Link href="/thanh-loc-co-the">Thanh lọc cơ thể</Link>
              <Link href="/kien-thuc-duong-nhan">Kiến thức dưỡng nhan</Link>
            </div>
          </details>
        </nav>
      </div>
    </header>
  );
}
