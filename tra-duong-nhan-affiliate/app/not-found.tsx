import type { Metadata } from "next";
import Link from "next/link";
import { products } from "@/data/site";
import { ProductCard } from "@/components/CardSet";

export const metadata: Metadata = {
  title: "Không tìm thấy trang | Trà Dưỡng Nhan",
  robots: { index: false, follow: true },
  alternates: {}
};

export default function NotFound() {
  return (
    <section className="section">
      <h1>Không tìm thấy trang</h1>
      <p>Trang bạn tìm không tồn tại hoặc đã được chuyển sang địa chỉ khác.</p>
      <Link className="btn btn-primary" href="/">Về Trang chủ</Link>
      <Link className="btn btn-secondary" href="/san-pham">Xem tất cả sản phẩm</Link>
      <div className="section">
        <h2>Sản phẩm gợi ý</h2>
        <div className="grid grid-3">
          {products.slice(0, 3).map((product) => <ProductCard key={product.id} product={product} />)}
        </div>
      </div>
    </section>
  );
}
