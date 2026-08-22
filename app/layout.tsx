import type { Metadata } from "next";
import "./globals.css";

export function generateMetadata(): Metadata {
  const origin = "https://patrickfischerksa.github.io/doeblin_freundinnen";
  const description = "Zwanzig Lektionen zu Alfred Döblins Die beiden Freundinnen und ihr Giftmord";
  return {
    metadataBase: new URL(origin),
    title: "Döblin Lernlandschaft",
    description,
    openGraph: { title: "Döblin Lernlandschaft", description, images: [{ url: `${origin}/og.png`, width: 1200, height: 630 }] },
    twitter: { card: "summary_large_image", title: "Döblin Lernlandschaft", description, images: [`${origin}/og.png`] }
  };
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="de"><body>{children}</body></html>;
}
