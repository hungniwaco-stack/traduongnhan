import type { Metadata } from "next";
import { posts } from "@/data/site";
import { ArticleCard } from "@/components/CardSet";
import { Breadcrumb } from "@/components/LayoutBits";
import SearchFilter from "@/components/SearchFilter";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Tất cả bài viết về trà dưỡng nhan | Trà Dưỡng Nhan",
  description: "Tìm bài viết về trà dưỡng nhan theo từ khóa hoặc nhu cầu: đẹp da, ngủ ngon, dân văn phòng.",
  path: "/bai-viet"
});

export default function ArticleListPage() {
  return (
    <div className="section">
      <Breadcrumb items={[{ label: "Trang chủ", href: "/" }, { label: "Bài viết" }]} />
      <h1>Tất cả bài viết</h1>
      <p>Tìm theo từ khóa hoặc chọn nhanh theo nhu cầu của bạn.</p>
      <SearchFilter
        label="Tìm bài viết"
        className="grid grid-2"
        items={posts.map((post) => ({
          id: post.slug,
          text: `${post.title} ${post.description}`,
          needs: post.needs,
          card: <ArticleCard key={post.slug} post={post} />
        }))}
      />
    </div>
  );
}
