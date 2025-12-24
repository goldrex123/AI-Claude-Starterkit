import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Spring Boot Starter Kit',
  description: 'Spring Boot 프로젝트를 쉽게 생성하는 웹 기반 스타터 킷',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
