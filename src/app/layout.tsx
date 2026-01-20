import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Happy Birthday, 小文!",
  description: "献给我最爱的小文 - 生日快乐! From Joseph with love.",
  keywords: ["birthday", "love", "surprise"],
  authors: [{ name: "Joseph" }],
  openGraph: {
    title: "Happy Birthday, 小文!",
    description: "献给我最爱的小文 - 生日快乐!",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Dancing+Script:wght@400;700&family=Playfair+Display:wght@400;600;700&family=Roboto:wght@300;400;500&family=Noto+Sans+SC:wght@300;400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased animate-fade-in">{children}</body>
    </html>
  );
}
