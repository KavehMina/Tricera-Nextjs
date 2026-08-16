import { HeadlessMantineProvider } from "@mantine/core";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { theme } from "./styles/theme";
import "./styles/globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Flashcard",
  description: "by kaveh",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body>
        <HeadlessMantineProvider theme={theme}>
          {children}
        </HeadlessMantineProvider>
        <div className="supergraphic">
          {/* <div content=""></div>
          <div content=""></div>
          <div content=""></div> */}
        </div>
      </body>
    </html>
  );
}
