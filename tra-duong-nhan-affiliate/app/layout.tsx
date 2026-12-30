import type { Metadata } from "next";
import Script from "next/script";
import localFont from "next/font/local";
import "./globals.css";
import { Footer } from "@/components/LayoutBits";
import Header from "@/components/Header";
import JsonLd from "@/components/JsonLd";
import { buildMetadata } from "@/lib/seo";

// Tự lưu 2 subset Noto: subset latin-ext của Google (355KB) giành chữ đ/ơ/ư với subset vietnamese.
const notoSansVi = localFont({
  src: "./fonts/noto-sans-vietnamese.woff2",
  weight: "100 900",
  variable: "--font-sans-vi",
  display: "swap",
  adjustFontFallback: false,
  declarations: [{ prop: "unicode-range", value: "U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+0300-0301, U+0303-0304, U+0308-0309, U+0323, U+0329, U+1EA0-1EF9, U+20AB" }]
});
const notoSans = localFont({
  src: "./fonts/noto-sans-latin.woff2",
  weight: "100 900",
  variable: "--font-sans",
  display: "swap",
  adjustFontFallback: "Arial",
  declarations: [{ prop: "unicode-range", value: "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD" }]
});
const notoSerifVi = localFont({
  src: "./fonts/noto-serif-vietnamese.woff2",
  weight: "100 900",
  variable: "--font-serif-vi",
  display: "swap",
  adjustFontFallback: false,
  declarations: [{ prop: "unicode-range", value: "U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+0300-0301, U+0303-0304, U+0308-0309, U+0323, U+0329, U+1EA0-1EF9, U+20AB" }]
});
const notoSerif = localFont({
  src: "./fonts/noto-serif-latin.woff2",
  weight: "100 900",
  variable: "--font-serif",
  display: "swap",
  adjustFontFallback: "Times New Roman",
  declarations: [{ prop: "unicode-range", value: "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD" }]
});

export const metadata: Metadata = {
  metadataBase: new URL("https://traduongnhan.shop"),
  ...buildMetadata({
    title: "Trà dưỡng nhan | Gợi ý chọn trà và routine",
    description: "Blog affiliate trà dưỡng nhan: gợi ý chọn trà, kiến thức thành phần và routine chăm sóc sắc đẹp mỗi ngày.",
    path: "/"
  }),
  robots: { index: true, follow: true }
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Trà Dưỡng Nhan",
  url: "https://traduongnhan.shop/",
  logo: "https://traduongnhan.shop/images/brand/logo.png",
  description: "Blog affiliate trà dưỡng nhan: gợi ý chọn trà, kiến thức thành phần và routine chăm sóc sắc đẹp mỗi ngày."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const gaId = process.env.NEXT_PUBLIC_GA_ID;

  return (
    <html lang="vi">
      <body className={`${notoSansVi.variable} ${notoSans.variable} ${notoSerifVi.variable} ${notoSerif.variable}`}>
        <JsonLd data={organizationSchema} />
        {gaId ? (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} strategy="afterInteractive" />
            <Script id="ga4" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${gaId}');`}
            </Script>
          </>
        ) : null}
        <Header />
        <main className="container">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
