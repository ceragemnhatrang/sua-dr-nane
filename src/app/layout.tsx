import "./globals.css";
import type { Metadata } from "next";
import Script from "next/script";
const title = "Dr. NANE – Bộ đôi dinh dưỡng chăm sóc sức khỏe";
const description = "Đặt mua Dr. NANE GOLD Xương & Khớp và Dr.Cena, hộp 800g, ngay trên website.";
export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title, description, alternates: { canonical: "/" },
  openGraph: { title, description, url: "/src/app/opengraph-image.jpg", type: "website", locale: "vi_VN" },
};
const ga = process.env.NEXT_PUBLIC_GA_ID, px = process.env.NEXT_PUBLIC_PIXEL_ID;
export default function Layout({ children }: { children: React.ReactNode }) {
  return (<html lang="vi"><head>
    <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;600;800&display=swap" />
  </head><body className="font-sans pb-20 md:pb-0">{children}
    {ga && <><Script src={`https://www.googletagmanager.com/gtag/js?id=${ga}`} /><Script id="ga">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${ga}')`}</Script></>}
    {px && <Script id="px">{`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${px}');fbq('track','PageView')`}</Script>}
  </body></html>);
}
