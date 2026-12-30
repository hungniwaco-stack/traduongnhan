"use client";

type Props = { href: string; productName: string; label?: string; className?: string };

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export default function AffiliateButton({ href, productName, label = "Xem sản phẩm trên Shopee", className = "btn btn-primary" }: Props) {
  return (
    <a
      className={className}
      href={href}
      target="_blank"
      rel="noopener noreferrer sponsored nofollow"
      onClick={() => window.gtag?.("event", "click_affiliate_shopee", { product_name: productName, source_path: window.location.pathname })}
    >
      {label}
    </a>
  );
}
