import "./globals.css";

export const metadata = {
  title: "오늘의 티켓",
  description:
    "커튼을 열면 오늘 당신이 맡은 배역이 나옵니다. 뮤지컬·연극·오페라·발레 100개의 배역 중 하루에 한 장.",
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
