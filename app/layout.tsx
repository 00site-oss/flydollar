import type { Metadata, Viewport } from "next";
import { Quicksand } from "next/font/google";
import "./globals.css";

const quicksand = Quicksand({
  subsets: ["latin"],
  weight: ["500", "700"],
  variable: "--font-quicksand",
});

export const metadata: Metadata = {
  title: "FlyDollar",
  description: "FlyDollar home page with balance, quizzes and rewards. Front-end preview only.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={quicksand.variable}>
      <body className="flex min-h-screen flex-col items-center px-1.5 pt-1.5 pb-[calc(90px+env(safe-area-inset-bottom,0px))] font-sans wide:px-4 wide:pt-6 wide:pb-[calc(110px+env(safe-area-inset-bottom,0px))]">
        {children}
      </body>
    </html>
  );
}
