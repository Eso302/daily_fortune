import "./globals.css";

export const metadata = {
  title: "오늘의 수호배역",
  description:
    "오늘 당신을 지켜줄 배역 하나. 뮤지컬·연극·오페라·발레에서 골라, 그 인물의 목소리로 오늘을 일러줍니다.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="ko">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>{children}</body>
    </html>
  );
}
