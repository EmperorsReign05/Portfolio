import { Press_Start_2P } from "next/font/google";
import type { Metadata } from "next";
import "./globals.css";
import RetroBackground from '@/components/RetroBackground';
import { ThemeProvider } from "@/components/theme-provider";

export const metadata: Metadata = {
  title: "Mohammad Alman",
};

const pressStart2P = Press_Start_2P({
  variable: "--font-press-start-2p",
  weight: "400",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${pressStart2P.variable} antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <RetroBackground />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}